const {prisma} = require("./config/connection");

module.exports = {
    getAll: async ()=> await prisma.menu.findMany(),
    create: async (data)=> await prisma.menu.create({data}),
    update: async (id, data) => await prisma.menu.update({where:{id: Number(id)},data}),
    delete: async (id) => await prisma.menu.delete({where:{id: Number(id)}})
}