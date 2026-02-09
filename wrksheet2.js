import fs from "fs/promises";

fs.readFile("test.txt")
  .then(data => {
    console.log(data.toString());
  })
  .catch(err => {
    console.log(err);
  });