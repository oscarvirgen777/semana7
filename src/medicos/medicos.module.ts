import { Module } from '@nestjs/common'
import { MedicosController } from './medicos.controller'
import { MedicosService } from './medicos.service'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [AuthModule],
  controllers: [MedicosController],
  providers: [MedicosService],
})
export class MedicosModule {}
