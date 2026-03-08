const express=require('express');
const app=express();
const port=3500;

app.get('/',(req,res)=>{
    res.send('<h1>This is express demo</h1>');
})

app.get('/about',(req,res)=>{
    res.send('<h1>This is about page</h1>')
})
app.listen(port,()=>{
    console.log('Server is Listening at port Number : ${port}');
})