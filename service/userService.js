const JWT_SECRET = process.env.JWT_SECRET;
const SALT = process.env.SALT;
const SALTROUNDS = process.env.SALTROUNDS;
const jwt = require('jsonwebtoken');
const bcrypt = require("bcrypt");

const BaseService = require('./baseService');
const UserRoleService = require("./userRoleService");

const userDto = require("../models/dtos/UserDto");
const roleDto = require("../models/dtos/RoleDto");
const userModel = require("../models/UserModel"); 


class UserService extends BaseService{
    constructor(){
        super(userModel)
    }
    async onResgist(name,loginName,password){
        const bcryptPassword = await bcrypt.hash(password, Number(SALTROUNDS))
        const theUser = await this.model.getAll({
            where:{
                name:name,
                status:true
            }
        })
        
        if(theUser.length > 0){
            return false;
        }
        await this.model.create({
            name,
            loginName,
            password: bcryptPassword,
            enable: true,
            status: true,
            CreateId:1,
        })
        return true;
    }
    async onLogin(loginName, password) {
        
        const user = await this.model.getAll({
            where: {
                loginName: loginName,
                status: true,
            }
        });
        if (!user || user.length === 0) {
            return [];
        }
       
        const isMatch = await bcrypt.compare(password, user[0].password);
        if (!isMatch) {
            return []; 
        }
   

        const dto = user.map(item => new userDto(item));
        const userRole = await UserRoleService.getUserRolePermission(dto[0].id);
       
        let roleList = [];
        let payload = {};
        if(userRole.length > 0){
            roleList = Array(userRole[0].role).map(s=> new roleDto(s));
            payload = {
                userId: dto[0].id,
                roles: roleList
            };
        }
        const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });
        
        dto[0].accessToken = accessToken;      
        dto[0].role = roleList;
        return dto;
    }
    async getById(userId){
        const data = await this.model.getAll({
            where:{
                status:true,
                id:userId
            }
        });
        const result = data.map(item => new userDto(item));

        return result;
    }
    async add(data){
        await this.model.create(data);

        return true;
    }
}

module.exports = new UserService()
