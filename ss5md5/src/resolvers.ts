import { Resolver, Query, Mutation, Args, Int, Parent, ResolveField, Context, Subscription } from '@nestjs/graphql';
import { PubSub } from 'graphql-subscriptions';
import { Product, ProductStatus, Order, CreateOrderInput, Post, User, SearchResultUnion } from './models';
import { emailScalar } from './email.scalar';
import { db } from './db';
import { createAuthorLoader } from './author.loader';
const pubsub=new PubSub();
@Resolver() export class LabResolver {
 private products:Product[]=[]; private orderId=0;
 @Query(()=>[Product]) productsList(){return this.products;}
 @Mutation(()=>Product) async createProduct(@Args('name') name:string,@Args('status',{type:()=>ProductStatus}) status:ProductStatus){const product={id:this.products.length+1,name,status};this.products.push(product);await pubsub.publish('productCreated',{productCreated:product});return product;}
 @Subscription(()=>Product) productCreated(){return pubsub.asyncIterableIterator('productCreated');}
 @Mutation(()=>Order) createOrder(@Args('input') input:CreateOrderInput){return {id:++this.orderId,items:input.items};}
 @Query(()=>[SearchResultUnion]) async search(){const id=()=>Math.floor(Math.random()*100)+1;return [await db.getRepository(Post).findOneByOrFail({id:id()}),await db.getRepository(User).findOneByOrFail({id:id()})];}
 @Mutation(()=>String) validateEmail(@Args('email',{type:()=>emailScalar}) email:string){console.log('Email resolver executed');return email;}
 @Query(()=>[Post]) posts(){return db.getRepository(Post).find({order:{id:'ASC'},take:100});}
 @Query(()=>[Post]) postsWithoutLoader(){return db.getRepository(Post).find({order:{id:'ASC'},take:100});}
}
@Resolver(()=>Post) export class PostResolver {
 @ResolveField(()=>User) author(@Parent() post:Post,@Context() ctx:{authorLoader:ReturnType<typeof createAuthorLoader>},@Args('batch',{type:()=>Boolean,defaultValue:true}) batch:boolean){return batch?ctx.authorLoader.load(post.authorId):db.getRepository(User).findOneByOrFail({id:post.authorId});}
}
