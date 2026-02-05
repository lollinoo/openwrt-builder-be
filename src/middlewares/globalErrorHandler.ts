import { NextFunction, Request, Response } from 'express'
import { THTTPError } from '../types/types'

export default (
    err: THTTPError,
    _: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    __: NextFunction
) => {
    res.status(err.statusCode).json(err)
}

