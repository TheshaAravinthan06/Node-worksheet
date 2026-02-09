function readFile(path){
    return new Promise((resolve, reject) => {
        readFile(path, (err, data) => {
            if(err){
                reject(err);
            } else {
                resolve(data);
            }
        });
    });                 
}

async function readFileAsync(){
    try{
        const data = await readFilePromise("data.txt");
  console.log(data.toString());
    }catch(err)
    {console.error(err)};
}

readFileAsync();data = await readFile("data.txt","");
    