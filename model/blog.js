module.exports = (sequlize,Sequelize) =>{
    const blog = sequlize.define("blog",{
        title:{
            type:Sequelize.STRING
        },
        contant:{
            type:Sequelize.STRING
        },
        slug:{
            type:Sequelize.STRING
        },
        author:{
            type:Sequelize.STRING
        },
        likes:{
            type:Sequelize.STRING
        },
        comment_id:{
            type:Sequelize.STRING
        },
            user_id:{
            type:Sequelize.STRING
        },
        feature_img:{
            type:Sequelize.STRING
        },
        feature:{
            type:Sequelize.STRING
        },
        youtube_link:{
            type:Sequelize.STRING
        }
    }) 
    return blog
}
