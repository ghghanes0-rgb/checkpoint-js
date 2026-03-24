const fs = require("fs");

// 1. Créer fichier welcome.txt
fs.writeFile("welcome.txt", "Hello Node", (err) => {
    if (err) throw err;
    console.log("File created!");

    // 2. Lire le fichier
    fs.readFile("welcome.txt", "utf8", (err, data) => {
        if (err) throw err;
        console.log("Content:", data);
    });
});