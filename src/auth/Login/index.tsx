import { useState } from "react";
import "./Login.scss";

const Login = () => {
  const initalState = { name: "", password: "" };
  const [loginDetails, setLoginDetails] = useState(initalState);
  const [isOpen, setIsOpen] = useState(false); // popup ke liye state

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLoginDetails({
      ...loginDetails,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = () => {
    if (loginDetails.name && loginDetails.password) {
      console.log("Login Details:", loginDetails);
      setIsOpen(false); // login ke baad popup band kar do
    }
  };

  return (
    <div className="page_container">
      {/* Info Section */}
      <div className="info_section">
        <h1>Welcome to My Site</h1>
        <p>You need to login to access this site.</p>
        <button onClick={() => setIsOpen(true)} className="login_btn">
          Login
        </button>
      </div>

      {/* Login Popup */}
      {isOpen && (
        <div className="modal_overlay">
          <div className="modal_content">
            <h2>Login</h2>
            <div className="login_form">
              <input
                id="name"
                type="text"
                name="name"
                className="input_box"
                placeholder="User Id"
                value={loginDetails.name}
                onChange={handleChange}
              />
              <input
                id="password"
                type="password"
                name="password"
                className="input_box"
                placeholder="Password"
                value={loginDetails.password}
                onChange={handleChange}
              />
              <button onClick={handleSubmit} className="submit_btn">
                Login
              </button>
            </div>
            <button onClick={() => setIsOpen(false)} className="close_btn">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Login;
