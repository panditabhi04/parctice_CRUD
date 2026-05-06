// import { Button } from 'react-bootstrap';

// import Table from 'react-bootstrap/Table';
// import DelectUser from './delect-user-component';
// import EditUser from './edit-user-componenet';
// // import AddUser from '../controller/add-user';

// const UserView = ({ users, deleteUser , editUser  }) => {

//     return (
//         <>
//             {/* <AddUser /> */}

//             <Table striped bordered hover>
//                 <thead>
//                     <tr>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Number</th>
//                         <th>Action</th>

//                     </tr>
//                 </thead>
//                 <tbody>
//                     {
//                         users.map((item) => {
//                             return <tr>

//                                 <td>{item.name}</td>
//                                 <td>{item.email}</td>
//                                 <td>{item.number}</td>
//                                 <td>
//                                     <EditUser
//                                         user={item}
//                                         onEdit={editUser}
//                                     />&nbsp;
//                                     <DelectUser
//                                         userId={item._id}
//                                         onDelete={deleteUser}
//                                     />
//                                 </td>

//                             </tr>
//                         })
//                     }

//                 </tbody>
//             </Table>
//         </>
//     )
// }

// export default UserView


import Table from 'react-bootstrap/Table';

function UserView({ users }) {
    return (
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Eamil</th>
                    <th>Number</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map((item,index) => {
                        return <tr>
                            <td>{index+1}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.number}</td>
                        </tr>
                    }

                    )
                }

            </tbody>
        </Table>
    );
}

export default UserView;