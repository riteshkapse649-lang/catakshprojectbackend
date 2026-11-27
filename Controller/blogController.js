const { where } = require("sequelize")
const db = require("../model")
const Blog = db.Blog

exports.getBlog = async (req,res) => {
    try {
        const data = await Blog.findAll()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.postBlog = async (req,res) => {
    try {
        const data = await Blog.create(req.body)
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.putBlog = async (req,res) => {
    try {
        const data = await Blog.update(req.body,{where:{id:req.params.id}})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.deleteBlog = async (req,res) => {
    try {
       const data = await Blog.destroy({where:{id:req.params.id}})
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}