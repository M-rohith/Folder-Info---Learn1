const fs = require("node:fs/promises");

let fileCount =0;
let folderCount=0;

async function readFolder() {
    const contents = await fs.readdir(process.cwd(),{withFileTypes:true});

    for (const item of contents){
        if (item.isFile()){
            console.log(`${item.name} - File`);
            fileCount++;
        }else if(fs.isDirectory()){
            console.log(`${item.name} - Folder`);
            folderCount++;
        }
    }
    console.log(`File: ${fileCount}\nFolder: ${folderCount}`);
}

readFolder();