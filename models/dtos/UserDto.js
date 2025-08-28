class UserDto{
    constructor({id,name,loginName,email}){
        this.id = id;
        this.name = name;
        this.email = email;
        this.loginName = loginName;
        this.role = "";
        this.accessToken = null;
    }
}

module.exports = UserDto;