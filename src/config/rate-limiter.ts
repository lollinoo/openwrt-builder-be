import { Connection } from 'mongoose'
import { RateLimiterMongo } from 'rate-limiter-flexible'

const DURATION = 60
const MAX_REQUESTS = 10

export let rateLimiterMongo: null | RateLimiterMongo = null
export const initRateLimiter = (mongooseConnection: Connection) => {
    rateLimiterMongo = new RateLimiterMongo({
        storeClient: mongooseConnection,
        points: MAX_REQUESTS,
        duration: DURATION
    })
}
