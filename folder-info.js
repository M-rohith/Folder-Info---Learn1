const path = require("node:path");
const fs = require("node:fs/promises")

let folderName = process.argv[2];
let folderpath = "";
let fileCount=0;
let folderCount=0;

if (folderName === undefined){
    folderpath = process.cwd();
}
else{
    folderpath = path.resolve(folderName);
}

folderName = path.basename(folderpath);

console.log("\n===============================================");
console.log("                   FOLDER INFO                   ");
console.log("===============================================\n");
console.log(`Folder Name : ${folderName}`);
console.log(`Folder Path : ${folderpath}`);

console.log("\n-------------------------------------------------");
console.log("     CONTENTS                   ");
console.log("-------------------------------------------------\n");

async function inspectFolder(fp){
    const contents = await fs.readdir(fp,{withFileTypes:true});

    for (const item of contents){
        if(item.isFile()){
            console.log(`${item.name}\t\tFile`);
            fileCount++;
        } else if (item.isDirectory()){
            console.log(`${item.name}\t\t\tFolder`);
            folderCount++;
        }
    }

    console.log("\n------------------------------------------------");
    console.log("     Summary                   ");
    console.log("------------------------------------------------\n");
    console.log(`Total Files : ${fileCount}`);
    console.log(`Total Folders : ${folderCount}`);
    console.log(`Total Items : ${fileCount+folderCount}\n`);
}
inspectFolder(folderpath);

