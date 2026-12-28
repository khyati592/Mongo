//models are use to store different collection of documents in MongoDB

const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  from: { 
    type: String, 
    required: true
 },
  to: { 
    type: String, 
    required: true
 },
  msg: { 
    type: String, 
    maxlength: 100
 },
  timestamp: { 
    type: Date, 
 }
});

const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat;