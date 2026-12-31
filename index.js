const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const chat = require("./models/chat.js");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");


app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

main()
.then(() => { 
    console.log("Connected to MongoDB")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp"); // localhost port db
}

// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   age: Number
// });

// const User = mongoose.model('User', userSchema);
//   // Create a new user
//   const user1 = new User({
//     name: "John Doe",
//     email: "john@example.com",
//     age: 30
//   });
//    user1.save()
//   .then(() => console.log("User created"))
//   .catch(err => console.log(err));

// User.insertMany([
//   {
//     name: "Jane Doe",
//     email: "jane@example.com",
//     age: 25
//   },
//   {
//     name: "Alice Smith",
//     email: "alice@example.com",
//     age: 28
//   }
// ])
// .then(() => console.log("Users created"))
// .catch(err => console.log(err));

// User.find({})
//   .then(users => console.log(users))
//   .catch(err => console.log(err));

//index route
app.get("/chats", async (req, res) => {
  try {
    let chats = await Chat.find({});
    res.render("index", { chats });
  } catch (error) {
    return next(new ExpressError("Failed to retrieve chats", 500));
  }
});

//new-show route
app.get("/chats/:id",async(req,res) =>{
  let{id} = req.params;
  let chat = await Chat.findById(id);
  if(!chat)
    return next(new ExpressError("Chat not found", 404));
  res.render("edit.ejs", { chat });
});

//new &create route get /chat/new then post /chat
app.get("/chats/new", (req, res) => {
  res.render("new");
});

//create route post /chat
app.post("/chats", async (req, res) => {
  try{
    const { from, to, msg } = req.body;
    const newchat = new Chat({ from, to, msg,timestamp: new Date()});
    await newchat.save()
    res.redirect("/chats");
  }
   catch (error) {
    return next(new ExpressError("Failed to create chat", 400));
  }
});

//edit &update route GET /chats/:id/edit and then PUT /chats/:id
app.get("/chats/:id/edit",async(req,res) =>{
  try{
    let{id} = req.params;
    let chat = await Chat.findById(id);
    if(!chat)
      return next(new ExpressError("Chat not found", 404));
    res.render("edit.ejs", { chat });
  } catch (error) {
    return next(new ExpressError("Failed to retrieve chat", 500));
  }
});

function asyncWrap(fn){
  return function(req, res, next){
    fn(req, res, next).catch(err => next(err));
  }
}
app.put("/chats/:id", asyncWrap(async (req, res) => {
  try {
    let { id } = req.params;
    let { msg } = req.body;
    await Chat.findByIdAndUpdate(id, { msg }, { runValidators: true , new: true }); //new to print updated value
    res.redirect("/chats");
  } catch (error) {
    return next(new ExpressError("Failed to update chat", 400));
  }
}));

//delete route /chats/:id
app.delete("/chats/:id", asyncWrap(async(req, res) => {
  try {
    let { id } = req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
  } catch (error) {
    return next(new ExpressError("Failed to delete chat", 400));
  }
}));


app.get("/",(req,res) =>{
  res.send("Welcome to the Chat App");
});

//error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  const { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("error", { message });
});


app.listen(8080, () => {
  console.log("Server is running on port 8080");
});