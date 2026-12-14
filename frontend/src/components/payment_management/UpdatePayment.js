import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import PaymentNavbar from './PaymentNavbar';
import "../styles/common.css";
import "../styles/lakindu_css/UpdatePayment.css";

import { useReactToPrint } from 'react-to-print';

export default function UpdatePayment() {
  const navigate = useNavigate();

  //Getting DB values
  const [payment, setPayment] = useState({});

  //Print Handle
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle:'Payment-Data',
  });

  //Getting update values
  const [owner_name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact_number, setNumber] = useState("");
  const [pet_name, setPet] = useState("");

  useEffect(()=>{
    api.get("/payment/get/" + localStorage.getItem('ID')).then((res)=>{
      setPayment(res.data);
      setName(res.data.owner_name || "");
      setEmail(res.data.email || "");
      setNumber(res.data.contact_number || "");
      setPet(res.data.pet_name || "");
    }).catch((error)=>{
      toast.error("Error: Payment details not found");
      console.log(error);
    })
  }, []);

  const appointment_number = payment.appointment_number || "";
  const appointment_date = payment.appointment_date || "";

  //Creating update Payment
  function sendData(s){
    s.preventDefault();

    if (owner_name.trim().length === 0) {
      toast.error("Owner Name cannot be empty");
    }else if(contact_number.trim().length === 0){
      toast.error("Contact Number cannot be empty");
    }else if(email.trim().length === 0){
      toast.error("Email cannot be empty");
    }else if(pet_name.trim().length === 0){
      toast.error("Pet Name cannot be empty");
    }else if(contact_number.trim().length !== 10){
      toast.error("Mobile Number must be 10 digits");
    }else{

    const updatePayment ={
      owner_name,
      email,
      contact_number,
      pet_name,
      appointment_number,
      appointment_date
    }
    
    api.patch("/payment/update/" + payment._id, updatePayment).then(()=>{
      toast.success("Payment updated successfully");
      navigate("/display-payment");
    }).catch((err)=>{
      toast.error("Error: Payment update failed");
      console.log(err);
    })

  }
  }

  return (
    <div className="main-container">
      <PaymentNavbar/>

      <div className="body-container">
        <div className="updateComponent">
          <form>
          
            <div className="container_1">
              <div className="content_1">
                <label htmlFor="PID">
                  Payment ID
                </label><br/>
                <input type="text" id="PID" name="PID" value={payment._id} readOnly/>
              </div>

              <div className="content_2">
                <label htmlFor="PayDate" className="mobileSize">
                  Payment Date
                </label><br/>
                <input type="text" id="payDate" name="PayDate" value={payment.createdAt} readOnly/>
            </div></div>
                    
              <div className="content_1">
                <label htmlFor="Name" className="mobileSize">
                  Name of the owner
                </label><br/>
                <input type="text" id="Name" name="Name" value={owner_name} placeholder={payment.owner_name} onChange={(event)=>{
                  setName(event.target.value);
                }} required/>
              </div><br/><br/>

            <div className="container_1">
              <div className="content_1">
                <label htmlFor="cNum">
                  Contact Number
                </label><br/>
                <input type="text" id="cnum" name="cNum" value={contact_number} placeholder={payment.contact_number} onChange={(event)=>{
                  setNumber(event.target.value);
                }} required pattern="[0][0-9]{9}"/>
                </div>

                <input hidden
                   required/>
              
              <div className="content_2">
                <label htmlFor="Email" className="mobileSize">
                  Email Address
                </label><br/>
                <input type="text" id="Email" name="Email" value={email} placeholder={payment.email} onChange={(event)=>{
                  setEmail(event.target.value);
                }} required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"/>
            </div></div>

              <div className="content_1">
                <label htmlFor="PetName" className="mobileSize">
                  Name of the pet
                </label><br/>
                <input type="text" id="PetName" name="PetName" value={pet_name} placeholder={payment.pet_name} onChange={(event)=>{
                  setPet(event.target.value);
                }} required/>
              </div><br/><br/>

            <div className="container_1">
              <div className="content_1">
                <label htmlFor="ApNum">
                  Appointment number
                </label><br/>
                <input type="number" id="ApNum" name="ApNum" value={payment.appointment_number} readOnly/>
              </div>

              <div className="content_2">
                <label htmlFor="ApDate" className="mobileSize">
                  Appointment Date
                </label><br/>
                <input type="text" id="ApDate" name="ApDate" value={payment.appointment_date} readOnly/>
            </div></div>

          

            <div className="container_2">
              <div className="content_3">
                <input className="updateBtn" type="submit" value="Update Info" onClick={sendData}></input>
              </div>
              <div className="content_4">
                <input className="generateBtn" type="button" value="Generate Report" onClick={handlePrint}></input>
            </div></div>
          </form>
        </div>
        </div>

        <div hidden>
          <div ref={componentRef}>
            <div className="print-out">
            <div className='print-out-header'>
              <h2>PAYMENT DETAILS</h2>
            </div><br/>

            <div className="print-container">
                <label for="print-PayDate" className="mobileSize">
                  Payment Date
                </label><br/>
                <input type="text" id="print-payDate" name="PayDate" value={payment.createdAt ? payment.createdAt.split('T')[0] : ""} readOnly/>
            </div><br/>

            <div className="print-container">
                <label for="print-Name" className="mobileSize">
                  Name of the owner
                </label><br/>
                <input type="text" id="print-Name" name="Name" placeholder={payment.owner_name}/>
            </div><br/>

            <div className="print-container">
              <label for="print-cNum">
                Contact Number
              </label><br/>
              <input type="text" id="cnum" name="print-cNum" placeholder={payment.contact_number}/>
            </div><br/>

            <div className="print-container">
                <label for="print-Email" className="mobileSize">
                  Email Address
                </label><br/>
                <input type="text" id="printEmail" name="Email" placeholder={payment.email}/>
            </div><br/>

            <div className="print-container">
              <label for="print-PetName" className="mobileSize">
                Name of the pet
              </label><br/>
              <input type="text" id="print-PetName" name="PetName" placeholder={payment.pet_name}/>
            </div><br/>

            <div className="print-container">
              <label for="print-ApNum">
                Appointment number
              </label><br/>
              <input type="number" id="print-ApNum" name="ApNum" value={payment.appointment_number}/>
            </div><br/>

            <div className="print-container">
                <label for="print-ApDate" className="mobileSize">
                  Appointment Date
                </label><br/>
                <input type="text" id="print-ApDate" name="ApDate" value={payment.appointment_date ? payment.appointment_date.split('T')[0] : ""} readOnly/>
            </div>
          </div>
          </div>
        </div>
    </div>
  )
}