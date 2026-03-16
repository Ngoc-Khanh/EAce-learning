import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { IConfig } from 'src/domain/ports/config'
import * as entities from 'src/domain/ports/entities'

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [IConfig],
      useFactory: (config: IConfig) => {
        const protocol = new URL(config.database.default).protocol

        return {
          type: 'postgres',
          url: config.database.default,
          ssl:
            protocol === 'postgress'
              ? { rejectUnauthorized: false }
              : undefined,
          entities: Object.values(entities),
          synchronize: true,
          autoLoadEntities: true,
        }
      },
    }),
  ],
})
export class PersistenceModule {}
