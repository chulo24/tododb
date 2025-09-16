import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { TaskModule } from './task/task.module';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',           // or your remote DB host
      port: 3306,
      username: 'root',
      password: '123456789',
      database: 'to do list',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,  // ❗ Dev only: auto-creates tables
    }), UserModule, TaskModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
