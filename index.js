console.log("Server is running.............")
const fs = require('fs');
const http = require('http');


const port = 8000

http.createServer((req,res)=>{
    console.log(req.url)
    console.log("Server is running on port")
    if(req.url == '/'){
        res.write("test");
    }
    else if(req.url == '/about'){
        res.write('about')
    }
    else if(req.url == '/user'){
        const user = {name:"Raj",email:"raj@gmail.com"}
        res.write(JSON.stringify(user))
    }
    else{
        res.write("Not Found")
    }
    res.end();

}).listen(port)


// const data = "Hello world";


// // fs.writeFile("output.txt", data, function(err) {
// //     if(err) {
// //         return console.log(err);
// //     }
// //     console.log("The file was saved!");
// // }); 

// // Or
// fs.writeFileSync('output.txt', 'data');

// // fs.readFile("output.txt",'utf8',(err,data)=>{
// //     if(err) return 
// //     console.log(data)
// // })
// const filedata = fs.readFileSync("output.txt","utf8")
// console.log("filedata=",filedata)



const data = "Hello World ! "
fs.writeFileSync("output1.txt",data,function(err){
    if(err){
        console.log(err)
    }
    console.log("file was saved")
})

fs.readFileSync("output1.txt","utf-8")