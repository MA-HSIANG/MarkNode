const express = require("express");
const app = express();
const accountRoutes = require('./routes/accountRoutes');
const permissionRoutes = require('./routes/permissionRoutes');
const logger = require("./service/loggerService");
const errorHandler = require('./middlewares/errorMiddleware')

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/account', accountRoutes);
app.use('/api/v1/permission', permissionRoutes);

app.get("/",(req,res)=>{
    res.send("MarkNode WebApi server");
});
app.listen(3000,()=>{
    console.log("伺服器Port:3000 運行中...");
});

app.use(errorHandler);

//同步例外錯誤
process.on("uncaughtException",(err)=>{
    console.error("例外錯誤",err);
    logger.error("例外錯誤",{message:"捕獲例外錯誤",stack:err.stack});
});
// 捕捉未處理的 Promise 拒絕
process.on("unhandledRejection", (reason, promise) => {
    console.error("未處理的Promise拒絕:",reason);
    logger.error("未處理的Promise拒絕:", { reason });
});
  