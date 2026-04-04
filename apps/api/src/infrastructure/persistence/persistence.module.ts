import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Env, IConfig } from 'src/domain/ports/config'
import * as entities from 'src/infrastructure/entity'

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [IConfig],
      useFactory: (config: IConfig) => {
        const protocol = new URL(config.database.default).protocol
        const isDev = config.env === 'development'

        return {
          type: 'postgres',
          url: config.database.default,
          ssl:
            protocol === 'postgress'
              ? { rejectUnauthorized: false }
              : undefined,
          entities: Object.values(entities),
          synchronize: isDev,
          autoLoadEntities: true,
          migrationsRun: !isDev,
          migrations: ['dist/infrastructure/persistence/migrations/*.js'],
        }
      },
    }),
  ],
})
export class PersistenceModule {}
