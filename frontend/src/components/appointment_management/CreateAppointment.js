import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './AppointmentsNavBar';
import "../styles/common.css";
import "../styles/appointment/appointmentForm.css";

export default function CreateAppointment() {
  const navigate = useNavigate();

  const [focused,setFocused] = useState(false);

  //Getting input values
  const [name, setName] = useState("");
  const [nic, setNIC] = useState("");
  const [email, setEmail] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [petName, setPetName] = useState("");
  const [petId, setPetId] = useState("");
  const [petType, setPetType] = useState("");
  const [date, setDate] = useState("");
  const [reasonFrVisit, setReasonFrVisit] = useState("");
  const [availableAppointmentSlot, setAppointmentSlot] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [doctorName, setDoctorName] = useState("");

  //page refresh function

  function refreshPage() {
    window.location.reload(false);
  }

  const handleFocus = (e) => {
    setFocused(true);
  };

  //Creating new Appointment
  function sendData(s){
    s.preventDefault();

    //Creating object
    const newAppointment ={
        name,
        nic,
        email,
        contactNo,
        petName,
        petId,
        petType,
        date,
        reasonFrVisit,
        availableAppointmentSlot,
        doctorId,
        doctorName
    }
    
    api.post("/appointment/add", newAppointment).then(() => {
      toast.success("Appointment added successfully");
      navigate("/all");
    }).catch((err) => {
      toast.error("Error: Appointment could not be added");
      console.log(err);
    })

  }

  return (
          <div className="main-container">
            <NavBar/>
            <div className="body-container clearfix">

              <div className="order-section-one-container ">
                  <div className="order-section-one-left ">
                      <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        ADD APPOINTMENTS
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

                            <div className="controls">
                              <div className="row">
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input type="text" id="name" name="name" className="form-control" onChange={(event) => setName(event.target.value)} pattern="[A-Za-z\s]{3,30}" required onBlur={handleFocus} focused={focused.toString()} />
                                    <span id="nameSpan">Name should be 3-30 letters only!</span>
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="nic">NIC</label>
                                    <input type="text" id="nic" name="nic" className="form-control" onChange={(event) => setNIC(event.target.value)} pattern="(([0-9][vV]|[0-9])){12,13}" required onBlur={handleFocus} focused={focused.toString()} />
                                    <span id="nicSpan">NIC should be 12 digits (optionally with V)!</span>
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" name="email" className="form-control" onChange={(event) => setEmail(event.target.value)} required onBlur={handleFocus} focused={focused.toString()} />
                                    <span id="emailSpan">Please enter a valid email address!</span>
                                  </div>
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="contactNo">Contact No</label>
                                    <input type="text" id="contactNo" name="contactNo" className="form-control" onChange={(event) => setContactNo(event.target.value)} pattern="^[0-9]{10}$" required onBlur={handleFocus} focused={focused.toString()} />
                                    <span id="contactNoSpan">Contact number should contain 10 digits!</span>
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="petName">Pet Name</label>
                                    <input type="text" id="petName" name="petName" className="form-control" onChange={(event) => setPetName(event.target.value)} pattern="[A-Za-z]{3,12}" required onBlur={handleFocus} focused={focused.toString()} />
                                    <span id="petNameSpan">Pet name should be 3-12 letters!</span>
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="petId">Pet ID</label>
                                    <input type="text" id="petId" name="petId" className="form-control" onChange={(event) => setPetId(event.target.value)} onBlur={handleFocus} focused={focused.toString()} />
                                  </div>
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="petType">Pet Type</label>
                                    <input type="text" id="petType" name="petType" className="form-control" onChange={(event) => setPetType(event.target.value)} pattern="[A-Za-z]{3,12}" onBlur={handleFocus} required focused={focused.toString()} />
                                    <span id="petTypeSpan">Pet type should be 3-12 letters!</span>
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="date">Date</label>
                                    <input type="date" id="date" name="date" className="form-control" onChange={(event) => setDate(event.target.value)} required />
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="reasonFrVisit">Reason For Visit</label>
                                    <select id="reasonFrVisit" name="reasonFrVisit" className="form-control" defaultValue="" onChange={(event) => setReasonFrVisit(event.target.value)} required>
                                      <option disabled value="">--Select Reason--</option>
                                      <option value="General Checkup">General CheckUp</option>
                                      <option value="Vaccination">Vaccination</option>
                                      <option value="Grooming">Grooming</option>
                                      <option value="other">Other</option>
                                    </select>
                                  </div>
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="availableAppointmentSlot">Appointment Slot</label>
                                    <select id="availableAppointmentSlot" name="availableAppointmentSlot" className="form-control" defaultValue="" onChange={(event) => setAppointmentSlot(event.target.value)} required>
                                      <option value="" disabled>--Select Time Slot--</option>
                                      <option value="8.00AM-8.30AM">8.00AM-8.30AM</option>
                                      <option value="8.30AM-9.00AM">8.30AM-9.00AM</option>
                                      <option value="9.30AM-10.00AM">9.30AM-10.00AM</option>
                                      <option value="10.00AM-10.30AM">10.00AM-10.30AM</option>
                                    </select>
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="doctorId">Doctor ID</label>
                                    <input type="text" id="doctorId" name="doctorId" className="form-control" onChange={(event) => setDoctorId(event.target.value)} required />
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="form-group">
                                    <label htmlFor="doctorName">Doctor Name</label>
                                    <input type="text" id="doctorName" name="doctorName" className="form-control" onChange={(event) => setDoctorName(event.target.value)} required />
                                  </div>
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-12">
                                  <input type="submit" id="submit-btn" className="btn btn-success btn-send pt-2 btn-block" value="ADD APPOINTMENT" />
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