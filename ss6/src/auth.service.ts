import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import * as argon2 from 'argon2';
import { randomBytes, randomUUID, createHash } from 'crypto';
import { User, RefreshSession, Salary } from './entities';
import { RegisterDto, LoginDto } from './dto';
const digest = (token:string) => createHash('sha256').update(token).digest('hex');
@Injectable()
export class Blacklist {
  private tokens = new Map<string,number>();
  add(jti:string, exp:number) { this.tokens.set(jti,exp); }
  has(jti:string) {
    for (const [key,exp] of this.tokens) if(exp <= Date.now()/1000) this.tokens.delete(key);
    return this.tokens.has(jti);
  }
}
@Injectable()
export class AuthService {
  constructor(private db:DataSource, private jwt:JwtService, private blacklist:Blacklist) {}
  async register(dto:RegisterDto) {
    if(await this.db.getRepository(User).existsBy({email:dto.email})) throw new ConflictException('Email already exists');
    const password = await argon2.hash(dto.password,{type:argon2.argon2id});
    return this.db.transaction(async em => {
      const user = await em.save(User,em.create(User,{...dto,password}));
      const salary = await em.save(Salary,em.create(Salary,{ownerId:user.id}));
      return {user,salaryId:salary.id};
    });
  }
  async login(dto:LoginDto) {
    const user = await this.db.getRepository(User).findOneBy({email:dto.email});
    if(!user || !(await argon2.verify(user.password,dto.password))) throw new UnauthorizedException('Invalid credentials');
    return this.db.transaction(em => this.issue(user,em));
  }
  private async issue(user:User, em:import('typeorm').EntityManager) {
    const payload = {sub:user.id,email:user.email,departmentId:user.departmentId,avatarUrl:user.avatarUrl,jti:randomUUID()};
    const access_token = await this.jwt.signAsync(payload);
    const refresh_token = randomBytes(48).toString('hex');
    await em.save(RefreshSession,em.create(RefreshSession,{tokenHash:digest(refresh_token),userId:user.id,expiresAt:new Date(Date.now()+7*86400000)}));
    return {access_token,refresh_token};
  }
  async refresh(token:string) {
    return this.db.transaction(async em => {
      const session = await em.findOne(RefreshSession,{where:{tokenHash:digest(token)},lock:{mode:'pessimistic_write'}});
      if(!session || session.expiresAt <= new Date()) throw new UnauthorizedException('Invalid refresh token');
      const user = await em.findOneBy(User,{id:session.userId});
      if(!user) throw new UnauthorizedException();
      await em.delete(RefreshSession,session.id);
      return this.issue(user,em);
    });
  }
  async logout(user:{id:number;jti:string;exp:number}, token:string) {
    await this.db.getRepository(RefreshSession).delete({userId:user.id,tokenHash:digest(token)});
    this.blacklist.add(user.jti,user.exp);
    return {message:'Logged out'};
  }
}
