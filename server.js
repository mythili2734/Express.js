var express = require('express');
var app = express();

 app.get("/add",function(req,res){
    console.log(req.query);
    res.send(+req.query.a + +req.query.b);
 });

 app.get("/abc", function(req, res){
    console.log("Post request for abc route received");
    res.send("Aagura babu");
 });
    app.post("/abc", function(req, res){
    console.log("POST request for abc route received");
    res.send("Aagura babu");
    });

    app.put("/abc", function(req, res){
    console.log("PUT request for abc route received");
    res.send("Aagura babu");
    });

    app.delete("/abc", function(req, res){
    console.log("DELETE request for abc route received");
    res.send("Aagura babu");
    });

app.get("/add/:n1/:n2",(req,res)=>{
    res.send(+req.params.n1 + +req.params.n2);
});


 app.get("/sub",function(req,res){
    console.log(req.query);
    res.send(+req.query.a - +req.query.b);
 }); 

app.get("/sub/:n1/:n2",(req,res)=>{
    res.send(+req.params.n1 - +req.params.n2);
});


 app.get("/mul",function(req,res){
    console.log(req.query);
    res.send(+req.query.a * +req.query.b);
 });

app.get("/mul/:n1/:n2",(req,res)=>{
    res.send(+req.params.n1 * +req.params.n2);
});


 app.get("/div",function(req,res){
    console.log(req.query);
    res.send(+req.query.a / +req.query.b);
 });

app.get("/div/:n1/:n2",(req,res)=>{
    res.send(+req.params.n1 / +req.params.n2);
});

app.listen(3500,()=>{
    console.log("Server running on 3500");
})