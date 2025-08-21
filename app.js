const express = require('express')
const app = express()
const path = require('path')
const ejs = require('ejs')
const userchatdb = require('./views/models/chat')
const { GoogleGenAI } = require("@google/genai");
// const UserAuth = require('./views/models/AuthData');

require('dotenv').config()



app.set("view engine", "ejs")
app.use(express.urlencoded())
app.use(express.static(path.join(__dirname, "public")));

app.get('/', function(req,res){
  res.render('StartPage.ejs')
})


// app.get('/Auth', function(req,res){
//   res.render('Auth.ejs')
// })

// app.post('/Auth', async function(req,res){
//   let { username , email} = req.body;

//   try{
//     const usernamestore = new UserAuth({ username, email})
//     await usernamestore.save();

//     console.log("✅ User saved:", usernamestore);

//     // const findoneauth = await UserAuth.find()

//     res.redirect('/Chat')


//   }catch(error){
//     console.log("Eror Caught", error);
//     res.render('Auth.ejs')
    

//   }
// })


// app.post('/Auth', async function (req, res) {
//   let { username } = req.body;

//   try {
//     const usernamestore = new UserAuth({ username });
//     await usernamestore.save();

//     console.log("✅ User saved:", usernamestore);

//     const getname = await UserAuth.find();

//     // Redirect to chat or home after saving
//     res.redirect('/Chat');  
//   } catch (error) {
//     console.log("❌ Error saving user:", error);
//     res.render('Auth.ejs'); // show Auth page again
//   }
// });

// app.get('/Auth', async function(req,res){
//   let getname = await UserAuth.find();
//   res.render('index.ejs', { getname: getname })
  
// })


app.post('/Chat', async function (req, res) {
  let { userchat } = req.body;

  try {
    // const newchatsave = new userchatdb({ userchat });
    // await newchatsave.save();

    // const getchatdb = await userchatdb.find();

    const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

    // const contents = getchatdb.map(chat => ({
    //   role: "user",
    //   parts: [{ text: userchat }]
    // }));

    // const response = await ai.models.generateContent({
    //   model: "gemini-2.0-flash",
    //   contents,
    // });


     const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: userchat }]
        }
      ],
    });

    const getaichat = response.text;

    const aichat = new userchatdb({userchat, aichat: getaichat })
    await aichat.save();

    // const remindaichat = await userchatdb.find();

    // res.render('index.ejs', {getchatdb, aichat: getaichat });

    res.redirect('/Chat')

    console.log(aichat);
    

  } catch (error) {
    console.log("Caught an Error", error);
    res.redirect('/Chat');
  }
});



app.get('/Chat', async function (req, res) {
    let chat = await userchatdb.find();
    res.render('index.ejs', { getchatdb: chat});
});






app.listen(3000, () => {
    console.log("Server Hacking on Port Number 3000 Cooking Web Nova AI chatBot")
        ;

})


