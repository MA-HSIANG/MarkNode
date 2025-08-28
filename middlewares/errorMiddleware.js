const logger = require("../service/loggerService");
const HttpError = require("../utils/httpError")

function errorHandler(err,req,res,next){
    console.error("全局攔截錯誤:",err);
    logger.error(`${req.method} ${req.originalUrl} - ${err.message}\n${err.stack}`);

    if(err instanceof HttpError){
        return res.status(err.statusCode).json({
            success:false,
            message: err.message
        });
    }

    //預設500
    res.status(500).json({
        success:false,
        message:"伺服器內部錯誤",
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    })
}

module.exports = errorHandler;