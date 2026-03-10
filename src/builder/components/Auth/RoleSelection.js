import React, { useState } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import "../../assets/styles/roleSelection.css";
import agentImg from "../../assets/img/agent.svg";
import builderImg from "../../assets/img/builder.svg";
import agencyImg from "../../assets/img/agency.svg";
import { useNavigate } from "react-router-dom";

export default function RoleSelection() {
  const [selected, setSelected] = useState("");
  const navigate =useNavigate();

  const roles = [
    { key: "agent", label: "AGENT", img: agentImg },
    { key: "builder", label: "BUILDER", img: builderImg },
    { key: "agency", label: "AGENCY", img: agencyImg },
  ];

  return (
    <Container className="role-container text-center">
      <div className="role-select mb-4">Please select your role to continue!</div>
      <Row className="justify-content-center mb-4 mt-4" >
        {roles.map((role) => (
          <Col xs={12} md={4} key={role.key} className="mb-3">
            <Card
              className={`role-card ${selected === role.key ? "active" : ""}`}
              onClick={() => setSelected(role.key)}
            >
              <Card.Img variant="top" src={role.img} className="role-img" />
              <Card.Body>
                <div className="role-labeltext">{role.label}</div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <button  disabled={!selected} 
      onClick={()=>{
        navigate('/BuilderLogin')
      }}
      className="role-continue-btn">
       <span className="role-continuetext"> Continue</span>
      </button>
    </Container>
  );
}
