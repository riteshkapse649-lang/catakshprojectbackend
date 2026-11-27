const {getComment,postComment,putComment,deleteComment} = require("../Controller/commentController")
const { get, put } = require("./catagoryRoute")

const route = require("express").Router()

route.get("/",getComment)
route.post("/",postComment)
route.put("/:id",putComment)
route.delete("/:id",deleteComment)

module.exports = route