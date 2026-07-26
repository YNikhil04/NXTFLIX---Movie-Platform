import React, { useEffect } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export default function Homepage() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = Cookies.get("jwt_token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  return (
    <div>
      <h1>HomePage</h1>
    </div>
  );
}
