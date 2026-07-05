// bring express into our server
const express = require('express')
const morgan = require('morgan')

// actually use express
const app = express()


// custom middleware
app.use(function(req, res, next){
    console.log('This is middleware')
    next()
})
app.use(function(req, res, next){
    console.log('this is a second middleware')
    next()
})
app.use(morgan('dev'))


// routes go here
// http://localhost:3000/hello?name=Nabila&age=32&color=pink
app.get('/hello', function(req, res){
    const name = req.query.name
    const age = req.query.age

    res.send(`Hello ${name}, I hear you are ${age} years old.`)
})

app.get('/home', function(req, res){
    res.send('<h1>Home Page</h1>')
})

// app.get('/:userId', function(req, res){
//     res.send(`Hello user number:${req.params.userId}`)
//     console.log(req.params.userId)
// })

app.get('/greet/:name', function(req, res){
    res.send(`Hello, ${req.params.name}`)
})

// test route at endpoint /test responds with text
app.get('/test/banana', function(req, res) {
    res.send('this is a test ✨')
    console.log(req.params)
})

app.listen(3000, function(){
    console.log('Listening on port 3000 💛')
})