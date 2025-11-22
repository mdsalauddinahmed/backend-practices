const fs= require("fs");

const readText = fs.readFileSync("./texts/text.txt", "utf-8")

const writtenText = fs.writeFileSync("./texts/newText.txt", readText + "this is written text");

console.log(writtenText);