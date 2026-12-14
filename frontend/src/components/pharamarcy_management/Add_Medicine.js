import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import NavBar from "./MedicineNav";
import "../styles/common.css";
import "../styles/yasas_css/form.css";

export default function Add_Medicine() {
  const navigate = useNavigate();
  // Getting input values
  const [medicineid, setmedicineid] = useState("");
  const [medicinename, setmedicinename] = useState("");
  const [category, setcategory] = useState("");
  const [quantity, setquantity] = useState("");
  const [manufacture, setmanufacture] = useState("");
  const [expire, setexpire] = useState("");

  //Creating new Payment
  function sendData(s) {
    s.preventDefault();

    //Creating object
    const newPrescription = {
      medicineid,
      medicinename,
      category,
      quantity,
      manufacture,
      expire,
    };

    api
      .post("/pharamarcy/medicine/save", newPrescription)
      .then(() => {
        toast.success("Medicine added successfully");
        navigate("/medicineDetails");
      })
      .catch((err) => {
        toast.error("Error: Could not add medicine");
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
              Add Medicines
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
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="medicineid">Medicine ID</label>
                              <br />
                              <input
                                type="number"
                                id="medicineid"
                                name="medicineid"
                                className="form-control"
                                onChange={(event) => {
                                  setmedicineid(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="medicinename">Medicine Name</label>
                              <br />
                              <input
                                className="form-input"
                                type="text"
                                id="medicinename"
                                name="medicinename"
                                className="form-control"
                                onChange={(event) => {
                                  setmedicinename(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div>
                        </div><br/>

                        <div className="row">
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="category">Category</label>
                              <br />
                              <input
                                type="text"
                                id="category"
                                name="category"
                                className="form-control"
                                onChange={(event) => {
                                  setcategory(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div><br/>

                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="quantity">Quantity</label>
                              <input
                                type="text"
                                id="quantity"
                                name="quantity"
                                className="form-control"
                                onChange={(event) => {
                                  setquantity(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div>
                        </div><br/>

                        </div>

                        <div className="row">
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="manudate">Manufacture Date</label>
                              <br />
                              <input
                                type="date"
                                id="manudate"
                                name="manudate"
                                className="form-control"
                                onChange={(event) => {
                                  setmanufacture(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div><br/>
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="expdate">Expire Date</label>
                              <br />
                              <input
                                type="date"
                                id="expdate"
                                name="expdate"
                                className="form-control"
                                onChange={(event) => {
                                  setexpire(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="col-md-12">
                                <input type="submit" id="submit-btn" className="btn btn-success btn-send pt-2 btn-block" value="ADD MEDICINE" />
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