import { ObjectType, Field, Int, InputType, registerEnumType, createUnionType } from '@nestjs/graphql';
import { Entity, PrimaryColumn, Column } from 'typeorm';
export enum ProductStatus { IN_STOCK='IN_STOCK', OUT_OF_STOCK='OUT_OF_STOCK', DISCONTINUED='DISCONTINUED' }
registerEnumType(ProductStatus,{name:'ProductStatus'});
@ObjectType() export class Product { @Field(()=>Int) id:number; @Field() name:string; @Field(()=>ProductStatus) status:ProductStatus; }
@InputType() export class CreateOrderItemInput { @Field(()=>Int) productId:number; @Field(()=>Int) quantity:number; }
@InputType() export class CreateOrderInput { @Field(()=>[CreateOrderItemInput]) items:CreateOrderItemInput[]; }
@ObjectType() export class OrderItem { @Field(()=>Int) productId:number; @Field(()=>Int) quantity:number; }
@ObjectType() export class Order { @Field(()=>Int) id:number; @Field(()=>[OrderItem]) items:OrderItem[]; }
@Entity() @ObjectType() export class User { @PrimaryColumn('int') @Field(()=>Int) id:number; @Column('text') @Field() name:string; }
@Entity() @ObjectType() export class Post { @PrimaryColumn('int') @Field(()=>Int) id:number; @Column('text') @Field() title:string; @Column('int') authorId:number; @Field(()=>User) author:User; }
export const SearchResultUnion=createUnionType({name:'SearchResultUnion',types:()=>[Post,User] as const,resolveType:v=>'title' in v?Post:User});
