import http from 'http';

//Create our server
const server = http.createServer(function(req, res){
    // console.log(req)
    // res.setHeader("Content-type", "text/html")

    // res.statusCode = 404;
    // res.statusMessage = "Bad"

    //Short hand for status code (code, message, & header)
    res.writeHead(202, "Good", {"Content-type": "text/html"});


    res.write("<h1>Hello from Node.js Server</h1>");
});

server.listen(8000, () => console.log("Server up!"));