import 'reflect-metadata';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { db, seed } from './db';
import { createAuthorLoader } from './author.loader';
import { LabResolver, PostResolver } from './resolvers';
@Module({imports:[GraphQLModule.forRoot<ApolloDriverConfig>({driver:ApolloDriver,autoSchemaFile:join(process.cwd(),'schema.gql'),playground:true,subscriptions:{'graphql-ws':true,'subscriptions-transport-ws':true},context:()=>({authorLoader:createAuthorLoader(db)})})],providers:[LabResolver,PostResolver]}) class AppModule {}
async function bootstrap(){await db.initialize();await seed();const app=await NestFactory.create(AppModule);await app.listen(3000);console.log('GraphQL: http://localhost:3000/graphql');}
bootstrap().catch(e=>{console.error(e);process.exit(1);});
