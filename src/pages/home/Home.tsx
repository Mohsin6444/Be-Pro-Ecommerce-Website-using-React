import React from "react";
import Banner from "./components/Banner";
import Navbar from "../../components/Navbar";
import Feature from "./components/Feature";
import Productlist from "./components/Productlist"
import Event from "./components/Event";
import Design from "./components/Design";
import Offer from "./components/Offer";
import Company from "../../components/Company";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store"; 

const Home = () => {
    const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  return (
    <div className="homepage">
      <Banner />
      <Feature />
      {isLoggedIn ? (
        <Productlist />
      ) : (
        <p className="product-login">
          Product List
        </p>
      )}
      
      <Event />
      <Design />
      <Offer />
      <Company />
    </div>
  );
};

export default Home;
