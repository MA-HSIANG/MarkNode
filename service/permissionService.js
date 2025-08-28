const BaseService = require('./baseService');
const RoleMenuModuleDto = require("../models/dtos/RoleMenuModuleDto");
const MenuDto = require("../models/dtos/MenuDto")

const CacheService = require('./cacheService');
const cacheKeys = require('../constValue/keys');

const roleMenuModuleModel = require('../models/RoleMenuModuleModel');
const menuModel = require('../models/MenuModel');


class RoleMenuModuleService extends BaseService {
  constructor() {
    super(roleMenuModuleModel);
  }

  async permissionListByRoleid(id){
    const data = await this.model.getAll({
        where: {
          status: true,
          role: {
            is: {
              status: true,
              id:Number(id),
            },
          },
          module: {
            is: {
              status: true,
            },
          },
        },
        include: {
          role: true,
          module: true,
        },
    });
    const result = data.map(item => new RoleMenuModuleDto(item));

    return result;
  }
  async permissionListByRoleids(ids){
    const data = await this.model.getAll({
        where: {
          status: true,
          role: {
            is: {
              status: true,
              id:{in: ids.map(id=> Number(id))},
            },
          },
          module: {
            is: {
              status: true,
            },
          },
        },
        include: {
          role: true,
          module: true,
        },
    });
    const result = data.map(item => new RoleMenuModuleDto(item));

    return result;
  }
  async permissionMenuLists(mids) {
    let result = [];
    let data = {};
    const cacheKey = cacheKeys.MENU_PERMISSION + 'all';
    const cached = CacheService.get(cacheKey);
    if(cached){
      const filtered = cached.filter(c => c.status && mids.includes(c.id));
      result = filtered.map(item => new MenuDto(item));
      return result;
    }

    data = await menuModel.getAll({
      where: {
        status: true,
        id: { in: mids.map(id => Number(id)) },
      },
    });
    result = data.map(item => new MenuDto(item));
    
    CacheService.set(cacheKey,data,60 * 5);

    return result;
  }
  async permissionList() {
    return this.model.getAll({
        where: {
          status: true,
          role: {
            is: {
              status: true,
            },
          },
          module: {
            is: {
              status: true,
            },
          },
        },
        include: {
          role: true,
          module: true,
        },
      });
  }
  
}


module.exports = new RoleMenuModuleService();