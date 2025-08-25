import React,{useState} from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css"
import "./backg.css";
import { Form, Button } from "react-bootstrap";
import { Link } from 'react-router-dom';
import { toast, ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from 'react-router-dom';


const Login=()=>{
    const [formData, setFormData] = useState({
        Email: '',
        Password: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
  
const handleSubmit = async (e) => {
    e.preventDefault();
  try {
      const response = await axios.post("http://localhost:5000/login", formData);
      console.log(response);
      localStorage.setItem('token', response.data.access_token);
      // Assuming your backend returns a success message
      toast.success(response.data.msg);
      // Wait for 5 seconds
      setTimeout(() => {navigate('/dashboard');}, 5000);
    } catch (error) {
      // Handle registration failure
      toast.error(error.response.data.msg);
      console.log(error)
    }
};
    return(
    <section className="backg">
    <div className="container mt-5">
    <div className="row justify-content-center">
        <div className="col-md-3">
        <br/><br/>
            <div className="card mt-5">
                <div className="card-body">
                    <h5 className="card-title text-center mb-3">Login</h5>
                    <Form onSubmit={handleSubmit}> 
                        <div className="form-group mt-3 mb-3"> 
                            <input type="email" name="Email" value={formData.Email} className="form-control" placeholder="Enter your email" onChange={handleChange}/>
                        </div>
                        <div className="form-group mt-3 mb-3">
                            <input type="password" name="Password" value={formData.Password} onChange={handleChange} class="form-control" placeholder="Enter your password"/>
                        </div>
                        <div className="d-grid mt-4 mb-3">
                        <Button type="submit" variant="primary">Login</Button>
                        </div>   
                    </Form>
                    <Link to="/register" style={{ color: '#333333', textDecoration: 'none', padding: '5px' }}>New user?</Link>
                </div>
            </div>
            <br/><br/><br/>
        </div>
    </div>
    </div>
    <ToastContainer/>
    </section>
    );
};
export default Login;