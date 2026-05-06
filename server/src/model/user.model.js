// // import mongoose from "mongoose";

import mongoose from "mongoose";

// import mongoose from "mongoose";

// const userSchema=new mongoose.Schema({
//     name:{
//         type:String,
//         required:true
//     },
//     email:{
//         type:String,
//         required:true
//     },
//     number:{
//         type:Number,
//         required:true
//     }
// },
// {timestamps:true})

// export default mongoose.model("user",userSchema)

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    number: {
        type: Number,
        required: true
    },
},
    { timestamps: true }
)

export default mongoose.model("user", userSchema)