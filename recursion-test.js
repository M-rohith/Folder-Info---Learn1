let n = Number(process.argv[2]);

function recur(n){
    if (n<=1){
        console.log(1);
    }else{
        console.log(n);
        recur(n-1);
    }
}
recur(n);