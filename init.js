const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => console.log("Connection Successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/telegram");
}

let allChats = [
  {
    from: "Shiva",
    to: "Vidu",
    msg: "Hello Hi kya kr rhe",
    created_at: new Date(),
  },
  {
    from: "Shivansh",
    to: "Vidushi",
    msg: "Padhai pe dhyan de",
    created_at: new Date(),
  },
  {
    from: "John",
    to: "Shivansh",
    msg: "Welcome to Club",
    created_at: new Date(),
  },
  {
    from: "Joe",
    to: "Shivansh",
    msg: "Hi whats up",
    created_at: new Date(),
  },
  {
    from: "Joe",
    to: "John",
    msg: "Hello how was ur day",
    created_at: new Date(),
  },
  {
    from: "JohnWick",
    to: "Raj",
    msg: "Hello status update on work",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);
