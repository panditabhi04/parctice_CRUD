import express from "express"
import { createUser, delectUser, editUser, GetAllUser } from "../controller/user.controller.js"
const router=express.Router()
console.log("user route file of route");

router.post("/add-user",createUser)
router.get("/show-all-user",GetAllUser)
router.put("/edit-user/:id",editUser)
// router.put("/edit-user/:id",updateUser)
router.delete("/delect-user/:id",delectUser)



export default router