const {createLogger, format, transport, transports} = require("winston")
const DailyRotateFile = require("winston-daily-rotate-file");

//格式
const logFormat = format.combine(
    format.timestamp({format: "YYYY-MM-DD HH:mm:ss"}),
    format.printf(info => `[${info.timestamp}] ${info.level.toUpperCase()}:${info.message}`)
)

const levelFilter = (level) =>
    format((info) => (info.level === level ? info : false))();

//建立
const logger = createLogger({
    format: logFormat,
    transports:
    [
        new transports.Console({level:"debug"}),

        //錯誤log
        new DailyRotateFile({
            filename: "logs/error-%DATE%.log",
            datePattern: "YYYY-MM-DD",
            level: "error",
            zippedArchive: true,
            maxSize: "20m",
            maxFiles: "14d",
            format: format.combine(levelFilter("error"), logFormat),
        }),
        //一般log
        new DailyRotateFile({
            filename: "logs/info-%DATE%.log",
            datePattern: "YYYY-MM-DD",
            level:"info",
            zippedArchive: true,
            maxSize: "20m",
            maxFiles: "14d",
            format: format.combine(levelFilter("info"), logFormat),
        })
    ]
});

module.exports = logger;