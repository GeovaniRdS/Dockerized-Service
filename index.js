const express = require('express')
const app = express()
const port = 3000

require('dotenv').config()

const logMiddleware = (req, res, next) =>{
  const authHeader = req.headers.authorization 

  if (!authHeader){
    return res.status(401).set('WWW-Authenticate', 'Basic').send('Não autorizado')
  }

  const decoded = Buffer.from(authHeader.split(' ')[1], 'base64').toString('utf-8')
  const [user, pass] = decoded.split(`:`)

  if (user === process.env.APP_USERNAME && pass === process.env.PASSWORD) {
    next()
  } else {
    res.status(401).set('WWW-Authenticate', 'Basic').send('Não autorizado')
  }

}

app.get('/', (req, res) => {
  res.send('Olá Mundo!')
})

app.get('/secret', logMiddleware, (req, res) => {
  res.send(process.env.SECRET_MESSAGE)
})

app.listen(port, () => {
  console.log(`Exemplo de app rodando em http://localhost:${port}`)
})
