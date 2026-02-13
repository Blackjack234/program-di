import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DiskModule } from './modules/disk/disk.module';
import { ComputerModule } from './modules/computer/computer.module';
import { PowerModule } from './modules/power/power.module';
import { CpuModule } from './modules/cpu/cpu.module';

@Module({
  imports: [DiskModule, ComputerModule, PowerModule, CpuModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
