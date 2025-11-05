import dotenv from 'dotenv'
dotenv.config()
export const {
  PORT_DB,
  USER_DB,
  PASS_DB,
  NAME_DB,
  PORT_HTTP,
  JWT_SECRET,
  JWT_SECRET_LOCAL,
  PRODUCTION
} = process.env
