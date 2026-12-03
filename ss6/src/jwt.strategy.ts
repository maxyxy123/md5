import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Blacklist } from './auth.service';
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private blacklist:Blacklist) {
    super({jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),ignoreExpiration:false,secretOrKey:process.env.JWT_SECRET!,algorithms:['HS256']});
  }
  validate(payload:{sub:number;jti:string;exp:number}) {
    if(!payload.jti || this.blacklist.has(payload.jti)) throw new UnauthorizedException('Token revoked');
    return {id:payload.sub,jti:payload.jti,exp:payload.exp};
  }
}
