import React from "react";

import { Link } from "react-router-dom";

import { BsCartCheckFill } from "react-icons/bs";

import "./NavBar.css";

const NavBar = ({ setOpen, auth, setAuth }) => {
  console.log(auth);

  return (
    <nav
      className="navbar navbar-expand-md fixed-top"
      style={{ backgroundColor: "#DC3D24" }}
    >
      <div className="container ">
        <Link to="/" className="navbar-brand ">
          <b className="ms-2"> HOT FOODS</b>

          <br />

          <span className="sub-brand">
            <b>High On Trend Foods</b>
          </span>
        </Link>

        <button
          className="navbar-toggler "
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#hotfoodnavbar"
          aria-controls="hotfoodnavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="hotfoodnavbar">
          <ul className="navbar-nav ms-auto mb-1 mb-lg-0 me-1">
            <li className="nav-item">
              <Link to="/" className="nav-link text-dark">
                <b>Home</b>
              </Link>
            </li>

            <li className="nav-item ms-2">
              <Link
                to="/"
                className="nav-link text-dark font-weight-bold"
                onClick={() => setOpen(true)}
              >
                <b>SignIn</b>
              </Link>
            </li>

            <li className="nav-item ms-2">
              <Link
                to="/contact"
                className="nav-link text-dark font-weight-bold"
              >
                <b>Contact</b>
              </Link>
            </li>

            <li className="nav-item ms-2">
              {auth === true && (
                <Link
                  className="nav-link text-success"
                  onClick={() => {
                    setAuth(false);

                    alert("Logout Successfully");
                  }}
                >
                  Logout
                </Link>
              )}
            </li>
          </ul>

          <div className="d-flex ms-2">
            <Link to="/cartpage">
              <span>
                <BsCartCheckFill size={32} color="yellow" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
