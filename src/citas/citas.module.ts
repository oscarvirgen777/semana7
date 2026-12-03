import { Module } from '@nestjs/common';
import { CitasController } from './citas.controller';
import { CitasService } from './citas.service';
import { PacientesModule } from '../pacientes/pacientes.module';

@Module({
  controllers: [CitasController],
  providers: [CitasService],
  imports: [PacientesModule],

})
export class CitasModule {}
