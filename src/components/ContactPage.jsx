import React from "react";

import { Link } from "react-router-dom";

import { FaArrowCircleLeft } from "react-icons/fa";

const ContactPage = () => {
  return (
    <div className="">
      <nav className="navbar navbar-expand-lg col-md p-3 bg-warning container-fluid">
        <Link to="/" className="nav-link">
          <b className="text-dark">
            <span className="ms-1">
              <FaArrowCircleLeft size={32} />
            </span>
          </b>
        </Link>
      </nav>

      <div className="border mx-5 my-5 px-5 py-5">
        <div>
          <h1 className="my-2 text-danger">Contact Details</h1>

          <p className="my-2">Name : HOT FOODS (High On Trend Foods) </p>

          <p className="my-2">Address : SALEM (ATTAYAM PATTI)</p>

          <p className="my-2">PHONE NO : 1800-400-1819</p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
