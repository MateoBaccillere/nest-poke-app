import { HttpModule, Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';

@Module({
  imports: [HttpModule],
  controllers: [SeedController],
  providers: [SeedService]
})
export class SeedModule {}
