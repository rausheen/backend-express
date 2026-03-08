const express=require('express');
const app=express();
const port=3500;

app.get('/',(req,res)=>{
    res.send('<h1>This is Rausheen </h1>')
})


app.get('/about',(req,res)=>{
    res.send('<h1>This is Siddique </h1>')
})

app.get('*',(req,res)=>{
    res.status(404);
    res.send("error page");
})


app.listen(port,()=>{
    console.log('Server is listening at port number ${port}');
})
