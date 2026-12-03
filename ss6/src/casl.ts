import { Injectable, CanActivate, ExecutionContext, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { AbilityBuilder, createMongoAbility, subject } from '@casl/ability';
import { DataSource } from 'typeorm';
import { Salary } from './entities';
@Injectable()
export class CaslAbilityFactory {
  createForUser(user:{id:number}) {
    const {can,build} = new AbilityBuilder(createMongoAbility);
    can(['read','update'],'Salary',{ownerId:user.id});
    return build();
  }
}
@Injectable()
export class SalaryGuard implements CanActivate {
  constructor(private factory:CaslAbilityFactory,private db:DataSource) {}
  async canActivate(context:ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const id = Number(req.params.id);
    if(!Number.isSafeInteger(id)||id<1) throw new BadRequestException();
    const salary = await this.db.getRepository(Salary).findOneBy({id});
    if(!salary) throw new NotFoundException();
    const action = req.method==='GET'?'read':'update';
    if(!this.factory.createForUser(req.user).can(action,subject('Salary',salary))) throw new ForbiddenException();
    req.salary = salary;
    return true;
  }
}
