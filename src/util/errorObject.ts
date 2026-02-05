import responseMessage from '../constant/responseMessage'
import { THTTPError } from '../types/types'
import { Request } from 'express'
import { EApplicationEnvironment } from '../constant/application'
import config from '../config/config'
import logger from './logger'
export default (
    // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
    err: Error | unknown,
    req: Request,
    errStatusCode: number = 500
): THTTPError => {
    const errorObj: THTTPError = {
        success: false,
        statusCode: errStatusCode,
        request: {
            method: req.method,
            ip: req.ip || null,
            url: req.originalUrl
        },
        message:
            err instanceof Error
                ? err.message || responseMessage.ERROR
                : responseMessage.ERROR,
        data: null,
        trace: err instanceof Error ? { error: err.stack } : null
    }
    logger.info(`CONTROLLER_ERROR`, { meta: errorObj })

    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    if (config.ENV === EApplicationEnvironment.PRODUCTION) {
        delete errorObj.request.ip
        delete errorObj.trace
    }
    return errorObj
}

