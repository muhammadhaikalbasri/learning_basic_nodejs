const fs = require("fs");

const fileReadCallback = (error, data) => {
  if (error) {
    console.log(error);
    return;
  } else {
    console.log(data);
  }
};

const membaca = fs.readFile("notes.txt", "utf-8", fileReadCallback);

const membacasync = fs.readFileSync("notes.txt", "utf-8");
console.log(membaca);
console.log(membacasync);
