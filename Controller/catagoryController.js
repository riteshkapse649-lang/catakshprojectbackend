const { where } = require("sequelize")
const db = require("../model")
const Catagory = db.Catagory

exports.getCatagory = async (req,res) => {
    try {
        const data = await Catagory.findAll()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.postCatagory = async (req,res) => {
    try {
        const data = await Catagory.create(req.body)
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.putCatagory = async (req,res) => {
    try {
        const data = await Catagory.update(req.body,{where:{id:req.params.id}})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}

exports.deleteCatagory = async (req,res) => {
    try {
        const data = await Catagory.destroy({where:{id:req.params.id}})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:false,message:error.message})
    }
}