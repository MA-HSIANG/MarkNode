const BaseService = require('./baseService');
const userRoleModel = require("../models/UserRoleModel"); 

class UserRoleService extends BaseService{
    constructor(){
        super(userRoleModel)
    }
    async getUserRoleById(userId){
        return this.model.getAll({
            where:{
                userId:Number(userId),
                status:true
            },
        })
    }
    async getUserRolePermission(userId){
        return this.model.getAll({
            where:{
                userId:Number(userId),
                status:true
            },
            include: {
                role: true,
                user: true,
            },
        })
    }
}

module.exports = new UserRoleService();