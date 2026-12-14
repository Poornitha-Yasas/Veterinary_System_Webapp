import React , {useState,useEffect} from 'react';
import {useParams,useNavigate } from "react-router-dom";
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './StaffNav';
import "../styles/ranugi_css/UpdateNurse.css"

export default function Update(){
    const navigate = useNavigate();
    const {id } = useParams();
    const [nurseName , setname] = useState('');
    const [nId , setid] = useState();
    const [nAge , setag] = useState('');
    const [workEx , setwe] = useState('');
    const [gender , setgen] = useState('');
    const [nSalary , setsal] = useState('');
    
    
    useEffect(()=>{
      api.get(`/nurses/nurse/${id}`)
        .then((getData)=>{
            setname(getData.data.nurse.nurseName);
            setid(getData.data.nurse.nId);
            setag(getData.data.nurse.nAge);
            setwe(getData.data.nurse.workEx);
            setgen(getData.data.nurse.gender);
            setsal(getData.data.nurse.nSalary);
        })
    },[id])

    const sendDataToAPI =(e)=>{
        e.preventDefault();
        const data = {nurseName,nId,nAge,workEx,gender,nSalary}
        api.put(`/nurses/nurse/update/${id}`,data)
        .then(()=>{
            toast.success("Nurse updated successfully");  
            navigate(-1);   
        })
        .catch(()=>{
            toast.error("Failed to update nurse");
        })
    }
 

    return(
        <div className="main-container">
             <NavBar/> 
            <form className="update-nuse-container"> 
              <div className="title_update">
                <h2>Update Nurse Details</h2>
              </div>
              <div className="half">
                <div className="item">
                  <label className="fun" htmlFor="nurseName">NURSE NAME</label>
                  <input className="nur" type="text" name="nurseName" id="nurseName" value={nurseName} onChange={(e) => setname(e.target.value)} required />
                </div>
                <div className="item">
                  <label className="fun" htmlFor="nId">NURSE ID</label>
                  <input className="nur" type="text" id="nId" name="nId" value={nId || ""} onChange={(e) => setid(e.target.value)} required />
                </div>
              </div>
              <div className="half">
                <div className="item">
                  <label className="fun" htmlFor="nAge">AGE</label>
                  <input className="nur" type="text" id="nAge" name="nAge" value={nAge} onChange={(e) => setag(e.target.value)} required />
                </div>
                <div className="item">
                  <label className="fun" htmlFor="workEx">WORK EXPERIENCE</label>
                  <input className="nur" type="text" id="workEx" name="workEx" value={workEx} onChange={(e) => setwe(e.target.value)} required />
                </div>
              </div>
              <div className="half">
                <div className="item">
                  <label className="fun" htmlFor="gender">GENDER</label>
                  <input className="nur" type="text" id="gender" name="gender" value={gender} onChange={(e) => setgen(e.target.value)} required />
                </div>
                <div className="item">
                  <label className="fun" htmlFor="nSalary">SALARY</label>
                  <input className="nur" type="text" id="nSalary" name="nSalary" value={nSalary} onChange={(e) => setsal(e.target.value)} required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" id="btn9" onClick={sendDataToAPI}>UPDATE</button>
            </form> 
        </div>
    );
}