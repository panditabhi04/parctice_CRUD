import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
// import { deleteUser } from '../controller/userController';

function DelectUser({ userId, onDeleteSuccess , onDelete}) {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleDelete = async () => {
    try {
      setLoading(true);
      console.log("userId : ",userId);
      
      await onDelete(userId);

    //   alert("User deleted successfully");
      handleClose();
      if (onDeleteSuccess) {
        onDeleteSuccess();
      }

    } catch (error) {
    //   alert("Failed to delete user");
    console.log("Error is delect method : ",error);
    
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button variant="danger" onClick={handleShow}>
        Delete
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Delete User</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to delete this user?
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>

          <Button 
            variant="danger" 
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete User"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DelectUser;