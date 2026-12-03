import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { Exclude } from 'class-transformer';
@Entity()
export class User {
  @PrimaryGeneratedColumn() id: number;
  @Column({unique:true}) email: string;
  @Exclude() @Column() password: string;
  @Column({type:'int'}) departmentId: number;
  @Column() avatarUrl: string;
}
@Entity()
export class RefreshSession {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({unique:true}) tokenHash: string;
  @Column({type:'int'}) userId: number;
  @Column({type:'timestamptz'}) expiresAt: Date;
}
@Entity()
export class Salary {
  @PrimaryGeneratedColumn() id: number;
  @Column({type:'int'}) ownerId: number;
  @Column({type:'int',default:10000000}) amount: number;
}
