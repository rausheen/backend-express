const http=require('http');
const Server=http.createServer((req,res)=>{
    if (req.url=='/') {
        res.end("index home page");
    }
    else if (req.url=='/about') {
        res.end("index about page");
    }
    else if (req.url=='/contact') {
        res.end("index Contact page");
    }
});

Server.listen(3400,()=>{
    console.log("Server is Listening");
});