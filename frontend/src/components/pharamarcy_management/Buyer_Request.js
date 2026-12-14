import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import NavBar from "./MedicineNav";

export default function Buyer_Request() {
  const navigate = useNavigate();
  // Getting input values
  const [medicineid, setmedicineid] = useState("");
  const [medicinename, setmedicinename] = useState("");
  const [quantity, setquantity] = useState("");
  const status = "null";

  //Creating new Payment
  function sendData(s) {
    s.preventDefault();

    //Creating object
    const newRequest = {
      medicineid,
      medicinename,
      quantity,
      status,
    };

    api
      .post("/requests/request/save", newRequest)
      .then(() => {
        toast.success("Stock request sent successfully");
        navigate("/View_Request");
      })
      .catch((err) => {
        toast.error("Error: Could not send stock request");
        console.log(err);
      });
  }

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container ">
          <div className="order-section-one-left ">
            <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
              Buyer Requests
            </h3>
          </div>
        </div>

        <div className="container" id="search">
          <div className="row">
            <div className="col-lg-7 mx-auto">
              <div className="card mt-2 mx-auto p-4 bg-light">
                <div className="card-body bg-light">
                  <div className="container">
                    <form onSubmit={sendData}>
                      <div className="controls">
                        <div className="row">
                          <div className="col-md-4">
                            <div className="form-group">
                              <label htmlFor="name">Medicine ID</label>
                              <input type="number" id="name" name="name" className="form-control" onChange={(event) => setmedicineid(event.target.value)} required />
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="form-group">
                              <label htmlFor="nic">Medicine Name</label>
                              <input type="text" id="nic" name="nic" className="form-control" onChange={(event) => setmedicinename(event.target.value)} required />
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="form-group">
                              <label htmlFor="category">Quantity</label>
                              <input type="text" id="category" name="category" className="form-control" onChange={(event) => setquantity(event.target.value)} required />
                            </div>
                          </div>
                        </div>

                        <div className="row" style={{ marginTop: "8px" }}>
                          <div className="col-md-8">
                            <input type="submit" id="submit-btn" className="btn btn-success btn-send pt-2 btn-block" value="Send Request" />
                          </div>
                          <div className="col-md-4">
                            <Link to="/MedicineCode" style={{ textDecoration: "none" }}>
                              <button type="button" className="btn btn-outline-primary btn-send pt-2 btn-block">All Medicines</button>
                            </Link>
                          </div>
                        </div>
                      </div>
                            
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      
    )
}
