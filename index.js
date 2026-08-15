const mysql=require('mysql2');
const express=require('express');
let app= express();
let port=8080;
const path=require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password:'java@123',
  database: 'instagram',
  });


app.get("/",(req,res)=>{
    let q=`SELECT COUNT(*) FROM user`;
    
            connection.query(q,(err,result)=>{
            if(err) throw err;
            let count =result[0]["COUNT(*)"];
            res.send(`<h1>Count is:${count}</h1>`);
        });
});

app.get("/users",(req,res)=>{

    let q=`SELECT * FROM user`;
    connection.query(q,(err,result)=>{
        
            let data = result;
            console.log(data);
            res.render("index.ejs",{data});
        });
});


app.listen(port,(req,res)=>{
    console.log("port is listening");
});
