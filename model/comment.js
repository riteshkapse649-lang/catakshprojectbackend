module.exports = (sequelize,Sequelize) =>{
    const comment = sequelize.define("comment",{
        comment_id:{
            type:Sequelize.STRING
        },
        user_id:{
            type:Sequelize.STRING
        },
        blog_id:{
            type:Sequelize.STRING
        },
        Comment:{
            type:Sequelize.STRING
        }
    })
    return comment
}