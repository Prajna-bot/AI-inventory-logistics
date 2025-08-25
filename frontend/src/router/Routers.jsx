import React from "react";
import {Routes,Route} from "react-router-dom";

import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from "../pages/Dashboard";
import Supply from "../pages/Supply";
import Inventory from "../pages/Inventory";
import Performance from "../pages/Performance";
import Inventory_optimisation from "../pages/Inventory-optimisation";

const Routers = () => { 
    return (
        <Routes>
            <Route element={<Login/>} path='/'/>
            <Route element={<Register/>} path='/register'/>
            <Route element={<Dashboard/>} path='/dashboard'/>
            <Route element={<Performance/>} path='/performance'/>
            <Route element={<Supply/>} path='/supply'/>
            <Route element={<Inventory/>} path='/inventory'/>
            <Route element={<Inventory_optimisation/>} path='/inventory-optimisation'/>
        </Routes>
    )
};
export default Routers;