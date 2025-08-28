const permissionService = require('../service/permissionService');
const userService = require("../service/userService");
const logger = require("../service/loggerService");
const UserDto = require("../models/dtos/UserDto");
const HttpError = require("../utils/httpError");

const authController = {
  login: async (req,res)=>{
    const {loginName,password,email} = req.body;
    if(loginName == "",password ==""){
      throw new HttpError(400,"帳號、密碼不可留空");
    }
    let user = await userService.onLogin(loginName,password);

    if(user.length > 0 ){
      res.json(user);
    }
    else{
      throw new HttpError(400,"帳號或密碼錯誤");
    }
  },
  resgist: async(req,res)=>{
    const {name,loginName,password} = req.body;
    if(name=='' || loginName == '' || password == ''){
      throw new HttpError(400,"帳號、密碼、姓名不可留空");
    }
    let flag = await userService.onResgist(name,loginName,password);
    if(flag){
      res.json({success:true,message:'註冊成功'}) 
    }else{
      throw new HttpError(400,"註冊失敗");
    }
    
  },
  getAll: async (req, res) => {
    const result = await permissionService.getAll();
    return res.json(result);
  },
  getPermission: async (req, res) => {
    const { roleId } = req.params;
    const result = await permissionService.permissionListByRoleid(roleId);

    return res.json(result);
  },
  getRoutes: async(req,res) => {
    if(req.memuId.length > 0){
      const memus = await permissionService.permissionMenuLists(req.memuId);
      res.json(memus);
    }else{
      logger.error("發生錯誤，無法取得選單權限!");
      throw new HttpError(400,"發生錯誤，無法取得選單權限!");
    }
  }
};

module.exports = authController;