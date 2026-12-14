import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import NavBar from "./MedicineNav";

export default function Update() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [medicineid, setmid] = useState("");
  const [medicinename, setmname] = useState();
  const [quantity, setqt] = useState("");


  useEffect(() => {
    api.get(`/requests/request/${id}`).then((getData) => {
      setmid(getData.data.requests.medicineid);
      setmname(getData.data.requests.medicinename);
      setqt(getData.data.requests.quantity);
    });
  }, [id]);

  const sendDataToAPI = (e) => {
    e.preventDefault();
    const data = { medicineid, medicinename, quantity };
    api
      .put(`/requests/request/update/${id}`, data)
      .then(() => {
        toast.success("Stock request updated");
        navigate(-1);
      })
      .catch(() => {
        toast.error("Failed to update stock request");
      });
  };



  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container ">
          <div className="order-section-one-left ">
            <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
              Update Request
            </h3>
          </div>
        </div>

        <div className="container" id="search">
          <div className="row">
            <div className="col-lg-7 mx-auto">
              <div className="card mt-2 mx-auto p-4 bg-light">
                <div className="card-body bg-light">
                  <div className="container">
                    <form onSubmit={sendDataToAPI}>
                      <div className="controls">
                      <div className="row">
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="medicineid">Medicine ID</label>
                              <br />
                              <input
                                type="text"
                                value={medicineid}
                                id="medicineid"
                                name="medicineid"
                                className="form-control"
                                onChange={(event) => {
                                  setmid(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div><br/>

                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="medicinename">Medicine Name</label>
                              <input
                                type="text"
                                value={medicinename}
                                id="medicinename"
                                name="medicinename"
                                className="form-control"
                                onChange={(event) => {
                                  setmname(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div>
                        </div><br/>

                        <div className="row">
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="quantity">Quantity</label>
                              <br />
                              <input
                                type="text"
                                value={quantity}
                                id="quantity"
                                name="quantity"
                                className="form-control"
                                onChange={(event) => {
                                  setqt(event.target.value);
                                }}
                                required
                              />
                            </div>
                          </div><br/>

                          </div>

                        </div>
                        <div className="col-md-12">
                                <input type="submit" id="submit-btn" className="btn btn-success btn-send pt-2 btn-block" value="Update Request" />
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
