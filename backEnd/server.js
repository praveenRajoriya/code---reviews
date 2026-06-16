require('dotenv').config();
const app = require('./src/app')



app.listen(3000 , ()=>{
    console.log("server is running0n http://localhost:3000")
})