const { where } = require("sequelize")
const db = require("../model")
const User = db.User

exports.getUser = async (req,res) => {
    try {
        const data = await User.findAll()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.postUser = async (req,res) => {
    try {
        const data = await User.create(req.body)
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.putUser = async (req,res) => {
    try {
        const data = await User.update(req.body,{where:{id:req.params.id}})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.deleteUser = async (req,res) => {
    try {
        const data = await User.destroy({where:{id:req.params.id}})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}