const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://QUICK:LINKDATAPASS@linksdata.jaczn.mongodb.net/?retryWrites=true&w=majority&appName=LinksData')

const AuthSchema = new mongoose.Schema({
    username: String,
    email: String,
})

module.exports = mongoose.model("auth", AuthSchema)