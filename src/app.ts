import express, { Application, NextFunction, Request, Response } from 'express'
import path from 'path'
import router from './router/apiRouter'
import globalErrorHandler from './middlewares/globalErrorHandler'
import responseMessage from './constant/responseMessage'
import httpError from './util/httpError'
import helmet from 'helmet'
import cors from 'cors'
const app: Application = express()

// Middlewares
// TODO: Better Security Handling
app.use(helmet())
// TODO: Better CORS Handling
app.use(
    cors({
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        origin: '*',
        // allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true
    })
)
app.use(express.json())
app.use(express.static(path.join(__dirname, '../', 'public')))

// Routes
app.use('/api/v1', router)

// 404 Handler
app.use((req: Request, _: Response, next: NextFunction) => {
    try {
        throw new Error(responseMessage.NOT_FOUND('Path'))
    } catch (error) {
        httpError(next, error, req, 404)
    }
})

// Global Error Handler
app.use(globalErrorHandler)
export default app

