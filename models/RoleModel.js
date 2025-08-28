const {prisma} = require("./config/connection");


module.exports = {
    getAll: async ()=> await prisma.role.findMany(),
    create: async (data)=> await prisma.role.create({data}),
    update: async (id, data) => await prisma.role.update({where:{id: Number(id)},data}),
    delete: async (id) => await prisma.role.delete({where:{id: Number(id)}})
}