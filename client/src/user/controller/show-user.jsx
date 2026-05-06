// import React, { useEffect, useState } from 'react'
// import axios from "axios";
// import UserView from '../component/show-user-component'

// function ShowUser() {
//     // const API_URL = "http://localhost:3000/api/user/show-all-user";
//     const API_URL = import.meta.env.VITE_API_URL;


//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);



//      const fetchAllUsers = async () => {
//         try {
//             setLoading(true);
//             const response = await axios.get(API_URL);
//             console.log(response.data.data)
//             setUsers(response.data.data);
//         } catch (error) {
//             console.error("Error:", error);
//             setError("Failed to fetch users");
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchAllUsers(setUsers, setLoading, setError);
//     }, []);
//     return (
//         <div>
//             <UserView users={users} loading={loading} error={error} />
//         </div>
//     )
// }

// export default ShowUser

import React, { useEffect, useState } from 'react'
import UserView from "../component/show-user-component"
import axios from 'axios'
import AddUserComponent from '../component/add-user-component'

function ShowUser() {
    const API_URL = "http://localhost:3000/api/user"

    // const [users, setUsers] = useState([])

    // const fetchAllUser = async () => {
    //     try {
    //         const getData = await axios.get(`${API_URL}/show-all-user`)
    //         console.log(getData);
    //         setUsers(getData?.data?.data || [])
    //     } catch (error) {
    //         console.log("Error in get method", error);
    //     }
    // }

    const [users, setUsers] = useState([])

    const fetchAllUser = async () => {
        try {
            const getUser = await axios.get(`${API_URL}/show-all-user`)
            console.log(getUser?.data?.data);
            setUsers(getUser?.data?.data)

        } catch (error) {
            console.log("Error in get user : ", error);
        }
    }
    useEffect(() => {
        fetchAllUser()
    }, [])
    // const addUser = async (userData) => {
    //     try {
    //         const response = await axios.post(`${API_URL}/add-user`, userData);
    //         await fetchAllUser();

    //         return response.data;
    //     } catch (error) {
    //         console.error("Error adding user:", error);
    //         throw error;
    //     }
    // }

    const addUser = async (userData) => {
        try {
            const sendData = await axios.post(`${API_URL}/add-user`, userData)
            await fetchAllUser()
            return sendData.data
        } catch (error) {
            console.log("Error in post method : ", error)
        }
    }



    const deleteUser = async (id) => {
        try {
            const response = await axios.delete(`${API_URL}/delect-user/${id}`);
            console.log("response : ", response);

            await fetchAllUser()
            return response.data;
        } catch (error) {
            console.error("Delete error:", error);
            throw error;
        }
    };

    const editUser = async (id, userData) => {
        try {
            const response = await axios.put(
                `${API_URL}/edit-user/${id}`,
                userData
            );
            await fetchAllUser()

            return response.data;
        } catch (error) {
            console.log("Error in edit user:", error);
            throw error;
        }
    };
    return (
        <div>
            <AddUserComponent addUser={addUser} />
            {/* <UserView users={users} deleteUser={deleteUser} editUser={editUser} /> */}
            <UserView users={users}/>
            </div>
    )
}

export default ShowUser