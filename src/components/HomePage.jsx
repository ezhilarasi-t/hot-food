import React, { Fragment, useRef, useState } from "react";

import NavBar from "./NavBar";

import Box from "@mui/material/Box";

import Modal from "@mui/material/Modal";

import "./HomePage.css";

import ProductData from "./ProductData";

import TextField from "@mui/material/TextField";

import Button from "@mui/material/Button";

import { Link } from "react-router-dom";

import axios from "axios";

const HomePage = () => {
  const [open, setOpen] = useState(false);

  const [open2, setOpen2] = useState(false);

  const [details, setDetails] = useState({
    userName: " ",

    Email: " ",

    Password: " ",
  });

  const [email, setEmail] = useState(null);

  const [password, setPassword] = useState(null);

  const [demo, setDemo] = useState([]);

  const [auth, setAuth] = useState(false);

  const formRef = useRef();

  const signUpSubmitHandler = async (e) => {
    e.preventDefault();

    console.log(details);

    try {
      const res = await axios.post("http://localhost:8080/add", details);

      console.log("api data", res.data);
    } catch {
      console.log("api get failed");
    }

    setOpen2(false);
  };

  const signUpHandler = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const SignInSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios
        .get("http://localhost:8080/get")
        .then((response) => setDemo(response.data));

      console.log(demo);

      demo.map(
        (item) =>
          item.Email === email && item.Password === password && setAuth(true)
      );
    } catch {
      console.log("get api failed");
    }

    formRef.current.reset();

    setOpen(false);
  };

  return (
    <>
      <Fragment>
        <div>
          <NavBar setOpen={setOpen} auth={auth} setAuth={setAuth} />
        </div>

        <div className="w-100 ">
          <img
            src="https://img.freepik.com/free-vector/restaurant-mural-wallpaper_23-2148706052.jpg"
            alt="background"
            className="img-fluid h-10"
            width="100%"
          />
        </div>

        <div>
          <ProductData />
        </div>
      </Fragment>

      <div>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          aria-labelledby="parent-modal-title"
          aria-describedby="parent-modal-description"
        >
          <Box
            style={{
              position: "absolute",

              top: "50%",

              left: "50%",

              transform: "translate(-50%, -50%)",

              border: "1px solid white",

              backgroundColor: "white",

              boxShadow: 26,

              width: 400,

              borderRadius: "1rem",
            }}
          >
            <h3 className="text-center pt-3">SignIn</h3>

            <form onSubmit={SignInSubmitHandler} ref={formRef}>
              <div className="text-center text-white">
                <TextField
                  required
                  variant="standard"
                  label="Email"
                  type="email"
                  color="success"
                  name="Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="text-center pt-3 ">
                <TextField
                  required
                  label="Password"
                  type="password"
                  variant="standard"
                  color="success"
                  name="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="text-center pt-4 ">
                <Button type="submit" variant="contained" color="secondary">
                  SignIn
                </Button>

                <h6 className="pt-2 pb-2 text-center">
                  Don't have account ? Click here{" "}
                  <Link
                    className="text-success"
                    onClick={() => {
                      setOpen(false);

                      setOpen2(true);
                    }}
                  >
                    SignUp
                  </Link>
                </h6>
              </div>
            </form>
          </Box>
        </Modal>
      </div>

      <div>
        <Modal
          open={open2}
          onClose={() => setOpen(false)}
          aria-labelledby="parent-modal-title"
          aria-describedby="parent-modal-description"
        >
          <Box
            style={{
              position: "absolute",

              top: "50%",

              left: "50%",

              transform: "translate(-50%, -50%)",

              border: "1px solid white",

              backgroundColor: "white",

              boxShadow: 26,

              width: 400,

              borderRadius: "1rem",
            }}
          >
            <h3 className="text-center pt-3">SignUp</h3>

            <form onSubmit={signUpSubmitHandler}>
              <div className="text-center text-white">
                <TextField
                  required
                  id="standard-basic"
                  variant="standard"
                  label="Username"
                  type="text"
                  color="success"
                  name="userName"
                  onChange={signUpHandler}
                />
              </div>

              <div className="text-center text-white pt-3">
                <TextField
                  required
                  id="standard-basic"
                  variant="standard"
                  label="Email"
                  type="email"
                  color="success"
                  name="Email"
                  onChange={signUpHandler}
                />
              </div>

              <div className="text-center pt-3 ">
                <TextField
                  required
                  id="standard-basic"
                  label="Password"
                  type="password"
                  variant="standard"
                  color="success"
                  name="Password"
                  onChange={signUpHandler}
                />
              </div>

              <div className="text-center pt-4 ">
                <Button type="submit" variant="contained" color="secondary">
                  SignUp
                </Button>

                <h6 className="pt-2 pb-2 text-center">
                  Don't have account ? Click here{" "}
                  <Link
                    className="text-success"
                    onClick={() => {
                      setOpen2(false);

                      setOpen(true);
                    }}
                  >
                    SignIn
                  </Link>
                </h6>
              </div>
            </form>
          </Box>
        </Modal>
      </div>
    </>
  );
};

export default HomePage;
