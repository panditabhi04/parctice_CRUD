// import mongoose from "mongoose"
// import dotenv from "dotenv"
// dotenv.config()

import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()
// const connctedDb = async () => {
//     try {
//         await mongoose.connect(process.env.MONGODB_URL)
//         console.log("Database Conncted Sucessfully")
//     } catch (error) {
//         console.log("error in data base >>>>>>>> : ", error)
//     }
// }

// export default connctedDb
console.log("process.env.MONGODB_URL : ",process.env.MONGODB_URL);

const connctedDb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/parcitcebl")
        console.log("Database Conncted Sucessfully")
    } catch (error) {
        console.log("Error in data base >>>> ", error)
    }
}

export default connctedDb