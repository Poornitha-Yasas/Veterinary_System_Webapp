import React, { useState } from "react";
import api from "../../api/client";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import { BlueCrossLogo } from "./BrandSvg";
import { isAuthenticated, setAuthSession } from "../../utils/auth";
import ThemeToggle from "./ThemeToggle";
import { toast } from "./UiFeedback";
import "../styles/login.css";
import "../styles/workspace.css";

export default function PortalLogin({
  department = "Admin Login",
  subtitle = "One sign-in unlocks all veterinary hospital departments",
  redirectTo = "/",
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const targetPath = location.state?.from || redirectTo || "/";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated()) {
    return <Navigate to={targetPath} replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg("");
    setLoading(true);

    api
      .post("/admin/admin/login", {
        userName: username,
        password,
      })
      .then((res) => {
        setAuthSession({
          role: "admin",
          username,
          token: res.data?.token || "authenticated",
        });
        toast.success(`Welcome back, ${username}`);
        navigate(targetPath, { replace: true });
      })
      .catch((error) => {
        const msg =
          error?.response?.data?.message ||
          "Invalid admin credentials. Please check your username and password.";
        setErrorMsg(msg);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <div className="vet-login-page">
      <div className="vet-ambient-bg" aria-hidden="true">
        <div className="vet-ambient-grid" />
        <div className="vet-orb vet-orb-1" />
        <div className="vet-orb vet-orb-2" />
        <div className="vet-orb vet-orb-3" />
      </div>
      <ThemeToggle className="vet-login-theme-float" />
      <div className="vet-login-card" style={{ position: "relative", zIndex: 1 }}>
        <div className="vet-login-banner">
          <div className="vet-login-logo-wrap">
            <BlueCrossLogo className="vet-login-logo" />
          </div>
          <span className="vet-login-pill">BlueCross Vet Hospital</span>
          <h1 className="vet-login-title">{department}</h1>
          <p className="vet-login-subtitle">{subtitle}</p>
        </div>

        <div className="vet-login-body">
          {errorMsg && <div className="vet-login-error">{errorMsg}</div>}

          <form onSubmit={handleSubmit}>
            <div className="vet-login-field">
              <label htmlFor="portal-username">Admin Username</label>
              <div className="vet-login-input-wrap">
                <span className="vet-login-input-icon">
                  <PersonOutlineRoundedIcon sx={{ fontSize: 20 }} />
                </span>
                <input
                  id="portal-username"
                  className="vet-login-input"
                  type="text"
                  name="userName"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="vet-login-field">
              <label htmlFor="portal-password">Password</label>
              <div className="vet-login-input-wrap">
                <span className="vet-login-input-icon">
                  <LockOutlinedIcon sx={{ fontSize: 20 }} />
                </span>
                <input
                  id="portal-password"
                  className="vet-login-input"
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="vet-login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In to Hospital System"}
            </button>
          </form>

          <div className="vet-login-footer">
            <span className="vet-login-back">
              <ShieldRoundedIcon sx={{ fontSize: 16 }} />
              <span>Single Sign-On · All 8 Departments</span>
            </span>
            <span className="vet-login-hint">admin / admin123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
