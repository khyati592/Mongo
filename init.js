const mongoose = require('mongoose');
const Chat =require("./models/chat.js");

main()
.then(() => { 
    console.log("Connected to MongoDB")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp"); // localhost port db
}

Chat.insertMany([
  {
    from: "Neha",
    to: "Ram",
    msg: "Send me notes",
    timestamp: new Date()
  },
  {
    from: "Jane",
    to: "Alice",
    msg: "borrow the book",
    timestamp: new Date()
  },
  {
    from: "Alice",
    to: "Jane",
    msg: "Sure, I'll lend it to you.",
    timestamp: new Date()
  }
])
.then(() => console.log("Chats created"))
.catch(err => console.log(err));
