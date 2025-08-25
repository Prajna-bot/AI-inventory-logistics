import React from "react";
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, CardBody, CardTitle, CardText } from 'reactstrap';
import Navbar from "./Navbar";
import './backg.css';

const Dashboard=()=>{
    const navigate = useNavigate();
    return(
    <section className="backg">
    <Navbar/> 
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <Row className="w-100 justify-content-center">
        <Col className="mb-4">
          <Card onClick={() => navigate('/inventory')} style={{ cursor: 'pointer', height: '200px' }}>
            <CardBody className="text-center d-flex flex-column justify-content-center">
                <div className="d-flex justify-content-center align-items-center mb-2">
                    <img
                    src="https://cdn-icons-png.flaticon.com/512/5652/5652028.png"
                    alt="inventory"
                    style={{ width: '50px', height: '50px' }}
                    />
                </div>
              <CardTitle tag="h5">Inventory</CardTitle>
              <CardText>Go to Inventory</CardText>
            </CardBody>
          </Card>
        </Col>
        <Col className="mb-4">
          <Card onClick={() => navigate('/supply')} style={{ cursor: 'pointer', height: '200px' }}>
            <CardBody className="text-center d-flex flex-column justify-content-center">
                <div className="d-flex justify-content-center align-items-center mb-2">
                    <img
                    src="https://cdn-icons-png.flaticon.com/512/5351/5351662.png"
                    alt="Supply Chain"
                    style={{ width: '60px', height: '60px' }}
                    />
                </div>
              <CardTitle tag="h5">Supply Chain</CardTitle>
              <CardText>Check Supply Chain</CardText>
            </CardBody>
          </Card>
        </Col>
        <Col className="mb-4">
          <Card onClick={() => navigate('/Performance')} style={{ cursor: 'pointer', height: '200px' }}>
            <CardBody className="text-center d-flex flex-column justify-content-center">
                <div className="d-flex justify-content-center align-items-center mb-2" >
                    <img
                    src="https://cdn-icons-png.flaticon.com/512/1013/1013386.png"
                    alt="Supply Chain"
                    style={{ width: '50px', height: '50px' }}
                    />
                </div>
              <CardTitle tag="h5">Performance</CardTitle>
              <CardText>Check Performance Analytics</CardText>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
    </section>
    )
};
export default Dashboard;