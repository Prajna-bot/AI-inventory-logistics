import React, { useState, useEffect } from 'react';
import { Button } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./backg.css";
import Navbar2 from './Navbar2';

const Inventory = () => {
    const [items, setItems] = useState([]);
    const [newItem, setNewItem] = useState({ name: '', quantity: '', price: '' });
    const [Num, setNum] = useState({});  // Track quantity input for each item

    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:5000/inventory', {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        .then(response => setItems(response.data))
        .catch(error => console.error('Error fetching items:', error));
    }, []);

    const handleAddItem = () => {
        axios.post('http://localhost:5000/inventory', newItem, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        .then(() => {
            // After updating the quantity, fetch the updated inventory list
            axios.get('http://localhost:5000/inventory', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            }).then((response) => setItems(response.data)) // Re-render with updated data
            .catch((error) => console.error('Error fetching updated items:', error));
        })
        .catch(error => console.error('Error adding item:', error));
    };

    const handleUpdateItem = (id, quantityChange) => {
        axios.put(`http://localhost:5000/inventory/${id}`, { quantity: quantityChange * Num[id] }, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }).then(() => {
            // After updating the quantity, fetch the updated inventory list
            axios.get('http://localhost:5000/inventory', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            }).then((response) => setItems(response.data)) // Re-render with updated data
            .catch((error) => console.error('Error fetching updated items:', error));
        })
        .catch(error => console.error('Error updating item:', error));
    };

    const handleRemoveItem = (id) => {
        axios.delete(`http://localhost:5000/inventory/${id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        .then(() => {
            // After removing the quantity, fetch the updated inventory list
            axios.get('http://localhost:5000/inventory', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            }).then((response) => setItems(response.data)) // Re-render with updated data
            .catch((error) => console.error('Error fetching updated items:', error));
        })
        .catch(error => console.error('Error removing item:', error));
    };

    const handleNumChange = (id, value) => {
        setNum(prevState => ({
            ...prevState,
            [id]: value
        }));
    };

    const getStockAlert = (quantity, minStockLevel, maxStockLevel) => {
        if (quantity === 0) {
            return <span className="badge bg-danger">Stockout</span>;
        } else if (quantity < minStockLevel) {
            return <span className="badge bg-warning">Low Stock</span>;
        } else if (quantity > maxStockLevel) {
            return <span className="badge bg-success">High Stock</span>;
        }
        return 'No Alert!';
    };

    return (
        <section className='backg'>
            <Navbar2 />
            <div className="container mt-5 p-3">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h2 className="text-center" style={{ color: 'white', margin: 0 }}>Inventory Management</h2>
                <Button variant="primary" onClick={()=> navigate('/inventory-optimisation')} >Inventory Optimisation</Button>
            </div>
                {/* Add New Item Form */}
                <div className="card p-3 mt-5">
                    <h5>Add New Item</h5>
                    <div className="row">
                        <div className="col-md-4">
                            <input
                                type="text"
                                className="form-control mb-2"
                                placeholder="Item Name"
                                value={newItem.name}
                                onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                            />
                        </div>
                        <div className="col-md-4">
                            <input
                                type="number"
                                className="form-control mb-2"
                                placeholder="Quantity"
                                value={newItem.quantity}
                                onChange={e => setNewItem({ ...newItem, quantity: e.target.value })}
                            />
                        </div>
                        <div className="col-md-4">
                            <input
                                type="number"
                                className="form-control mb-2"
                                placeholder="Price"
                                value={newItem.price}
                                onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                            />
                        </div>
                        <div className="col-md-12 text-center">
                            <button className="btn btn-primary" type="submit" onClick={handleAddItem}>Add Item</button>
                        </div>
                    </div>
                </div>

                {/* Inventory List */}
                <div className="card p-3 mt-3">
                    <h5>Inventory List</h5>
                    <div className='table-container'>
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Quantity</th>
                                    <th>Price</th>
                                    <th>Actions</th>
                                    <th>Stock Alert</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td>{item.quantity}</td>
                                        <td>${item.price}</td>
                                        <td className='d-flex justify-content-left align-items-center'>
                                          <button className="btn btn-success btn-sm m-2" onClick={() => handleUpdateItem(item.id, 1)}>Add</button>
                                          <input type="number" value={Num[item.id] || 1}  // Default to 1 if no value is set
                                                onChange={e => handleNumChange(item.id, Number(e.target.value))} className="form-control mb-2"
                                                min="1" style={{width:'70px', margin:'5px'}}/>
                                          <button className="btn btn-warning btn-sm m-2" onClick={() => handleUpdateItem(item.id, -1)}>Remove</button>
                                          <button className="btn btn-danger btn-sm m-2 ms-5" onClick={() => handleRemoveItem(item.id)}>Delete</button></td>
                                        <td>{getStockAlert(item.quantity, item.min_stock_level, item.max_stock_level)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Inventory;
