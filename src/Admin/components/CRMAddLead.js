import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

function CRMAddLead({ show, onClose }) {
  return (
    <Modal show={show} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add Lead</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>First Name</Form.Label>
            <Form.Control type="text" placeholder="Michael" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Last Name</Form.Label>
            <Form.Control type="text" placeholder="Thompson" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email ID</Form.Label>
            <Form.Control type="email" placeholder="michael@example.com" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Phone No</Form.Label>
            <Form.Control type="text" placeholder="+91 9876543210" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Source</Form.Label>
            <Form.Select>
              <option>Select Source</option>
              <option>Magic Bricks</option>
              <option>99 Acres</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select>
              <option>Select Status</option>
              <option>Contacted</option>
              <option>Dead</option>
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary">ADD</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default CRMAddLead;
