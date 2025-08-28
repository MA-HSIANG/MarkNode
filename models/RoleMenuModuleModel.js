const {prisma} = require("./config/connection");

module.exports = {
    getAll: async (args)=> await prisma.roleMenuModule.findMany(args),
    create: async (data)=> await prisma.roleMenuModule.create({data}),
    update: async (id, data) => await prisma.roleMenuModule.update({where:{id: Number(id)},data}),
    delete: async (id) => await prisma.roleMenuModule.delete({where:{id: Number(id)}})
}
