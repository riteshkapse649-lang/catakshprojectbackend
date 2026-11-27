const db = require("../model")
const Comment = db.Comment

exports.getComment = async (req,res) => {
    try {
        const data = await Comment.findAll()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.postComment = async (req,res) => {
    try {
        const data = await Comment.create(req.body)
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.putComment = async (req,res) => {
    try {
        const data = await Comment.update(req.body,{where:{id:req.params.id}})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.deleteComment = async (req,res) => {
    try {
        const data = await Comment.destroy({where:{id:req.params.id}})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}