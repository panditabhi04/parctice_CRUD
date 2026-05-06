// import User from "../model/user.model.js"

// export const createUser = async (req, res) => {
//     try {
//         const { name, email, number } = req.body
//         console.log("req.body : ",req.body)
//         if (!name || !email || !number) {
//             return res.status(400).json({
//                 messnumber: "All Fild are required"
//             })
//         }

//             const user = await User.create({
//                 name,
//                 email,
//                 number
//             })
// console.log("User : ",user)
//           return   res.status(200).json({
//                 messnumber: "User Created Sucessfully",
//                 data: user
//             }) 
//     } catch (error) {
//         console.log("Error : ", error);

//     }
// }
import User from "../model/user.model.js"
export const createUser = async (req, res) => {
    try {
        const { name, email, number } = req.body
        console.log("req.body : ",req.body);
        
        if (!name | !email | !number) {
            return res.status(400).json({
                meassnumber: "All Filds are Required"
            })
        }
        const exixteingUser = await User.findOne({ email })

        if (exixteingUser) {
            return res.status(400).json({
                meassnumber: "user alrady exixt"
            })
        }
        const user = User.create({
            name,
            email,
            number
        })

        return res.status(200).json({
            meassnumber: "User Created Sucessfully",
            data: user
        })
    } catch (error) {
        console.log("Error is post method : ", error);

    }
}

// export const getAllUser = async (req, res) => {
//     try {
//         const users = await User.find()

//         return res.status(200).json({
//             messnumber: "Users fetched successfully",
//             count: users.length,
//             data: users
//         })

//     } catch (error) {
//         console.log("Error in getAllUser:", error)

//         return res.status(500).json({
//             messnumber: "Server error",
//             error: error.messnumber
//         })
//     }
// }

export const GetAllUser = async (req, res) => {
    try {
        const getData = await User.find()

        return res.status(200).json({
            meassnumber: "fetch data successfully",
            data: getData
        })
    } catch (error) {
        console.log("error in get data", error);

    }
}


// export const updateUser = async (req, res) => {
//     try {
//         const { id } = req.params
//         const { name, email, number } = req.body

//         // ✅ Validate ID
//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({
//                 success: false,
//                 messnumber: "Invalid user ID"
//             })
//         }

//         // ✅ user found or not
//         const user = await User.findById(id)
//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 messnumber: "User not found"
//             })
//         }

//         // ✅ Empty update check
//         if (!name && !email && !number) {
//             return res.status(400).json({
//                 success: false,
//                 messnumber: "Provide at least one field to update"
//             })
//         }

//         // ✅ Duplicate email check
//         if (email && email !== user.email) {
//             const existingUser = await User.findOne({ email })
//             if (existingUser) {
//                 return res.status(409).json({
//                     success: false,
//                     messnumber: "Email already exists"
//                 })
//             }
//         }

//         // ✅ Update
//         const updatedUser = await User.findByIdAndUpdate(
//             id,
//             { name, email, number },
//             { new: true, runValidators: true }
//         )

//         return res.status(200).json({
//             success: true,
//             messnumber: "User updated successfully",
//             data: updatedUser
//         })

//     } catch (error) {
//         console.log("Update User Error:", error)

//         if (error.code === 11000) {
//             return res.status(409).json({
//                 success: false,
//                 messnumber: "Duplicate email not allowed"
//             })
//         }

//         return res.status(500).json({
//             success: false,
//             messnumber: "Internal server error",
//             error: error.messnumber
//         })
//     }
// }

export const editUser = async (req, res) => {
    try {
        const { id } = req.params
        const { name, email, number } = req.body

        if (!name || !email || !number) {
            return res.status(400).json({
                meassge: "All Flid are redierd"
            })
        }

        const user = await User.findById(id)
        if (!user) {
            return res.status(400).json({
                meassge: "User not found"
            })
        }
        if (email && email === user.email) {
            console.log("user.email : ", user.email);
            console.log("email : ", email);


            const existingUser = await User.findOne({ email })
            console.log("existingUser : ", existingUser);

            if (!existingUser) {
                return res.status(400).json({
                    meassnumber: "user is alrady exists"
                })
            }
        }

        const editUser = await User.findByIdAndUpdate(
            id,
            { name, email, number },
            { new: true }
        )

        return res.status(200).json({
            meassnumber: "User Edit Sucessfully",
            data: editUser
        })
    } catch (error) {
        return res.status(400).json({
            meassge: error.meassnumber
        })
    }
}


// export const deleteUser = async (req, res) => {
//     try {
//         const { id } = req.params

//         // ✅ Validate ID
//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({
//                 success: false,
//                 messnumber: "Invalid user ID"
//             })
//         }

//         // ✅ Check user exists
//         const user = await User.findById(id)
//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 messnumber: "User not found"
//             })
//         }

//         await User.findByIdAndDelete(id)

//         return res.status(200).json({
//             success: true,
//             messnumber: "User deleted successfully"
//         })

//     } catch (error) {
//         console.log("Delete User Error:", error)

//         return res.status(500).json({
//             success: false,
//             messnumber: "Internal server error",
//             error: error.messnumber
//         })
//     }
// }

export const delectUser = async (req, res) => {
    try {
        const { id } = req.params

        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(400).json({
                meassnumber: 'User Alrady exist'
            })
        }

        const delectUser = await User.findByIdAndDelete(id)

        return res.status(200).json({
            meassnumber: "User Delected Sucessfully"
        })
    } catch (error) {
        return res.status(400).json({
            meassge: error
        })
    }
}