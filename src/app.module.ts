import { Module } from '@nestjs/common';
import { BalnearioModule } from './balneario/balneario.module';
import { UserModule } from './user/user.module';
import { ClienteModule } from './cliente/cliente.module';
import { CarpaModule } from './unidad-de-sombra/carpa/carpa.module';
import { SombrillaModule } from './unidad-de-sombra/sombrilla/sombrilla.module';
import { CocheraModule } from './unidad-de-sombra/cochera/cochera.module';

@Module({
  imports: [BalnearioModule, UserModule, ClienteModule, CarpaModule, SombrillaModule, CocheraModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
