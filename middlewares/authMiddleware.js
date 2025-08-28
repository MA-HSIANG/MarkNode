const jwt = require("jsonwebtoken");
const {isTokenExpired} = require("../utils/token");
const HttpError = require("../utils/httpError");

const permissionService = require("../service/permissionService");


//驗證
function authenticateJwt(req,res,next){
    const header = req.headers.authorization;
    if(header?.startsWith('Bearer')){
        const token = header.split(" ")[1];
        try{
            const secret = process.env.JWT_SECRET;
            const payload = jwt.verify(token,secret);

            if(payload != undefined && !isTokenExpired(payload)){
                req.user = {
                    id: payload.userId,
                    roles: payload.roles || []
                };
                return next();
            }
            throw new HttpError(403,"token驗證失敗或過期");
            //return res.status(403).json({error:"token驗證失敗或過期"});
        }
        catch(e){
            next(e);
            //return res.status(400).json({error:`${e.message}`});
        }
    }
    return res.status(401).json({error:"無權限訪問"});
}
//授權
async function authorize(req, res, next) {
    const userRoles = req.user?.roles;
        
    if (!userRoles || userRoles.length === 0) {
        throw new HttpError(403,"無角色可以使用");
      //return res.status(403).json({ message: "無角色可以使用" });
    }
    try{
        const menuId = [];  
        const roleIds = userRoles.map(s=>s.id);
        
        const permissionLists = await Promise.all(
            roleIds.map(roleId => permissionService.permissionListByRoleid(roleId))
          );        
          for (const permissions of permissionLists) {
            if (permissions.length > 0) {
              const mids = permissions.map(p => p.menuId);
              menuId.push(...mids); 
            }
          }
        req.memuId = menuId;
        if (menuId.length <=0) {
            throw new HttpError(403,"你沒有權限");
          //return res.status(403).json({ message: "你沒有權限" });
        }
        next();
    }
    catch(e){
        next(e);
        //return res.status(400).json({error:`${e.message}`})
    }
}
//驗證角色有沒有權限通過
async function verify(req,res,next) {
    try{
        const userRoles = req.user?.roles;
        const apiUrl = req.baseUrl + req.route.path;
        if (!userRoles || userRoles.length === 0) {
            throw new HttpError(403,"無角色可以使用");
            //return res.status(403).json({ message: "無角色可以使用" });
        }
        const roleIds = userRoles.map(r=>r.id);
        const result = await permissionService.permissionListByRoleids(roleIds);    
        const modules = result.map(m => m.module);
        const links = [...new Set(modules.map(m => m.linkUrl))]
        if(apiUrl === links[0])
        {
            next();
        }
        else{
            throw new HttpError(401,"您沒有權限使用!");
            //return res.status(401).json({error:"您沒有權限使用!"});
        }
        
    }
    catch(e){
        next(e);
        //return res.status(400).json({error:`${e.message}`})
    }
}
module.exports = {authenticateJwt,authorize,verify}
  