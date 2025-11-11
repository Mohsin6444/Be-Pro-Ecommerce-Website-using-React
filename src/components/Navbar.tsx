import React from "react";
import cart from "../assets/images/cart.png";
import search from "../assets/images/search.png";
import downarow from "../assets/images/down-arrow.png";
import bepro from "../assets/images/be-pro.png";
import { RootState } from "../store/store";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { logout } from "../store/slice/authSlice";
const Navbar = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const productlen = cartItems.length;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const logstate = useSelector((state: RootState) => state.auth.isLoggedIn)

  const handleCartClick = () => {
    if (productlen > 0) {
      navigate("/shop/cart");
    } else {
      toast.warning("Your cart is empty!");
    }
  };
  const handlelogin = () => {
    dispatch(logout());
    navigate("/login")
  }

  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid p-0">
          <Link className="navbar-brand" to={"/"}>
            <img src={bepro} alt="logo" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <div className="d-flex nav-info">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item d-flex">
                  <Link to={"/"} className="nav-link" aria-current="page">
                    HOME
                  </Link>
                </li>
                <li className="nav-item d-flex">
                  <Link to={"/shop"} className="nav-link">
                    SHOP
                  </Link>
                </li>
                <li className="nav-item">
                  {logstate ? <Link to="/login" className="nav-link" onClick={handlelogin}>
                    LOG OUT
                  </Link> : <Link to="/login" className="nav-link" >
                    LOG IN
                  </Link>}
                </li>
                <li className="nav-item">
                  <Link to="/signup" className="nav-link" >
                    SIGN UP
                  </Link>
                </li>
              </ul>
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 nav-icon">
                <li className="nav-item">
                  <div
                    className="nav-link cart-count"
                    onClick={handleCartClick}
                    role="button"
                  >
                    <img src={cart} alt="cart" className="img-fluid" />
                    {productlen > 0 && (
                      <div className="count">
                        <p>{productlen}</p>
                      </div>
                    )}
                  </div>
                </li>
                <li className="nav-item">
                  <a className="nav-link" aria-current="page" href="#">
                    <img src={search} alt="search" className="img-fluid" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
