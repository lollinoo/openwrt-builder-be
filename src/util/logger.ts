import { createLogger, format, transports } from 'winston'
import {
    ConsoleTransportInstance,
    FileTransportInstance
} from 'winston/lib/winston/transports'
import util from 'util'
import config from '../config/config'
import { EApplicationEnvironment } from '../constant/application'
import path from 'path'
import { blue, red, yellow, green, magenta } from 'colorette'

import 'winston-mongodb'
import { MongoDBTransportInstance } from 'winston-mongodb'

// Linking Trace Support
import * as sourceMapSupport from 'source-map-support'
sourceMapSupport.install()

// Color Support

const colorizedLevel = (level: string) => {
    switch (level) {
        case 'ERROR':
            return red(level)
        case 'INFO':
            return blue(level)
        case 'WARN':
            return yellow(level)
        default:
            return level
    }
}

const consoleLogFormat = format.printf((info) => {
    const { level, message, timestamp, meta = {} } = info
    const customLevel = colorizedLevel(level.toUpperCase())
    const customMessage = message
    const customTimestamp = green(timestamp as string)
    const customMeta = util.inspect(meta, {
        showHidden: false,
        depth: null,
        colors: true
    })
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    const customLog = `${'--------------------'}\n${customLevel} [${customTimestamp}] ${customMessage}\n${magenta('META:')} ${customMeta}\n`
    return customLog
})

const consoleTransport = (): Array<ConsoleTransportInstance> => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    if (config.ENV === EApplicationEnvironment.DEVELOPMENT) {
        return [
            new transports.Console({
                level: 'debug',
                format: format.combine(format.timestamp(), consoleLogFormat)
            })
        ]
    }
    return []
}

const fileLogFormat = format.printf((info) => {
    const { level, message, timestamp, meta = {} } = info
    const logMeta: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(
        // TODO: THIS IS A WORKAROUND FOR AN ERROR
        meta as Record<string, unknown>
    )) {
        if (value instanceof Error) {
            logMeta[key] = {
                name: value.name,
                message: value.message,
                trace: value.stack || ''
            }
        } else logMeta[key] = value
    }

    const logData = {
        level: level.toUpperCase(),
        message,
        timestamp,
        meta: logMeta
    }
    return JSON.stringify(logData, null, 4)
})

const fileTransport = (): Array<FileTransportInstance> => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    if (config.ENV === EApplicationEnvironment.DEVELOPMENT) {
        return [
            new transports.File({
                filename: path.join(
                    __dirname,
                    '../',
                    '../',
                    'logs',
                    `${config.ENV}.log`
                ),
                level: 'debug',
                format: format.combine(format.timestamp(), fileLogFormat)
            })
        ]
    }
    return []
}

const mongoDBTransport = (): Array<MongoDBTransportInstance> => {
    return [
        new transports.MongoDB({
            level: 'info',
            db: config.DB.MONGOCNSTRING,
            metaKey: 'meta',
            expireAfterSeconds: 3600 * 24 * 30,
            collection: 'gestionale-logs' // TODO: REPLACE HARDCORDED COLLECTION
        })
    ]
}

export default createLogger({
    defaultMeta: {
        meta: {}
    },
    transports: [
        ...fileTransport(),
        ...mongoDBTransport(),
        ...consoleTransport()
    ]
})

