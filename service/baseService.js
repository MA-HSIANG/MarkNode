class BaseService{
  constructor(model){
      this.model = model;
  }
  getAll = async (req,res)=>{
      try{
          const items = await this.model.getAll();
          res.json(items);
      }
      catch(e){
          res.status(500).json({error:e.message});
      }
  };
  create = async (req,res)=>{
      try{
          const newItem = await this.model.create(req.body);
          res.json(newItem);
      }
      catch(e){
          res.status(500).json({error:e.message});
      }
  };
  update = async (req,res)=>{
      try{
          const updateItem = await this.model.update(req.params.id,req.body);
          res.json(updateItem);
      }
      catch(e){
          res.status(500).json({error:e.message});
      }
  };
  delete = async (req,res)=>{
      try{
          await this.model.remove(req.params.id);
          res.status(204).send();
      }
      catch(e){
          res.status(500).json({error:e.message});
      }
  }
}

module.exports = BaseService;
