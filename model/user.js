module.exports = (sequelize,Sequelize) =>{
const user = sequelize.define("user",{
    first_name:{
        type:Sequelize.STRING
    },
    last_name:{
        type:Sequelize.STRING
    },
    email:{
        type:Sequelize.STRING
    },
    mobile_no:{
        type:Sequelize.STRING
    },
    city:{
        type:Sequelize.STRING
    },
    pincode:{
         type:Sequelize.STRING
    },
    password:{
         type:Sequelize.STRING
    },
    role:{
         type:Sequelize.STRING
    }
})
return user
}