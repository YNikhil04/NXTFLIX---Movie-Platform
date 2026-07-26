import React, { useEffect, useState } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css";

import axios from "axios";

export default function Login() {
  const [userMail, setuserMail] = useState("");
  const [userPass, setUserPass] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const token = Cookies.get("jwt_token");

    if (token) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const validCrendials = (tok) => {
    Cookies.set("jwt_token", tok, {
      expires: 7,
      secure: true,
      sameSite: "strict",
    });

    navigate("/", { replace: true });
  };

  const onClickSignInBtn = async () => {
    try {
      if (!userMail || !userPass) {
        return setErrorMsg("Enter Details");
      }
      const payLoad = {
        email: userMail,
        password: userPass,
      };

      //   const options = {
      //     method: "POST",
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //     body: JSON.stringify(payLoad),
      //   };

      const res = await axios.post(
        "https://serverless-api-teal.vercel.app/api/auth/signin",
        payLoad,
      );

      //   console.log(res);

      if (res.status === 200) {
        console.log(res.data);
        validCrendials(res.data.jwt_token); // Adjust path based on API response key
        navigate("/", { replace: true });
      }
    } catch (error) {
      // 2. Error handling case (401, 400, 500, etc.)
      if (error.response) {
        // The server responded with a status code outside 2xx (e.g., 401)
        console.log(error.response.data);
        setErrorMsg(error.response.data.message || "Invalid Credentials");
      } else {
        // Network error or server not responding
        setErrorMsg("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="branding-section">
        <h1 className="brand-logo">NXTFLIX</h1>
        <p className="brand-description">
          Unlimited movies, shows and more. Watch anywhere. Cancel anytime.
        </p>
      </div>

      <div className="form-section">
        <div className="login-card">
          <h2 className="login-title">Sign In</h2>

          <div className="input-group">
            <label className="input-label" htmlFor="input-text">
              EMAIL
            </label>

            <input
              type="text"
              id="input-text"
              className="form-input"
              placeholder="ENter your email"
              onChange={(e) => setuserMail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="pass-text">
              PASSWORD
            </label>

            <input
              type="password"
              id="pass-text"
              className="form-input"
              placeholder="Enter your password"
              onChange={(e) => setUserPass(e.target.value)}
            />
          </div>

          <button className="sign-in-btn" onClick={onClickSignInBtn}>
            Sign In
          </button>

          <p className="error-msg">{errorMsg}</p>
        </div>
      </div>
    </div>

    // <div>
    //   <h1>Welcome to Login Page</h1>

    //   <h2>Sign-In</h2>

    //   <div>
    //     <input
    //       type="text"
    //       id="input-text"
    //       onChange={(e) => setuserMail(e.target.value)}
    //     />
    //     <label htmlFor="input-text">Email</label>

    //     <br />

    //     <input
    //       type="password"
    //       id="pass-text"
    //       onChange={(e) => setUserPass(e.target.value)}
    //     />
    //     <label htmlFor="pass-text">Password</label>

    //     <br />

    //     <button onClick={onClickSignInBtn}>Sign-in</button>
    //   </div>
    // </div>
  );
}
