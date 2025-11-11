  import "./assets/styles/main.scss";
  import "./App.css";
  import Navbar from "./components/Navbar";
  import Home from "./pages/home/Home";
  import Viewlist from "./pages/viewlist/Viewlist";
  import Showlist from "./pages/shop/Showlist";
  import Cartlist from "./pages/cartpage/Cartlist";
  import Footer from "./components/Footer";
  import Paymentprocess from "./pages/payment/Paymentprocess";
  import { ToastContainer, Bounce } from "react-toastify";
  import { BrowserRouter, Route, Routes } from "react-router-dom";
  import Loginpage from "./pages/login/Loginpage";
  import Protectedroute from "./util/Protectedroute";
  import { useSelector } from "react-redux";
  import { RootState } from "./store/store";
import Signup from "./pages/signup/signup";

  function App() {
    const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);

    return (
      <div className="App">
        <BrowserRouter>
          <ToastContainer
            position="bottom-right"
            autoClose={3000}
            hideProgressBar={true}
            theme="dark"
            transition={Bounce}
          />

          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Loginpage />} />
            <Route path="/signup" element={<Signup />} />
            
            <Route element={<Protectedroute isLoggedIn={isLoggedIn} />}>
              <Route path="/shop" element={<Showlist />} />
              <Route path="/shop/:id" element={<Viewlist />} />
              <Route path="/shop/cart" element={<Cartlist />} />
              <Route path="/shop/cart/payment" element={<Paymentprocess />} />
            </Route>
          </Routes>

          <Footer />
        </BrowserRouter>
      </div>
    );
  }

  export default App;
