const http = require('http');

const server = http.createServer((req,res) => {
    if(req.url === '/') {
        res.write('hello programmer! How are you?')
        res.end()
    }
    else if (req.url === '/about') {
        res.write('This is about us page')
        res.end()
    }
    else {
        res.write('Page not found')
        res.end()
    }
})

server.listen(3000)
console.log('listening on port 3000')