require("dotenv/config")
const Sequelize = require("sequelize")
const sequelize = new Sequelize(process.env.DB,process.env.DB_USER,process.env.PASSWORD,{
    dialect:"mysql",
    host:process.env.HOST
})

const db = {}
db.Sequelize = Sequelize
db.sequelize = sequelize
db.User = require("./user")(sequelize,Sequelize)
db.Catagory = require("./catagory")(sequelize,Sequelize)
db.Blog = require("./blog")(sequelize,Sequelize)
db.Comment = require("./comment")(sequelize,Sequelize)


module.exports = db
