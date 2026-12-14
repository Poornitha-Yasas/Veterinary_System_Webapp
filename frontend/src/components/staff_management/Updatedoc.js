import React , {useState,useEffect} from 'react';
import {useParams,useNavigate } from "react-router-dom";
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
 import NavBar from './StaffNav';
 import "../styles/ranugi_css/Updatedoc.css"

export default function Update(){
    const navigate = useNavigate();
    const {id } = useParams();
    const [docName , setname] = useState('');
    const [docID , setid] = useState();
    const [age , setag] = useState('');
    const [specialization , setspec] = useState('');
    const [experience , setexp] = useState('');
    const [salary , setsal] = useState('');
    
    
    useEffect(()=>{
      api.get(`/doctors/doctor/${id}`)
        .then((getData)=>{
            setname(getData.data.doctor.docName);
            setid(getData.data.doctor.docID);
            setag(getData.data.doctor.age);
            setspec(getData.data.doctor.specialization);
            setexp(getData.data.doctor.experience);
            setsal(getData.data.doctor.salary);
        })
    },[id])

    const sendDataToAPI =(e)=>{
        e.preventDefault();
        const data = {docName,docID,age,specialization,experience,salary}
        api.put(`/doctors/doctor/update/${id}`,data)
        .then(()=>{
            toast.success("Doctor updated successfully");  
            navigate(-1);   
        })
        .catch(()=>{
            toast.error("Failed to update doctor");
        })
    }
 

    return(
        <div className="main-container">
             <NavBar/> 
            <form className="update-doctor-container"> 
       <div className="title_upda">
              <h2>Update Doctor Details</h2>
            </div>
            <div className="Dochalf">
              <div className="Docitem">
                <label htmlFor="docName">DOCTOR NAME</label>
                <input className="doc" type="text" name="docName" id="docName" value={docName} onChange={(e) => setname(e.target.value)} required />
              </div>
              <div className="Docitem">
                <label htmlFor="docID">DOCTOR ID</label>
                <input className="doc" type="text" id="docID" name="docID" value={docID || ""} onChange={(e) => setid(e.target.value)} required />
              </div>
            </div>
            <div className="Dochalf">
              <div className="Docitem">
                <label htmlFor="age">AGE</label>
                <input className="doc" type="text" id="age" name="age" value={age} onChange={(e) => setag(e.target.value)} required />
              </div>
              <div className="Docitem">
                <label htmlFor="specialization">SPECIALIZATION</label>
                <input className="doc" type="text" id="specialization" name="specialization" value={specialization} onChange={(e) => setspec(e.target.value)} required />
              </div>
            </div>
            <div className="Dochalf">
              <div className="Docitem">
                <label htmlFor="experience">EXPERIENCE</label>
                <input className="doc" type="text" id="experience" name="experience" value={experience} onChange={(e) => setexp(e.target.value)} required />
              </div>
              <div className="Docitem">
                <label htmlFor="salary">SALARY</label>
                <input className="doc" type="text" id="salary" name="salary" value={salary} onChange={(e) => setsal(e.target.value)} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" id="btn9" onClick={sendDataToAPI}>UPDATE</button>
        
        
        </form> 
        </div>
    );
}