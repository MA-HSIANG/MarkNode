const BaseService = require('./baseService');

const MenuModel = require("../models/MenuModel");

class MenuService extends BaseService{
    constructor(){
        super(MenuModel)
    }
    async getMenus(){
        return this.model.getAll({
            where:{
                status:true,
            }
        });
    }
}

module.exports = MenuService;