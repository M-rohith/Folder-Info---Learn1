const folderName= process.argv[2];

if (folderName === undefined){
    console.log(process.cwd());
}
else{
    console.log(folderName);
}