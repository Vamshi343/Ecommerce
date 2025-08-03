import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import { useCart } from "../../Context/CartContext";
import { useTheme } from "../../Context/ThemeContext";
import { Button, Container, Nav, Navbar } from "react-bootstrap";

export default function StoreNavbar() {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <Navbar expand="lg" bg="dark" variant="dark" className="shadow-sm">
      <Container>
        {/* ✅ Brand */}
        <Navbar.Brand as={Link} to="/">
          🛍️ MyStore
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* ✅ Navigation Links */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/mycart">
              Cart 🛒 <span className="badge bg-success">{cartItems.length}</span>
            </Nav.Link>
          </Nav>

          {/* ✅ Right Side Controls */}
          <div className="d-flex align-items-center gap-3">
            {/* 🌙 Dark Mode Toggle */}
            <Button
              variant="outline-warning"
              size="sm"
              onClick={toggleTheme}
              title="Toggle Dark Mode"
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </Button>

            {/* 👤 Auth Buttons */}
            {user ? (
              <>
                <span className="text-white">Hi, {user.name}</span>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={logout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
                <Button
                  variant="outline-success"
                  size="sm"
                  onClick={() => navigate("/register")}
                >
                  Register
                </Button>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
