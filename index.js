import SERVER from './src/config/app.js'
import DATA_BASE from './src/config/db.js'
import { PORT_HTTP } from './src/config/config.js'

const PORT = PORT_HTTP || 3001

SERVER.listen(PORT, async () => {
  await DATA_BASE.sync({ force: true })
  console.log(`Server is listening on port ${PORT}`)
})
