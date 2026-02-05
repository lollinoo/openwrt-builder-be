import { connection } from 'mongoose'
import app from './app'
import config from './config/config'
import dbService from './service/dbService'
import logger from './util/logger'
import { initRateLimiter } from './config/rate-limiter'

// TODO: Better connection Handling
const startServer = async () => {
    try {
        const dbConnection = await dbService.connect()

        logger.info(`DB CONNECTION`, {
            meta: {
                CONNECTION_NAME: connection.name
            }
        })
        initRateLimiter(dbConnection)
        logger.info(`RATE LIMIT INITIALIZED`)

        const server = app.listen(config.PORT, () => {
            try {
                logger.info(`SERVER STARTED`, {
                    meta: {
                        PORT: config.PORT,
                        SERVER_URL: config.SERVERURL
                    }
                })
            } catch (error) {
                logger.error(`SERVER ERROR`, { meta: error })
                server.close((error) => {
                    if (error) logger.error(`SERVER ERROR`, { meta: error })
                    process.exit(1)
                })
            }
        })
    } catch (error) {
        logger.error(`DB CONNECTION ERROR`, { meta: error })
        process.exit(1)
    }
}

void startServer()

