const express = require("express")
const userRoute = require("./Routes/userRotue")
const userCatagory = require("./Routes/catagoryRoute")
const userBlog = require("./Routes/blogRoute")
const userComment = require("./Routes/commentRoute")
const db = require("./model")
const cors = require("cors")
require("dotenv/config")

db.sequelize.sync().then(()=>{
    console.log("db connected");
}).catch(err =>{
    console.log(err.message);
})

const app = express()


app.use(cors())
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("home")
})

app.use("/api/user" ,userRoute)
app.use("/api/catagory",userCatagory)
app.use("/api/blog",userBlog)
app.use("/api/comment",userComment)

app.listen(process.env.PORT)