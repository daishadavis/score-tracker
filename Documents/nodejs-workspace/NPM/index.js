import http from 'http';


const server = http.createServer(function(req, res){
    res.writeHead(202, "Good", {"Content-type": "text/html"});
    res.write("<h1>Hello from Node.js Server</h1>");
});

server.listen(8000, () => console.log("Server up!"));