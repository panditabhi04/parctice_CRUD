// // import { useState } from 'react';
// // import Button from 'react-bootstrap/Button';
// // import Modal from 'react-bootstrap/Modal';
// // import Form from 'react-bootstrap/Form';


// // function AddUserComponent({ addUser }) {
// //     const [show, setShow] = useState(false);

// //     const [formData, setFormData] = useState({
// //         name: "",
// //         email: "",
// //         number: ""
// //     });

// //     const handleClose = () => setShow(false);
// //     const handleShow = () => setShow(true);

// //     // handle input change
// //     const handleChange = (e) => {
// //         setFormData({
// //             ...formData,
// //             [e.target.name]: e.target.value
// //         });
// //     };

// //     // handle submit
// //     const handleSubmit = async () => {
// //         try {
// //             await addUser(formData);
// //             // alert("User added successfully");
// //             setFormData({ name: "", email: "", number: "" });
// //             handleClose();
// //         } catch (error) {
// //             // alert("Failed to add user");
// //             console.log("Error in post method : ", error)
// //         }
// //     };

// //     return (
// //         <>
// //             <Button variant="primary" onClick={handleShow}>
// //                 + Add User
// //             </Button>

// //             <Modal show={show} onHide={handleClose} backdrop="static">
// //                 <Modal.Header closeButton>
// //                     <Modal.Title>Add User</Modal.Title>
// //                 </Modal.Header>

// //                 <Modal.Body>
// //                     <Form>
// //                         <Form.Group className="mb-3">
// //                             <Form.Label>Name</Form.Label>
// //                             <Form.Control
// //                                 type="text"
// //                                 name="name"
// //                                 value={formData.name}
// //                                 onChange={handleChange}
// //                                 placeholder="Enter name"
// //                             />
// //                         </Form.Group>

// //                         <Form.Group className="mb-3">
// //                             <Form.Label>Email</Form.Label>
// //                             <Form.Control
// //                                 type="email"
// //                                 name="email"
// //                                 value={formData.email}
// //                                 onChange={handleChange}
// //                                 placeholder="Enter email"
// //                             />
// //                         </Form.Group>

// //                         <Form.Group className="mb-3">
// //                             <Form.Label>Number</Form.Label>
// //                             <Form.Control
// //                                 type="number"
// //                                 name="number"
// //                                 value={formData.number}
// //                                 onChange={handleChange}
// //                                 placeholder="Enter number"
// //                             />
// //                         </Form.Group>
// //                     </Form>
// //                 </Modal.Body>

// //                 <Modal.Footer>
// //                     <Button variant="secondary" onClick={handleClose}>
// //                         Close
// //                     </Button>
// //                     <Button variant="primary" onClick={handleSubmit}>
// //                         Add User
// //                     </Button>
// //                 </Modal.Footer>
// //             </Modal>
// //         </>
// //     );
// // }

// // export default AddUserComponent;


// import { useState } from 'react';
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import Form from 'react-bootstrap/Form';

// function AddUserComponent({ addUser }) {
//     const [show, setShow] = useState(false);
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         number: ""
//     })

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         })
//     }

//     const handleClose = () => setShow(false);
//     const handleShow = () => setShow(true);
//     const handleSubmit = async () => {
//         try {
//             await addUser(formData)
//             setFormData({ name: "", email: "", number: "" })
//             handleClose()
//         } catch (error) {
//             console.log("Error in post methis : ", error)
//         }
//     }

//     return (
//         <>
//             <Button variant="primary" onClick={handleShow}>
//                 + Add User
//             </Button>

//             <Modal show={show} onHide={handleClose}>
//                 <Modal.Header closeButton>
//                     <Modal.Title>Modal heading</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body>
//                     <Form>
//                         <Form.Group className="mb-3" controlId="">
//                             <Form.Label>Name</Form.Label>
//                             <Form.Control
//                                 type="text"
//                                 name='name'
//                                 placeholder="Enter Name"
//                                 onChange={handleChange}
//                                 value={formData.name}

//                             />
//                         </Form.Group>
//                         <Form.Group className="mb-3" controlId="formGroupEmail">
//                             <Form.Label>Email address</Form.Label>
//                             <Form.Control
//                                 type="email"
//                                 name='email'
//                                 placeholder="Enter email"
//                                 value={formData.email}
//                                 onChange={handleChange}
//                             />
//                         </Form.Group>
//                         <Form.Group className="mb-3" controlId="">
//                             <Form.Label>Number</Form.Label>
//                             <Form.Control
//                                 type="number"
//                                 name='number'
//                                 placeholder="Enter Number"
//                                 onChange={handleChange}
//                                 value={formData.number}

//                             />
//                         </Form.Group>
//                     </Form>
//                 </Modal.Body>
//                 <Modal.Footer>
//                     <Button variant="secondary" onClick={handleClose}>
//                         Close
//                     </Button>
//                     <Button variant="primary" onClick={handleSubmit}>
//                         Save Changes
//                     </Button>
//                 </Modal.Footer>
//             </Modal>
//         </>
//     );
// }

// export default AddUserComponent;



import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function Example() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        + Add User
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Example;