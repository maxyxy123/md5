import 'reflect-metadata';
import 'dotenv/config';
import { Module, ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { User, Salary, RefreshSession } from './entities';
import { AuthService, Blacklist } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { CaslAbilityFactory, SalaryGuard } from './casl';
import { AuthController, SalaryController } from './controllers';
@Module({imports:[TypeOrmModule.forRoot({type:'postgres',url:process.env.DATABASE_URL,entities:[User,Salary,RefreshSession],synchronize:true}),PassportModule,JwtModule.register({secret:process.env.JWT_SECRET,signOptions:{expiresIn:'15m',algorithm:'HS256'}})],controllers:[AuthController,SalaryController],providers:[AuthService,Blacklist,JwtStrategy,CaslAbilityFactory,SalaryGuard]})
class AppModule {}
async function bootstrap(){
  if(!process.env.JWT_SECRET || !process.env.DATABASE_URL) throw new Error('Copy .env.example to .env first');
  const app=await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true,transform:true}));
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  await app.listen(3000);
}
bootstrap();
