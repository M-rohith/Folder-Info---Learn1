const path = require("node:path");
const fs = require("node:fs/promises")

let folderName = process.argv[2];
let folderpath = "";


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
console.log(`${folderName}`);
async function inspectFolder(fp,prefix){
    
    try{
        let fileCount=0;
        let folderCount=0;
        let totalSize = 0;
        const stats = await fs.stat(fp);
        if (!stats.isDirectory()){
            console.log("Error: The provided path is a file.\nPlease provide a directory path.");
            return {fileCount:0,folderCount:0,totalSize:0};
        }
        
        const contents = await fs.readdir(fp,{withFileTypes:true});
        
        for (let i =0;i<contents.length;i++){
            const item = contents[i];
            let branch="";
            let nxtprefix=prefix;
            if (i === contents.length - 1) {
                branch = "└──";
                nxtprefix = prefix + "    ";
            } else {
                branch = "├──";
                nxtprefix = prefix + "│   ";
            }
            
            if(item.isFile()){
                console.log(`${prefix}${branch} ${item.name}`);
                const st = await fs.stat(path.join(fp,item.name));
                fileCount++;
                totalSize += st.size;
            } else if (item.isDirectory()){
                console.log(`${prefix}${branch} ${item.name}`);
                folderCount++;
                const result = await inspectFolder(path.join(fp,item.name),nxtprefix);
                fileCount += result.fileCount;
                folderCount += result.folderCount;
                totalSize += result.totalSize;
            }
        }
        return {fileCount:fileCount, folderCount:folderCount, totalSize:totalSize};
        
    } catch(error) {
        if (error.code === "ENOENT"){
            console.log("\nError: The specified folder does not exist.\nPlease check the folder path and try again.");
        }else{
            console.log(error.message);      
        }
        return {fileCount:0,folderCount:0,totalSize:0};
    }
    
}


async function main(){

    let prefix="";
    const result = await inspectFolder(folderpath,prefix);

    console.log("\n------------------------------------------------");
    console.log("     Summary                   ");
    console.log("------------------------------------------------\n");
    console.log(`Total Files : ${result.fileCount}`);
    console.log(`Total Folders : ${result.folderCount}`);
    console.log(`Total Items : ${result.fileCount+result.folderCount}\n`);
    const tSize = result.totalSize /(1024);
    console.log(`\nTotal Size : ${tSize.toFixed(2)} KB\n`);
}

main();