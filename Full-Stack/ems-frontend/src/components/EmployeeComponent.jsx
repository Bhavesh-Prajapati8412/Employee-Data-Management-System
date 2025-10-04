// ... keep all your imports as is
import React, { useEffect, useState } from "react";
import {
  createEmloyee,
  getEmployee,
  updateEmployee,
} from "../service/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");

  const { id } = useParams();
  const navigator = useNavigate();

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    position: "",
  });

  useEffect(() => {
    if (id) {
      getEmployee(id)
        .then((response) => {
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.email);
          setPosition(response.data.position);
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [id]);

  function handleFirstName(e) {
    setFirstName(e.target.value);
  }

  function handleLastName(e) {
    setLastName(e.target.value);
  }

  // Updated email handler with real-time format validation
  function handleEmail(e) {
    const value = e.target.value;
    setEmail(value);

    const errorCopy = { ...errors };

    if (!value) {
      errorCopy.email = "Email ID is Required";
    } else if (!value.includes("@")) {
      errorCopy.email = "Invalid email address";
    } else {
      errorCopy.email = "";
    }

    setErrors(errorCopy);
  }

  function handlePosition(e) {
    setPosition(e.target.value);
  }

  function saveOrUpdateEmployee(e) {
    e.preventDefault();

    if (validateForm()) {
      const employee = { firstName, lastName, email, position };
      console.log(employee);

      if (id) {
        updateEmployee(id, employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => {
            console.error(error);
          });
      } else {
        createEmloyee(employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => {
            console.error(error);
          });
      }
    }
  }

  function validateForm() {
    let valid = true;
    const errorCopy = { ...errors };

    if (!firstName.trim()) {
      errorCopy.firstName = "First Name is Required";
      valid = false;
    } else {
      errorCopy.firstName = "";
    }

    if (!lastName.trim()) {
      errorCopy.lastName = "Last Name is Required";
      valid = false;
    } else {
      errorCopy.lastName = "";
    }

    if (!email.trim()) {
      errorCopy.email = "Email ID is Required";
      valid = false;
    } else if (!email.includes("@")) {
      errorCopy.email = "Invalid email address";
      valid = false;
    } else {
      errorCopy.email = "";
    }

    if (!position.trim()) {
      errorCopy.position = "Role / Position is Required";
      valid = false;
    } else {
      errorCopy.position = "";
    }

    setErrors(errorCopy);
    return valid;
  }

  function pageTitle() {
    return id ? (
      <h2 className="text-center">Update Employee</h2>
    ) : (
      <h2 className="text-center">Add Employee</h2>
    );
  }

  return (
    <div className="container">
      <br />
      <br />
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3">
          {pageTitle()}
          <form>
            <div className="form-group mb-2">
              <label className="form-label">First Name :</label>
              <input
                type="text"
                placeholder="Enter First Name"
                name="firstName"
                value={firstName}
                className={`form-control ${
                  errors.firstName ? "is-invalid" : ""
                }`}
                onChange={handleFirstName}
              />
              {errors.firstName && (
                <div className="invalid-feedback">{errors.firstName}</div>
              )}
            </div>

            <div className="form-group mb-2">
              <label className="form-label">Last Name :</label>
              <input
                type="text"
                placeholder="Enter Last Name"
                name="lastName"
                value={lastName}
                className={`form-control ${
                  errors.lastName ? "is-invalid" : ""
                }`}
                onChange={handleLastName}
              />
              {errors.lastName && (
                <div className="invalid-feedback">{errors.lastName}</div>
              )}
            </div>

            <div className="form-group mb-2">
              <label className="form-label">Email ID :</label>
              <input
                type="text"
                placeholder="Enter Email ID"
                name="email"
                value={email}
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                onChange={handleEmail}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            <div className="form-group mb-2">
              <label className="form-label">Enter Role / Position :</label>
              <input
                type="text"
                placeholder="Enter Role / Position"
                name="position"
                value={position}
                className={`form-control ${
                  errors.position ? "is-invalid" : ""
                }`}
                onChange={handlePosition}
              />
              {errors.position && (
                <div className="invalid-feedback">{errors.position}</div>
              )}
            </div>

            <button className="btn btn-success" onClick={saveOrUpdateEmployee}>
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
