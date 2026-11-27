const {getCatagory,postCatagory,putCatagory,deleteCatagory} = require("../Controller/catagoryController")

const route = require("express").Router()

route.get("/",getCatagory)
route.post("/",postCatagory)
route.put("/:id",putCatagory)
route.delete("/:id",deleteCatagory)

module.exports = route