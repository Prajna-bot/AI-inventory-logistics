import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Form, Button } from "react-bootstrap";
import { Container, Row, Col } from "reactstrap";
import "./backg.css";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        Name: '',
        BusName: '',
        Email: '',
        Phno: '',
        Btype: '',
        Password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission
        try {
            const response = await axios.post("http://localhost:5000/register", formData);
            console.log(response);
            // Assuming your backend returns a success message
            toast.success(response.data.msg);
            setTimeout(() => {navigate('/');}, 5000); // Navigate after successful registration
        } catch (error) {
            // Handle registration failure
            toast.error(error.response?.data?.msg || "Registration failed. Please try again.");
            console.error(error);
        }
    };

    return (
        <section className="backg">
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6 mt-4 mb-4">
                        <div className="card mt-5 mb-5">
                            <div className="card-body">
                                <h5 className="card-title text-center mt-2">Register</h5>
                                <Form id="Register" onSubmit={handleSubmit}>
                                    <Container>
                                        <Row>
                                            <Col lg='6'>
                                                <div className="form-group mt-3">
                                                    <input type="text" name="Name" value={formData.Name} className="form-control" placeholder="Enter Name" onChange={handleChange} required />
                                                </div>
                                                <div className="form-group mt-3">
                                                    <input type="text" name="BusName" value={formData.BusName} className="form-control" placeholder="Business Name" onChange={handleChange} required />
                                                </div>
                                                <div className="form-group mt-3">
                                                    <input type="email" name="Email" value={formData.Email} className="form-control" placeholder="Enter Email" onChange={handleChange} required />
                                                </div>
                                            </Col>
                                            <Col lg='6'>
                                                <div className="form-group mt-3">
                                                    <input type="tel" name="Phno" pattern="[0-9]{10}" value={formData.Phno} className="form-control" placeholder="Enter Phone number" onChange={handleChange} required />
                                                </div>
                                                <div className="form-group mt-3">
                                                    <select id="business_type" className="form-control" name="Btype" style={{ color: "#5f6a6a" }} value={formData.Btype} onChange={handleChange} required>
                                                        <option value="">Select Business Type</option>
                                                        <option value="retail">Retail</option>
                                                        <option value="service">Service</option>
                                                        <option value="ecommerce">E-commerce</option>
                                                        <option value="manufacturing">Manufacturing</option>
                                                    </select>
                                                </div>
                                                <div className="form-group mt-3">
                                                    <input type="password" name="Password" value={formData.Password} className="form-control" placeholder="Password" onChange={handleChange} required />
                                                </div>
                                            </Col>
                                            <div className="d-grid mt-4 mb-3">
                                                <Button type="submit" variant="primary">Register</Button>
                                            </div>
                                        </Row>
                                    </Container>
                                </Form>
                            </div>
                        </div>
                        <br />
                    </div>
                </div>
            </div>
            <ToastContainer/>
        </section>
    );
};

export default Register;
