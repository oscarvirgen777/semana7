import { Module } from '@nestjs/common'
import { PacientesController } from './pacientes.controller'
import { PacientesService } from './pacientes.service'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [AuthModule],
  controllers: [PacientesController],
  providers: [PacientesService],
  exports: [PacientesService],
})
export class PacientesModule {}
