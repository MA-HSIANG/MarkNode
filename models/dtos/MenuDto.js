class MenuDto{
    constructor({id,name,title,path,parentId,moduleId,icon,enabled,status}){
        this.id = id;
        this.name = name;
        this.title = title;
        this.path = path;
        this.parentId = parentId;
        this.moduleId = moduleId;
        this.icon = icon;
        this.enabled = enabled;
        this.status = status;
    }
}

module.exports = MenuDto;