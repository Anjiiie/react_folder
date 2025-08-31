import { useState } from 'react'
import Header from "./components/Header"
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Contact from "./components/Pages/Contact";
import Homepage from "./components/Pages/Homepage";
import Form from './components/Pages/Form'
import NotFound from "./components/Pages/NotFound";
import MyProducts from './components/Myproducts';
import SIngleProduct from './components/SingleProducts';
// import SignIn from './components/Pages/SignIn';
import './App.css'
import Signin from './components/Pages/Signin';
import Dashboard from './components/Pages/Dashboard';
import ProtectedRoutes from './components/ProtectedRoutes';
import AuthProvider from './Contexts/AuthContext';
import ProductProvider from './Contexts/ProductContext'
import ThemeProvider from './Contexts/ThemeContext';
import AddProductForm from './components/Pages/AddProductForm';


function App() {
 
  return (
    <>
    <BrowserRouter>
    <AuthProvider>
      <ProductProvider>
          <ThemeProvider>
     <Header/>
     <Toaster richColors position="bottom-left" closeButton visibleToasts={2}/>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/form" element={<Form/>}/>
      <Route path='/products' element={<MyProducts/>}/>
      <Route path='/products/:id' element={<SIngleProduct/>}/>
      <Route path="*" element={<NotFound/>}/>
      <Route path="/signin" element={<Signin />}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route element={<ProtectedRoutes/>}/>
      <Route path='/addproduct' element={<AddProductForm/>}/>
    </Routes>
   </ThemeProvider>
    </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
    </>
  )
}

export default App
