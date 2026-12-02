import DataLoader from 'dataloader';
import { DataSource, In } from 'typeorm';
import { User } from './models';
export function createAuthorLoader(db:DataSource){return new DataLoader<number,User>(async ids=>{const users=await db.getRepository(User).findBy({id:In([...ids])});const map=new Map(users.map(u=>[u.id,u]));return ids.map(id=>map.get(id)??new Error('Author not found'));});}
