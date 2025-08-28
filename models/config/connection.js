const { PrismaMssql } = require('@prisma/adapter-mssql');
const { PrismaClient } = require('@prisma/client');

const adapter = new PrismaMssql({
  server: '192.168.11.105',  
  port: 1433,
  database: 'MarkNode',
  user: 'Pojen_TEST_User',
  password: 'Pojen$45030937', 
  options: {
    encrypt: true,
    trustServerCertificate: true, // 僅在開發環境測試使用
  },
})

const prisma = new PrismaClient({ adapter })

module.exports = { prisma };