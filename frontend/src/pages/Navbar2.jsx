import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import { Dropdown } from 'react-bootstrap';

const Navbar2 = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const decoded = jwtDecode(token);
            setUser(decoded);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setUser(null);
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light px-3 py-3 fixed-top" style={{backgroundColor:'white'}}>
            <a className="navbar-brand" href="#">NexChain</a>
            <div className="collapse d-flex justify-content-center w-100">
                <ul className="navbar-nav d-flex justify-content-between w-50" style={{fontSize:'20px'}}>
                    {/* Links for dashboard, Inventory, Supply, and Performance placed in the center */}
                    <li className="nav-item">
                        <a className="nav-link" href="/dashboard">Dashboard</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="/inventory">Inventory</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="/supply">Supply</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="/performance">Performance</a>
                    </li>
                </ul>
            </div>
            <div className="collapse navbar-collapse justify-content-end">
                <ul className="navbar-nav">
                    {/* Conditional rendering for user login/logout */}
                    {user ? (
                        <Dropdown align="end">
                            <Dropdown.Toggle variant="link" className="nav-link" style={{fontSize:'20px'}}>
                                Welcome, {user.sub.Name}
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.ItemText>Business Name: {user.sub.BusName}</Dropdown.ItemText>
                                <Dropdown.ItemText>Email: {user.sub.Email}</Dropdown.ItemText>
                                <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    ) : (
                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                Login
                            </a>
                        </li>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar2;
