import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import PaymentNavbar from './PaymentNavbar';
import "../styles/lakindu_css/PaymentForm.css"
import "../styles/common.css";

import { BillingBannerSvg } from "../common/BrandSvg";

export default function DoPayment() {
  const navigate = useNavigate();

  //Getting input values
  const [owner_name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact_number, setNumber] = useState("");
  const [pet_name, setPet] = useState("");
  const [appointment_number, setAppointment] = useState("");
  const [appointment_date, setDate] = useState("");

  //Creating new Payment
  function sendData(s){
    s.preventDefault();

    //Creating object
    const newPayment ={
      owner_name,
      email,
      contact_number,
      pet_name,
      appointment_number,
      appointment_date
    }
    
    api.post("/payment/create", newPayment).then(()=>{
      toast.success("Payment recorded successfully");
      navigate("/display-payment");
    }).catch((err)=>{
      toast.error("Error: Payment could not be recorded");
      console.log(err);
    })
  }

  function CheckData(){
    if (owner_name.trim().length === 0) {
      toast.error("Owner Name cannot be empty");
    }else if(contact_number.trim().length === 0){
      toast.error("Contact Number cannot be empty");
    }else if(email.trim().length === 0){
      toast.error("Email cannot be empty");
    }else if(pet_name.trim().length === 0){
      toast.error("Pet Name cannot be empty");
    }else if(appointment_number.trim().length === 0){
      toast.error("Appointment Number cannot be empty");
    }else if(appointment_date.trim().length === 0){
      toast.error("Appointment Date cannot be empty");
    }else if(contact_number.trim().length !== 10){
      toast.error("Mobile Number must be 10 digits");
    }
  }

  return (
    <div className="main-container">
    <PaymentNavbar/>

    <div className="body-container">
      <div className="payment-main-component">
        <div id="error"></div>
        <form onSubmit={sendData} id="payment-form-data">
            <div className="content_1">
              <label htmlFor="uname" className="payment-label">
                Name of the Owner
              </label>
              <input type="text" id="uname" name="uname" className="payment-input" onChange={(event)=>{
                setName(event.target.value);
              }} required/>
            </div><br/><br/>

          <div className="container_1">
            <div className="content_1">
              <label htmlFor="cnum" className="payment-label">
                Contact Number
              </label>
              <input type="text" id="cnum" name="cnum" className="payment-input" onChange={(event)=>{
              setNumber(event.target.value);
              }} required pattern="[0][0-9]{9}"/>
            </div>

            <div className="content_2">
              <label htmlFor="email" className="payment-label">
                Email
              </label>
              <input type="email" id="email" name="email" className="payment-input" onChange={(event)=>{
                setEmail(event.target.value);
              }} required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"/>
          </div></div>

            <div className="content_1">
              <label htmlFor="pname" className="payment-label">
                Name of the Pet
              </label>
              <input type="text" id="pname" name="pname" className="payment-input" onChange={(event)=>{
                setPet(event.target.value);
              }} required/>
            </div><br/><br/>

          <div className="container_1">
            <div className="content_1">
              <label htmlFor="anum" className="payment-label">
                Appointment Number
              </label>
              <input type="number" id="anum" name="anum" className="payment-input" onChange={(event)=>{
                setAppointment(event.target.value);
              }} required/>
            </div>

            <div className="content_2">
              <label htmlFor="adate" className="payment-label">
                Appointment Date
              </label>
              <input type="date" id="adate" name="adate" className="payment-input" onChange={(event)=>{
                setDate(event.target.value);
              }} required/>
          </div></div><br/>

          <button type="submit" className="addBtn" onClick={CheckData}>
            Add payment
          </button>
        </form>

        <div className="payment-main-component-sub">

          <p id="payment-header">
            <b>CLINIC BILLING SUMMARY</b>
          </p>
          
          <div className="payment-component-about">
            <div style={{ marginBottom: "10px" }}>
              <BillingBannerSvg className="payment-billing-svg" />
            </div>

            <div>
              <pre className="payment-fee">
                <b>About Billing Details</b>
              </pre>
            </div><br/>
            <div>
              <pre className="payment-fee">
                <b>Doctor Fee                                          Rs.2000</b>
              </pre>
              <pre className="payment-fee">
                <b>Service Fee                                         Rs.500</b>
              </pre><br/>
              <pre className="payment-fee">
                <b>Total Amount                                      Rs.2500</b>
              </pre>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}