// // import express from "express"
// // import cors from "cors"
// // import ConnctedDb from "./database/index.js"
// // import dotenv from "dotenv"
// // dotenv.config()

// // const app=express()
// // app.use(cors())
// // app.use(express.json())
// // const PORT=process.env.PORT || 5000

// // console.log("PORT : ",PORT)
// // app.listen(PORT,()=>{
// //     ConnctedDb()
// //     console.log(`http://localhost:${PORT}`)
// // })


// import express from "express"
// import cors from 'cors'
// import connctedDb from "./database/index.js"
// import userRouter from "./routes/index.js"
// const app = express()
// app.use(express.json())
// app.use(cors())
// const PORT = process.env.PORT || 5000
// console.log("PORT : ",PORT);

// app.use("/api",userRouter)
// app.listen(PORT, () => {
//     connctedDb()
//     console.log(`http://localhost:${PORT}`)
// })


import express from "express"
import cors from "cors"
import connctedDb from "./database/index.js"
import userRoute from "./routes/index.js"
import dotenv from "dotenv"
dotenv.config()
const app=express()
app.use(express.json())
app.use(cors())
app.use("/api",userRoute)

const PORT=process.env.PORT || 5000
app.listen(PORT,()=>{
connctedDb()
console.log(`http://localhost:${PORT}`)
})