import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AiManagerModule } from './modules/ai-manager/ai-manager.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'kvrat.db',
      autoLoadEntities: true,
      synchronize: false, // ❌ Production safe
    }),

    AuthModule,
    UsersModule,
    AiManagerModule,
  ],
})
export class AppModule {}