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
    msg: "I love you",
    created_at: new Date(),
  },
  {
    from: "Smitha",
    to: "Shivansh",
    msg: "Welcome to Smartsheet",
    created_at: new Date(),
  },
  {
    from: "Smitha",
    to: "Shivansh",
    msg: "Salary offered to you is 15lpa",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);
