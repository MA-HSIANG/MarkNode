const {prisma} = require("./config/connection");

module.exports = {
    getAll: async (args)=> await prisma.user.findMany(args),
    create: async (data)=> await prisma.user.create({data}),
    update: async (id, data) => await prisma.user.update({where:{id: Number(id)},data}),
    delete: async (id) => await prisma.user.delete({where:{id: Number(id)}})
}