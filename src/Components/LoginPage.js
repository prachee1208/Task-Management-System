import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import dummyData from "../dummyData.json";
import logo from "../assets/images/logo.png";
import { useDispatch } from "react-redux";
import { setLogInUser } from "../redux/slices/authSlice";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faLock,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
const LoginPage = ({ onLogin }) => {
  const dispatch = useDispatch();
  const initialValues = { username: "", password: "" };

  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = (values, { setSubmitting }) => {
    const user = dummyData.users.find(
      (u) => u.username === values.username && u.password === values.password
    );
    if (user) {
      toast.success("Login Successful!");
      dispatch(setLogInUser(user));
      onLogin();
    } else {
      toast.error("Invalid username or password");
    }
    setSubmitting(false);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-content">
        <div className="auth-bg">
          <span className="r" />
          <span className="r s" />
          <span className="r s" />
          <span className="r" />
        </div>
        <Card className="borderless">
          <Row className="align-items-center">
            <Col>
              <Card.Body className="text-center">
                <div className="mb-3">
                  <img
                    src={logo}
                    alt="logo"
                    style={{ height: "auto", width: "200px" }}
                  />
                </div>
                <h3 className="mb-4 login-text">Login</h3>

                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmit}
                >
                  {({ isSubmitting }) => (
                    <Form>
                      <div className="mb-3">
                       <div className="relative-field">
                       <FontAwesomeIcon
                          icon={faUser}
                          className="login-icon"
                        />
                        <Field
                          name="username"
                          className="form-control field-sp"
                          placeholder="Username"
                          autoComplete="newpassword"
                        />
                        <ErrorMessage
                          name="username"
                          component="div"
                          className="text-danger text-start small"
                        />
                       </div>
                      </div>
                      <div className="mb-3">
                      <div className="relative-field">
                      <FontAwesomeIcon
                          icon={faLock}
                          className="login-icon"
                        />
                        <Field
                          name="password"
                          type="password"
                         className="form-control field-sp"
                          placeholder="Password"
                          autoComplete="newpassword"
                        />
                        <ErrorMessage
                          name="password"
                          component="div"
                          className="text-danger text-start small"
                        />
                        </div>
                      </div>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-100 bg-info"
                      >
                        {isSubmitting ? "Logging in..." : "Login"}
                      </Button>
                    </Form>
                  )}
                </Formik>
              </Card.Body>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
