import { Controller, Post, Get, Patch, Body, Req, UseGuards, HttpCode, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { DataSource } from 'typeorm';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, RefreshDto, SalaryDto } from './dto';
import { User, Salary } from './entities';
import { SalaryGuard } from './casl';
@Controller('auth')
export class AuthController {
  constructor(private auth:AuthService,private db:DataSource) {}
  @Post('register') register(@Body() dto:RegisterDto){return this.auth.register(dto);}
  @Post('login') @HttpCode(200) login(@Body() dto:LoginDto){return this.auth.login(dto);}
  @Post('refresh') @HttpCode(200) refresh(@Body() dto:RefreshDto){return this.auth.refresh(dto.refresh_token);}
  @Post('logout') @HttpCode(200) @UseGuards(AuthGuard('jwt')) logout(@Req() req:any,@Body() dto:RefreshDto){return this.auth.logout(req.user,dto.refresh_token);}
  @Get('me') @UseGuards(AuthGuard('jwt')) async me(@Req() req:any){const user=await this.db.getRepository(User).findOneBy({id:req.user.id});if(!user)throw new UnauthorizedException();return user;}
}
@Controller('salary') @UseGuards(AuthGuard('jwt'),SalaryGuard)
export class SalaryController {
  constructor(private db:DataSource) {}
  @Get(':id') read(@Req() req:any){return req.salary;}
  @Patch(':id') update(@Req() req:any,@Body() dto:SalaryDto){return this.db.getRepository(Salary).save(Object.assign(req.salary,{amount:dto.amount}));}
}
