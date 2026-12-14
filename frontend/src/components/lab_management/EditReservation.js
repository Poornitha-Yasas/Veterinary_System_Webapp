import React , {useState,useEffect} from 'react';
import {useParams,useNavigate } from "react-router-dom";
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import "../styles/abhiseka_css/reservationupdate.css";
import NavBar from './LabsNavBar';

export default function Update(){
    const navigate = useNavigate();
    const { id } = useParams();
    const [petName , setpet] = useState('');
    const [petOwner , setowner] = useState('');
    const [doctor , setdoctor] = useState('');
    const [testType , settest] = useState('');
    const [lab , setlab] = useState('');
    const [time , settime] = useState('');
    const [date , setdate] = useState('');
    const [ownerContact , setcontact] = useState('');

    
    
    useEffect(()=>{
      api.get(`/reservation/get/${id}`)
        .then((getData)=>{
            setpet(getData.data.reservation.petName);
            setowner(getData.data.reservation.petOwner);
            setdoctor(getData.data.reservation.doctor);
            settest(getData.data.reservation.testType);
            setlab(getData.data.reservation.lab);
            settime(getData.data.reservation.time);
            setdate(getData.data.reservation.date);
            setcontact(getData.data.reservation.ownerContact);
        })
    },[id])
    
    const sendDataToAPI =(e)=>{
        e.preventDefault();
        const data = {petName,petOwner,doctor,testType,lab,time,date,ownerContact}
        api.put(`/reservation/update/${id}`,data)
        .then(()=>{
            toast.success("Reservation updated successfully");  
            navigate(-1);   
        })
        .catch(()=>{
            toast.error("Failed to update reservation");
        })
    }
 

    return(
        <div className="main-container">
           <NavBar/>
            <form className='reservationupdate'> 
              <div className="row">
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="petname">Pet Name</label>
                      <input type="text" name="pet_name" id="petname" value={petName} onChange={(e) => setpet(e.target.value)} required />
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="petowner">Pet Owner</label>
                      <input type="text" id="petowner" name="pet_owner" value={petOwner} onChange={(e) => setowner(e.target.value)} required />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="doctor">Doctor</label>
                      <input type="text" id="doctor" name="doctor" value={doctor} onChange={(e) => setdoctor(e.target.value)} required />
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="testtype">Test Type</label>
                      <input type="text" id="testtype" name="test_type" value={testType} onChange={(e) => settest(e.target.value)} required />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="lab">Laboratory</label>
                      <input type="text" id="lab" name="laboratory" value={lab} onChange={(e) => setlab(e.target.value)} required />
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="ownerContact">Contact Details</label>
                      <input type="text" id="ownerContact" name="ownerContact" value={ownerContact} onChange={(e) => setcontact(e.target.value)} required />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="date">Date</label>
                      <input type="date" id="date" name="date" value={date} onChange={(e) => setdate(e.target.value)} required />
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="half">
                    <div className="item">
                      <label htmlFor="time">Time</label>
                      <input type="time" id="time" name="time" value={time} onChange={(e) => settime(e.target.value)} required />
                    </div>
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" id="btn9" onClick={sendDataToAPI}>UPDATE</button>
            </form> 
        </div>
      
    );
}