import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams } from "react-router-dom";
import { useReactToPrint } from 'react-to-print';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from "./PrescriptionNavBar";
import "../styles/common.css";
import "../styles/prescription/UserPrescription.css";
import { BlueCrossLogo } from "../common/BrandSvg";


export default function Prescr() {

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle:'prescription-data',
    onAfterPrint: () => toast.success('Prescription sent to printer')
  });
  

  //pass input values prescription 
  const [pettid, setpetId] = useState("");
  const [medicine, setme] = useState("");
  const [labreport, setlab] = useState("");
  const [advicegiven, setadvice] = useState("");
  const [date, setDate] = useState("");
  const [docid, setdocid] = useState("");
  const {petid} =useParams("petid");

  //getting input values profiles
  const {id} = useParams("id");
  const [prescription, setPrescription]= useState('');
  const [pet_name , setname] = useState('');
  const [breed , setbreed] = useState('');
  const [phone_number , setPhonenumber] = useState('');
  const [pet_age , setage] = useState('');
  const [address , setcaddress] = useState('');

  

  useEffect(()=>{
    api.get(`/prescriptions/prescription/${id}`)
    .then((getDataa)=>{
      setme(getDataa.data.prescription.medicine);
      setlab(getDataa.data.prescription.labreport);
      setadvice(getDataa.data.prescription.advicegiven);
      setDate(getDataa.data.prescription.date);
      setdocid(getDataa.data.prescription.docid);
    })
  },[id])

  useEffect(()=>{
    api.get(`/profile/profiles/${petid}`)
    .then((getData)=>{
        setname(getData.data.profiles.pet_name);
        setbreed(getData.data.profiles.breed);
        setPhonenumber(getData.data.profiles.phone_number);
        setage(getData.data.profiles.pet_age);
        setcaddress(getData.data.profiles.address);
    })
  },[petid])
 const giveID = (_id)=>{
  localStorage.setItem('ID',_id)
 }



 return (
  <div className="main-container">
    <NavBar />
    <div className="main-body">
        <div ref={componentRef} style={{ width: '100%' }}>
    <div className="div-main-container">
      
      <form>   
  
<div className='header-main'>
        <div className='heder-container'>
            <label htmlFor="docid">Doctor ID:</label>
            <input type="text" id="docid" name="docid" value={docid} readOnly onChange={(event)=>{
                setdocid(event.target.value);
            }} required/>
            </div>

            <div className='heder-container'>
              <div id="imageId">
            <BlueCrossLogo size={52} />
            </div>
              </div>
            <div  className='heder-container'>
              <div id="addressId">
              <h5>
            Mount Pet Clinic, 107/1
            <br/>
            Abeysekara Rd,
            <br/>
            Dehiwala, SriLanka
              </h5>
              </div>
           </div>
       </div>
            
            <div className='petid-container'>
            <input type="text" id="petid" name="petid" hidden value={id} required/>
            </div>

            <div className='pet-name-container'>
            <label htmlFor="pet_name">Patient Name (Pet):</label>
            <input type="text" id="pet_name"  value={pet_name}  name="pet_name" readOnly onChange={(event)=>{
                setname(event.target.value);
            }} required/>
            </div>

            <div className='breed-container'>
            <label htmlFor="breed">Pet Breed:</label>
            <input type="text" id="breed" value={breed} name="breed" readOnly onChange={(event)=>{
                setbreed(event.target.value);
            }} required/>
            </div>

            <div className='phone-number-container'>
            <label htmlFor="phone_number">Owner Contact No:</label>
            <input type="text" id="phone_number" value={phone_number} name="phone_number" readOnly onChange={(event)=>{
                setPhonenumber(event.target.value);
            }} required/>
            </div>

            <div className='pet-age-container'>
            <label htmlFor="pet_age">Age:</label>
            <input type="text" id="pet_age" value={pet_age} name="pet_age" readOnly onChange={(event)=>{
                setage(event.target.value);
            }} required/>
            </div>

            <div className="medicin-container">
              <label id="medicinelable" htmlFor="medicine"><b>Medicine:</b></label>
              <textarea id="medicine" name="medicine"  value={medicine} rows="4" cols="30" onChange={(event)=>{
                setme(event.target.value);
              }} required/>
            </div>

            <div className="lab-report-container">
              <label id="reportlable" htmlFor="labreport"><b>Lab Report:</b></label>
              <textarea id="labreport" name="labreport"  value={labreport} rows="4" cols="30" onChange={(event)=>{
                setlab(event.target.value);
              }} required/>
            </div>
            
            <div className="advice-given-container">
              <label htmlFor="advicegiven" id="advicegivenLable"><b>Advice Given:</b></label>
              <textarea id="advicegiven" name="advicegiven"  value={advicegiven} rows="4" cols="30" onChange={(event)=>{
                setadvice(event.target.value);
              }} required/>
            </div>

            <div className="date-container">
              <label htmlFor="date">Date:</label>
              <input type="Date" id="date" name="date"  value={date ? date.split('T')[0] : ""} onChange={(event)=>{
                setDate(event.target.value);
              }} required/>
            </div>
           <br/>
            <button type="button" className="btn btn-primary no-print" onClick={handlePrint}>Print Prescription</button>
      
        </form>
        <Link to="/DocViewAppoinment" className="no-print">
          <button type="button" className="btn btn-outline-primary">Back</button>
        </Link>
      
      </div>
      
    </div>
    </div>
  </div>
)
}
