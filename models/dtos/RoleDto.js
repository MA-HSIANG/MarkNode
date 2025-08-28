
class RoleDto {
  constructor({id,name,code,enabled,status}){
    this.id = id;
    this.name = name;
    this.code = code;
    this.enabled = enabled;
    this.status = status;
  }
}

module.exports = RoleDto;