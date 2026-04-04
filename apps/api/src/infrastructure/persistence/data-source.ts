import 'dotenv/config'
import { DataSource } from 'typeorm'
import * as entities from 'src/infrastructure/entity'

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URI,
  entities: Object.values(entities),
  migrations: ['src/infrastructure/persistence/migrations/*.ts'],
})
