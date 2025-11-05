import { Sequelize } from 'sequelize'
import { PORT_DB, USER_DB, PASS_DB, NAME_DB } from './config.js'

const DATA_BASE = new Sequelize(
  `postgres://${USER_DB}:${PASS_DB}@${PORT_DB}/${NAME_DB}`,
  {
    logging: false
  }
)

export default DATA_BASE
