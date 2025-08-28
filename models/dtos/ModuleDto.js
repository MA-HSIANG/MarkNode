class ModuleDto{
  constructor({id,linkUrl,enable,status}){
    this.id = id;
    this.linkUrl = linkUrl;
    this.enable = enable;
    this.status = status;
  }
}

module.exports = ModuleDto;