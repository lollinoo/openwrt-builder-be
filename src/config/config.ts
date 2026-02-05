import dotenvFlow from 'dotenv-flow'
dotenvFlow.config()
export default {
    ENV: process.env.ENV || 'development',
    PORT: parseInt(process.env.PORT || '3000'),
    SERVERURL: process.env.SERVER_URL || 'http://localhost:3000',
    DB: {
        MONGOCNSTRING: process.env.MONGOCNSTRING || 'localhost'
    }
}

