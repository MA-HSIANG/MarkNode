class UserRoleDto{
  constructor({id,userId,roleId,status,role}) {
    this.id = id;
    this.userId = userId;
    this.roleId = roleId;
    this.status = status;
    this.role = role;
  }
}

module.exports = UserRoleDto;