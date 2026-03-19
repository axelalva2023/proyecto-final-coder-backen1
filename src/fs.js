import fs from "fs/promises";

await fs.writeFile("archivo.txt", "holaaaaaaaa", {encoding: "utf-8"});

const guardandoTexto = await fs.readFile("archivo.txt", {encoding: "utf-8"});

console.log(guardandoTexto);

await fs.appendFile("archivo.txt", "jejejeje");

await fs.unlink("archivo.txt")

