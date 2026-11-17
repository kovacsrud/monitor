const megyek=(db)=>{
    return new Promise((resolve,reject)=>{
        db.all("select * from megyek",(err,rows)=>{
            if(err){
                reject(err);
            }
            if(rows.length>0){
                resolve(rows);
            } else {
                resolve({message:"Nincs ilyen adat!"})
            }
        })
    })
}

module.exports={
    megyek
}