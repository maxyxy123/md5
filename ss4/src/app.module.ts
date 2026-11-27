import { Module } from '@nestjs/common';
import { UsersController } from './users/users.controller';
import { PostsController } from './posts/posts.controller';
import { EventsController } from './events/events.controller';
import { ProductsController } from './products/products.controller';
@Module({controllers:[UsersController,PostsController,EventsController,ProductsController]})
export class AppModule {}
