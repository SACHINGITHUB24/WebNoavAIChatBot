const mongoose  = require('mongoose')


mongoose.connect('mongodb+srv://QUICK:LINKDATAPASS@linksdata.jaczn.mongodb.net/?retryWrites=true&w=majority&appName=LinksData')


const chatSchema = new mongoose.Schema({
    userchat: String,
    aichat: String,   
     
    
})



module.exports = mongoose.model("chat", chatSchema)  