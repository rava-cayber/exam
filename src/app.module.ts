import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './core/prisma/prisma.module';
import { UserModule } from './user/user.module';
import { ProfileModule } from './profile/profile.module';
import { SubscriptionPlanModule } from './subscription-plan/subscription-plan.module';
import { UserSubscriptionModule } from './user-subscription/user-subscription.module';
import { PaymentModule } from './payment/payment.module';
import { CategoryModule } from './category/category.module';
import { MovieModule } from './movie/movie.module';
import { MovieCategoryModule } from './movie-category/movie-category.module';
import { MovieFileModule } from './movie-file/movie-file.module';
import { FavoriteModule } from './favorite/favorite.module';
import { ReviewModule } from './review/review.module';
import { WatchHistoryModule } from './watch-history/watch-history.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../.env', '.env'],
    }),
    AuthModule,
    PrismaModule,
    UserModule,
    ProfileModule,
    SubscriptionPlanModule,
    UserSubscriptionModule,
    PaymentModule,
    CategoryModule,
    MovieModule,
    MovieCategoryModule,
    MovieFileModule,
    FavoriteModule,
    ReviewModule,
    WatchHistoryModule,
  ],
})
export class AppModule {}
