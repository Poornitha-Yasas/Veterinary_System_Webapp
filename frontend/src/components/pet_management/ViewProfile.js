import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from "react-router-dom";
import { useReactToPrint } from 'react-to-print';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './PetNavBar';
import "../styles/common.css";
import "../styles/pavani_css/ViewProfile.css";


export default function Staffreport({search,setSearch}){
  
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle:'pet-data',
    onAfterPrint: () => toast.success('Pet profile sent to printer')
  });


  //getting input values profiles
  const navigate = useNavigate();
    const {id } = useParams();
    const [pet_owner_name , setOwnerName] = useState('');
    const [phone_number , setPhone] = useState();
    const [email_address , setemail] = useState('');
    const [address , setAddress] = useState('');
    const [pet_name , setPetName] = useState('');
    const [pet_age , setpetAge] = useState('');
    const [pet_Type,setPetType]=useState("");
    const [breed, setBreed] = useState("");
    const [gender, setGender] = useState("");
    const [pet_Status,setPetstatus]=useState("");
    const [last_Vaccinate_Date,setVaccinateDate]=useState ("");
  

  useEffect(()=>{
    api.get(`/profile/profiles/${id}`)
    .then((getData)=>{
        setOwnerName(getData.data.profiles.pet_owner_name);
        setPhone(getData.data.profiles.phone_number);
        setemail(getData.data.profiles.email_address);
        setAddress(getData.data.profiles.address);
        setPetName(getData.data.profiles.pet_name);
        setpetAge(getData.data.profiles.pet_age);
        setPetType(getData.data.profiles.pet_Type);
        setBreed(getData.data.profiles.breed);
        setGender(getData.data.profiles.gender);
        setPetstatus(getData.data.profiles.pet_Status);
        setVaccinateDate(getData.data.profiles.last_Vaccinate_Date);
    })
  },[id])

 const giveID = (_id)=>{
  localStorage.setItem('ID',_id)
 }
  return (

    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">

      <div className="order-section-one-container ">
          <div className="order-section-one-left ">
              <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                PET PROFILE
              </h3>
          </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-7 mx-auto">
            <div className="card mt-2 mx-auto p-4 bg-light">
              <div className="card-body bg-light">
                <div className="container">
                <form id="view-profile-form"> 

                    <div className="controls">
                    <div ref={componentRef} style={{ width: '100%' }}>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="pet_owner_name">Pet Owner Name</label>
                            <input type="text" id="pet_owner_name" value={pet_owner_name} name="pet_owner_name" className="form-control" readOnly />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="email_address">Email</label>
                            <input type="email" id="email_address" value={email_address} name="email_address" className="form-control" readOnly />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="contactNo">Contact No</label>
                            <input type="text" id="contactNo" value={phone_number || ""} name="phone_number" className="form-control" readOnly />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="petName">Pet Name</label>
                            <input type="text" id="petName" value={pet_name} name="pet_name" className="form-control" readOnly />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="pet_age">Pet Age</label>
                            <input type="text" id="pet_age" value={pet_age} name="pet_age" className="form-control" readOnly />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="pet_Type">Pet Type</label>
                            <input type="text" id="pet_Type" value={pet_Type} name="pet_Type" className="form-control" readOnly />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="breed">Pet Breed</label>
                            <input type="text" id="breed" value={breed} name="breed" className="form-control" readOnly />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="gender">Pet Gender</label>
                            <input type="text" id="gender" value={gender} name="gender" className="form-control" readOnly />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="form-group">
                            <label htmlFor="last_Vaccinate_Date">Last Vaccination Date</label>
                            <input type="date" id="last_Vaccinate_Date" value={last_Vaccinate_Date ? last_Vaccinate_Date.split('T')[0] : ""} name="last_Vaccinate_Date" className="form-control" readOnly />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-md-6">
                          <div className="form-group">
                            <label htmlFor="address">Address</label>
                            <input type="text" id="address" value={address} name="address" className="form-control" readOnly />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-group">
                            <label htmlFor="pet_Status">Pet Status</label>
                            <input type="text" id="pet_Status" value={pet_Status} name="pet_Status" className="form-control" readOnly />
                          </div>
                        </div>
                      </div>
                    </div>
                    </div>
                  </form>
                  <div className="view-profile-actions">
                    <Link to={"/InquiryForm/"+id} style={{textDecoration:'none'}}>
                      <button type="button" className="btn btn-outline-primary btn-sm">
                        <i className="fas fa-edit"></i>&nbsp;Inquiry
                      </button>
                    </Link>
                    <button type="button" className="btn btn-primary btn-sm" onClick={handlePrint}>Print Profile</button>
                    <button type="button" className="btn btn-outline-info btn-sm" onClick={() => navigate("/viewPets")}>Back</button>
                  </div>
                </div>
              </div>
            </div>
          </div>          
        </div>
      </div>
    </div>
  </div>
    
  );
}
