import { DataSource } from 'typeorm';
import { Post, User } from './models';
export const db=new DataSource({type:'postgres',host:'127.0.0.1',port:5434,username:'lab',password:'lab',database:'graphql_lab',entities:[Post,User],synchronize:true,logging:['query']});
export async function seed(){await db.getRepository(User).upsert(Array.from({length:100},(_,i)=>({id:i+1,name:`User ${i+1}`})),['id']);await db.getRepository(Post).upsert(Array.from({length:100},(_,i)=>({id:i+1,title:`Post ${i+1}`,authorId:i+1})),['id']);}
