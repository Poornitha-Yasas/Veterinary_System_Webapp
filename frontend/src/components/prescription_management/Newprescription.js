import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from "react-router-dom";
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from "./PrescriptionNavBar";
import "../styles/common.css";
import "../styles/prescription/UserPrescription.css";
import { BlueCrossLogo } from "../common/BrandSvg";

export default function UserPrescription() {

  //pass input values prescription 
  const [medicine, setme] = useState("");
  const [labreport, setlab] = useState("");
  const [advicegiven, setadvice] = useState("");
  const [date, setDate] = useState("");
  const [docid, setdocid] = useState(
    window.localStorage.getItem("docID") || "1001"
  );

  //getting input values profiles
  const navigate = useNavigate();
  const {id} = useParams();
  const [phone_number , setPhone] = useState();
 
  const [pet_name , setPetName] = useState('');
  const [pet_age , setpetAge] = useState('');
  const [breed, setBreed] = useState("");
    
  const petid = id;
  console.log(petid);

  //Creating new prescription
  function sendData(s){
    s.preventDefault();

    //Creating object
    const newPrescription ={
        docid,
        petid,
        medicine,
        labreport,
        advicegiven,
        date,
        
        
    }
    console.log(newPrescription);
    //passing data to the DB
    api.post("/prescriptions/prescription/save/",newPrescription).then(()=>{
      toast.success("Prescription saved successfully");
      navigate(-1);
    }).catch((err)=>{
      toast.error("Error: Prescription could not be saved");
      console.log(err);
    })

  }

  useEffect(()=>{
    api.get(`/profile/profiles/${id}`)
    .then((getData)=>{
        setPhone(getData.data.profiles.phone_number);
        setPetName(getData.data.profiles.pet_name);
        setpetAge(getData.data.profiles.pet_age);
        setBreed(getData.data.profiles.breed);
    })
  },[id])

  return (
    <div className="main-container">
      <NavBar />
      <div className="main-body">
      <div className="div-main-container">
        
        <form onSubmit={sendData}>   
<div className='header-main'>
          <div className='heder-container'>
              <label htmlFor="docid">Doctor ID:</label>
              <input type="text" id="docid" name="docid" value={docid} onChange={(event)=>{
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
              <label htmlFor="pet_name"><b>Patient Name (Pet):</b></label>
              <input type="text" id="pet_name"  value={pet_name}  name="pet_name" readOnly onChange={(event)=>{
                  setPetName(event.target.value);
              }} required/>
              </div>

              <div className='breed-container'>
              <label htmlFor="breed"><b>Pet Breed:</b></label>
              <input type="text" id="breed" value={breed} name="breed" readOnly onChange={(event)=>{
                  setBreed(event.target.value);
              }} required/>
              </div>

              <div className='phone-number-container'>
              <label htmlFor="phone_number"><b>Owner Contact No:</b></label>
              <input type="text" id="phone_number" value={phone_number} name="phone_number" readOnly onChange={(event)=>{
                  setPhone(event.target.value);
              }} required/>
              </div>

              <div className='pet-age-container'>
              <label htmlFor="pet_age"><b>Age:</b></label>
              <input type="text" id="pet_age" value={pet_age} name="pet_age" readOnly onChange={(event)=>{
                  setpetAge(event.target.value);
              }} required/>
              </div>

              <div className="medicin-container">
                <label id="medicinelable" htmlFor="medicine"><b>Medicine:</b></label>
                <textarea id="medicine" name="medicine" rows="8" cols="50" onChange={(event)=>{
                  setme(event.target.value);
                }} required/>
              </div>

              <div className="lab-report-container">
                <label id="reportlable" htmlFor="labreport"><b>Lab Report:</b></label>
                <textarea id="labreport" name="labreport" rows="8" cols="50" onChange={(event)=>{
                  setlab(event.target.value);
                }} required/>
              </div>
              
              <div className="advice-given-container">
                <label htmlFor="advicegiven" id="advicegivenLable"><b>Advice Given:</b></label>
                <textarea id="advicegiven" name="advicegiven" rows="8" cols="50" onChange={(event)=>{
                  setadvice(event.target.value);
                }} required/>
              </div>
     
              <div className="date-container">
                <label htmlFor="date"><b>Date:</b></label>
                <input type="Date" id="date" name="date" onChange={(event)=>{
                  setDate(event.target.value);
                }} required/>
              </div>
              <input className="btn btn-outline-primary" type="submit" id="saveBtn" value="SAVE" />

          </form>

          <Link to="/DocViewAppoinment">
            <button type="button" className="btn btn-outline-primary">Back</button>
          </Link>
        
      </div>
      </div>
    </div>
  )
}