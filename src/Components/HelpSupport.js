// HelpSupport.js
import React, { useState } from "react";
import { Card, Form, Button, Modal, ListGroup } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setSupportData } from "../redux/slices/authSlice";

const HelpSupport = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const supportData = useSelector((state) => state.auth.supportData);
  const { role } = user;

  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() === "") {
      toast.error("Please enter a message");
      return;
    }
    let payload = {
      username: user.fullName,
      message: message,
      user: user.id,
    };
    dispatch(setSupportData(payload));
    setMessage("");
    toast.success(
      `Your issue's solution will be shared with you via email very soon.`
    );
  };

  const handleShowModal = (message) => {
    setSelectedMessage(message);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedMessage("");
  };

  return (
    <Card className="p-3">
      <h3>Help & Support</h3>
      {role === "user" ? (
        <>
          <p>
            For any assistance, please check our FAQs or contact us directly.
          </p>
          <Form onSubmit={handleSubmit}>
            {/* <Form.Group controlId='formBasicEmail'>
          <Form.Label>Email address</Form.Label>
          <Form.Control type='email' placeholder='Enter email' />
        </Form.Group> */}
            <Form.Group controlId="formBasicMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </Form.Group>
            <Button variant="primary" type="submit" className="mt-2">
              Submit
            </Button>
          </Form>
        </>
      ) : (
        <>
          <div className="container mt-4">
            {/* ListGroup to display the messages */}
            <ListGroup>
              {supportData?.map((item) => (
                <ListGroup.Item
                  key={item.id}
                  action
                  onClick={() => handleShowModal(item.message)}
                >
                  User: {item.username}, Message:{" "}
                  {item.message.substring(0, 30)}
                  ...
                </ListGroup.Item>
              ))}
            </ListGroup>

            {/* Modal to display the selected message */}
            <Modal show={showModal} onHide={handleCloseModal} centered>
              <Modal.Header closeButton>
                <Modal.Title>Message Details</Modal.Title>
              </Modal.Header>
              <Modal.Body>{selectedMessage}</Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleCloseModal}>
                  Close
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        </>
      )}
    </Card>
  );
};

export default HelpSupport;
