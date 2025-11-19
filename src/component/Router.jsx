import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Home from '../page/home.jsx';
import Menu from '../Data/Menu.js';
import Cart from "../component/Cart.jsx";
import MenuList from "../component/MenuList.jsx";
import HeroSection from "../component/HeroSection.jsx";
import ExApi from './fakestore.jsx';


export default function Router() {
  return (
    <div>
      <Navbar /> 
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}