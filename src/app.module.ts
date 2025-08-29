import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module';
import { CommonModule } from './common/common.module';
import { AuthModule } from './auth/auth.module';
import { ClientsModule } from './clients/clients.module';
import { TypePaymentModule } from './type-payment/type-payment.module';
import { TypeIdentificationModule } from './type-identification/type-identification.module';
import { AttendanceOptionsModule } from './attendance-options/attendance-options.module';

@Module({
  imports: [
    ConfigModule.forRoot(),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +(process.env.DB_PORT || 5432),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true,
      synchronize: true,
    }),
    ProductsModule,
    CommonModule,
    AuthModule,
    ClientsModule,
    TypePaymentModule,
    TypeIdentificationModule,
    AttendanceOptionsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
