const {prisma} = require("./config/connection");

module.exports = {
    getAll: async ()=> await prisma.module.findMany(),
    create: async (data)=> await prisma.module.create({data}),
    update: async (id, data) => await prisma.module.update({where:{id: Number(id)},data}),
    delete: async (id) => await prisma.module.delete({where:{id: Number(id)}})
}