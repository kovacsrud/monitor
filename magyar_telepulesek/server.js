const express=require('express');
const cors=require('cors');
const sqlite3=require('sqlite3').verbose();;

const db=new sqlite3.Database("./magyar_telepulesek.db");
const {megyek}=require("./dbrepo");

const app=express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));



app.get("/",(req,res)=>{
  res.send("Magyarország települései")
});

app.get("/telepulesek",(req,res)=>{
    db.all("select * from telepulesek",(err,rows)=>{
        if(err){
            return res.json(err);
        }
        return res.status(200).json(rows);
    })
})

app.get("/megyek",(req,res)=>{
    megyek(db).then(adat=>res.json(adat)).catch(err=>res.json({error:err}));
})


app.listen(8000,()=>{console.log("Fut a szerver")});


//npm install-scripts approve sqlite3

