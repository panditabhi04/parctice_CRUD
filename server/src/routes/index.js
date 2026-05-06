// import express from "express"
// const router=express.Router()
// import userRoute from "./user.route.js"

import userRouter  from "./user.route.js"
import express from "express"
// router.use("/user",userRoute)

// export default router

const router=express.Router()
console.log("index file of route");

router.use("/user",userRouter)

export default router

