import { Request, Response } from 'express'
import { THTTPResponse } from '../types/types'
import config from '../config/config'
import { EApplicationEnvironment } from '../constant/application'
import logger from './logger'
export default (
    req: Request,
    res: Response,
    resStatusCode: number,
    resMessage: string,
    data: unknown = null
): void => {
    const response: THTTPResponse = {
        success: true,
        statusCode: resStatusCode,
        request: {
            method: req.method,
            ip: req.ip || null,
            url: req.originalUrl
        },
        message: resMessage,
        data: data
    }
    logger.info(`CONTROLLER_RESPONSE`, { meta: response })

    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    if (config.ENV === EApplicationEnvironment.PRODUCTION)
        delete response.request.ip

    res.status(resStatusCode).json(response)
}

