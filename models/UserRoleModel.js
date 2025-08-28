const {prisma} = require("./config/connection");

module.exports = {
    getAll: async (args)=> await prisma.userRole.findMany(args),
    create: async (data)=> await prisma.userRole.create({data}),
    update: async (id, data) => await prisma.userRole.update({where:{id: Number(id)},data}),
    delete: async (id) => await prisma.userRole.delete({where:{id: Number(id)}})
}