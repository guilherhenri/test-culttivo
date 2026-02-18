import express from 'express'
import { router } from './http/routes'

const app = express()

app.use(express.json())

app.use(router)

app.listen(3333, (err) => {
  if (err) {
    console.log('Error launching server: ', err)
    process.exit(1)
  }

  console.log('HTTP Server Running on: http://localhost:3333')
})