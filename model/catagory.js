module.exports = (sequelize,Sequelize) =>{
const catagory = sequelize.define("catagory",{
catagory_name:{
    type:Sequelize.STRING
},
user_id:{
    type:Sequelize.STRING
}
})
return catagory
}