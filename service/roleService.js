const BaseService = require('./baseService');
const roleModel = require("../models/roleModel"); 

class RoleService extends BaseService{
    constructor(){
        super(roleModel)
    }
    async getRoles(){
        return this.model.getAll({
            where:{
                status:true
            }
        })
    }
}

module.exports = new RoleService();