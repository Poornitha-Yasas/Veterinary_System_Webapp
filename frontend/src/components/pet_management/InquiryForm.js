import React, { useState, useEffect} from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './PetNavBar';
import "../styles/common.css";
import "../styles/pavani_css/Newform.css";

export default function Use_profile() {
  const navigate = useNavigate();

  
  //Getting input values
  const {id} = useParams();
  const [o_name, setO_name] = useState("");
  const [p_number, setp_number] = useState("");
  const [e_address, sete_address] = useState("");
  const [inquiry, setinquiry] = useState("");
  

  //page refresh function

  function refreshPage() {
    window.location.reload(false);
  };

  

  //Creating new Appointment
  function sendData(s){
    s.preventDefault();

    //Creating object
    const newinquiry ={
        ownerid,
        o_name,
        p_number,
        e_address,
        inquiry
    }
    
    api.post("/inquiry/inquiries/save", newinquiry).then(()=>{
      toast.success("Inquiry submitted successfully");
      navigate("/ViewInquiries");
    }).catch((err)=>{
      toast.error("Error: Inquiry could not be submitted");
      console.log(err);
    })

  }
  useEffect(()=>{
    api.get(`/profile/profiles/${id}`)
    .then((getData)=>{
        setO_name(getData.data.profiles.pet_owner_name);
        setp_number(getData.data.profiles.phone_number);
        sete_address(getData.data.profiles.email_address);
    })
  },[id])
const ownerid = id;

console.log(ownerid);

  return (
          <div className="main-container">
            <NavBar/>
            <div className="body-container clearfix">

              <div className="order-section-one-container ">
                  <div className="order-section-one-left ">
                      <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        INQUIRY
                      </h3>
                  </div>
              </div>

              <div className="container">
                <div className="row">
                  <div className="col-lg-7 mx-auto">
                    <div className="card mt-2 mx-auto p-4 bg-light">
                      <div className="card-body bg-light">
                        <div className="container">


                          <form onSubmit={sendData}>

                            
                            <input type="hidden" id="ownerid" name="ownerid" value={ownerid} />
                            <div className="controls">
                              <div className="row">
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="o_name">Pet Owner Name</label>
                                    <input type="text" id="o_name" name="o_name" value={o_name} className="form-control" readOnly required />
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="e_address">Email</label>
                                    <input type="email" id="e_address" name="e_address" value={e_address} className="form-control" onChange={(event) => sete_address(event.target.value)} required />
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="p_number">Contact No</label>
                                    <input type="text" id="p_number" name="p_number" value={p_number} className="form-control" onChange={(event) => setp_number(event.target.value)} required />
                                  </div>
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-12">
                                  <div className="form-group">
                                    <label htmlFor="inquiry">INQUIRY</label>
                                    <textarea rows="3" cols="50" id="inquiry" name="inquiry" className="form-control" onChange={(event) => setinquiry(event.target.value)} required />
                                  </div>
                                </div>
                              </div>

                              <div className="row" style={{ marginTop: "6px" }}>
                                <div className="col-md-8">
                                  <input type="submit" id="submit-btn" className="btn btn-success btn-send pt-2 btn-block" value="Submit" />
                                </div>
                                <div className="col-md-4">
                                  <Link to="/viewPets" style={{ textDecoration: "none" }}>
                                    <button type="button" className="btn btn-outline-primary btn-send pt-2 btn-block">Back</button>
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