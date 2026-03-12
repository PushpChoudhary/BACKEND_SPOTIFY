const db=require ('mongoose')
const dotenv=require('dotenv').config()
async function connectDB(){
    try {
        await db.connect(process.env.MONGO_URI)
        console.log("Connected to DB")
    } catch (error) {
        console.error("Error connecting to DB:", error)
    }  
}
module.exports=connectDB;