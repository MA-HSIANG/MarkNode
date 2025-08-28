const RoleDto = require("../dtos/RoleDto");
const ModuleDto = require("../dtos/ModuleDto");
class RoleMenuModuleDto {
  constructor({ id, menuId, roleId, moduleId, status, role, module } = {}) {
    this.id = id;
    this.menuId = menuId;
    this.roleId = roleId;
    this.moduleId = moduleId;
    this.status = status;
    this.role = role ? new RoleDto(role) : undefined;
    this.module = module ? new ModuleDto(module) : undefined;
  }
}

module.exports = RoleMenuModuleDto;