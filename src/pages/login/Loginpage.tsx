import { useState, FormEvent } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../store/slice/authSlice";

const Loginpage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const validUser = { email: "admin@gmail.com", password: "Admin@123" };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email === validUser.email && password === validUser.password) {
      dispatch(login());
      navigate("/");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <section>
      <div className="container">
        <div className="login-form">
            <form
          onSubmit={handleSubmit}
        >
            <h1>LogIn</h1>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <button type="submit">Login</button>
          {error && <p>{error}</p>}
        </form>
        </div>
      </div>
    </section>
  );
};

export default Loginpage;
