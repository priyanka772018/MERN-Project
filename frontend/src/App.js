
import './App.css';
import { useEffect, useState } from "react";
import Header from "./component/layout/Header/Header.js"
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import WebFont from "webfontloader"
import React from "react";
import Footer from "./component/layout/Footer/Footer.js"
import Home from "./component/Home/Home.js"
import Loader from './component/layout/Loader/Loader.js'
import ProductDetails from './component/Product/ProductDetails.js'
import Products from './component/Product/Products.js'
import Search from './component/Product/Search.js'
import LoginSignUp from './component/User/LoginSignUp.js';
import store from "./store"
import { loadUser } from './actions/userAction.js';
import UserOptions from "./component/layout/Header/UserOptions.js";
import { useSelector } from 'react-redux';
import Profile from "./component/User/Profile.js"
import UpdateProfile from "./component/User/UpdateProfile.js"
import UpdatePassword from "./component/User/UpdatePassword.js"
import ForgotPassword from "./component/User/ForgotPassword.js"
import ResetPassword from "./component/User/ResetPassword.js"
import Cart from "./component/Cart/Cart.js"
import Shipping from "./component/Cart/Shipping.js";
import ConfirmOrder from "./component/Cart/ConfirmOrder.js";
import axios from "axios";
import Payment from "./component/Cart/Payment.js";
import OrderSuccess from "./component/Cart/OrderSuccess.js"
import MyOrders from "./component/Order/MyOrders.js"
import OrderDetails from "./component/Order/OrderDetails.js"
import Dashboard from "./component/admin/Dashboard.js"
import ProductList from "./component/admin/ProductList.js";
import NewProduct from './component/admin/NewProduct.js';
import UpdateProduct from './component/admin/UpdateProduct.js';
import OrderList from './component/admin/OrderList.js';
import ProcessOrder from './component/admin/ProcessOrder.js';
import UsersList from './component/admin/UsersList.js';
import UpdateUser from './component/admin/UpdateUser.js';
import ProductReviews from './component/admin/ProductReviews.js';
import Contact from "./component/layout/Contact/Contact";
import About from "./component/layout/About/About";



function App() {

  const{isAuthenticated,user} = useSelector((state) => state.user);

  const [stripeApiKey, setStripeApiKey] = useState("");

  async function getStripeApiKey() {
    const { data } = await axios.get("/api/v1/stripeapikey");

    setStripeApiKey(data.stripeApiKey);
  }

useEffect(() =>{

  WebFont.load({
    google:{
      families:["Roboto", "Droid Sans", "Chilanka"]
    },
  });

   store.dispatch(loadUser());

   getStripeApiKey();
}, [])




  return (
    <Router>
      <Header />

      {isAuthenticated && <UserOptions user={user} />}
      <Routes>
        <Route exact path="/" element={<Home/>} />
        <Route exact path="/product/:id" element={<ProductDetails/>} />
        <Route exact path="/products" element={<Products/>} />
        <Route path="/products/:keyword" element={<Products/>} />
        <Route exact path="/search" element={<Search/>} />
        <Route exact path="/contact" element={<Contact/>} />
        <Route exact path="/about" element={<About/>} />
        {isAuthenticated && <Route exact path="/account" element={<Profile/>} />}
        {isAuthenticated && <Route exact path="/me/update" element={<UpdateProfile/>} />}
        {isAuthenticated && <Route exact path="/password/update" element={<UpdatePassword/>} />}
       
        <Route exact path="/password/forgot" element={<ForgotPassword/>} />
        <Route exact path="/password/reset/:token" element={<ResetPassword/>} />
        <Route exact path="/login" element={<LoginSignUp/>} />
        <Route exact path="/cart" element={<Cart/>} />

        {isAuthenticated && <Route exact path="/shipping" element={<Shipping/>} />}

        {isAuthenticated && <Route exact path="/order/confirm" element={<ConfirmOrder/>} />}
       
        {isAuthenticated && <Route exact path="/process/payment" element={<Payment/>} />}

        {isAuthenticated && <Route exact path="/success" element={<OrderSuccess/>} />}

        {isAuthenticated && <Route exact path="/orders" element={<MyOrders/>} />}


        {isAuthenticated && <Route exact path="/order/:id" element={<OrderDetails/>} />}

        
        {isAuthenticated  && <Route exact path="/admin/dashboard" element={<Dashboard/>} />}

        {isAuthenticated  && <Route exact path="/admin/products" element={<ProductList/>} />}


        {isAuthenticated  && <Route exact path="/admin/product" element={<NewProduct/>} />}


        {isAuthenticated  && <Route exact path="/admin/product/:id" element={<UpdateProduct/>} />}


        {isAuthenticated  && <Route exact path="/admin/orders" element={<OrderList/>} />}


        {isAuthenticated  && <Route exact path="/admin/order/:id" element={<ProcessOrder/>} />}

        {isAuthenticated  && <Route exact path="/admin/users" element={<UsersList/>} />}


        {isAuthenticated  && <Route exact path="/admin/user/:id" element={<UpdateUser/>} />}


        {isAuthenticated  && <Route exact path="/admin/reviews" element={<ProductReviews/>} />}


        
         

      </Routes>

      <Footer />
    </Router>

  );
}


export default App;
