import React , {useState,useEffect} from 'react';
import {useParams,useNavigate } from "react-router-dom";
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import "../styles/abhiseka_css/labupdate.css";
import NavBar from './LabsNavBar';

export default function Update(){
    const navigate = useNavigate();
    const { id } = useParams();
    const [labType , setname] = useState('');
    const [assignedLabAssistant , setsup] = useState();

    
    
    useEffect(()=>{
      api.get(`/lab/get/${id}`)
        .then((getData)=>{
            setname(getData.data.labs.labType);
            setsup(getData.data.labs.assignedLabAssistant);
        })
    },[id])

    const sendDataToAPI =(e)=>{
        e.preventDefault();
        const data = {labType,assignedLabAssistant}
        api.put(`/lab/update/${id}`,data)
        .then(()=>{
            toast.success("Laboratory updated successfully");  
            navigate(-1);   
        })
        .catch(()=>{
            toast.error("Failed to update laboratory");
        })
    }
 

    return(
        <div className="main-container">
           <NavBar/>
           
            <form className='labupdate'> 
       
            <div className="half">
              <div className="item">
                <label htmlFor="lab_Type">Laboratory Type</label>
                <input type="text" name="lab_Type" id="lab_Type" value={labType} onChange={(e) => setname(e.target.value)} required />
              </div>
              <div className="item">
                <label htmlFor="assignedLabAssistant">Assigned Lab Assistant</label>
                <input type="text" id="assignedLabAssistant" name="assignedLabAssistant" value={assignedLabAssistant || ""} onChange={(e) => setsup(e.target.value)} required />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" id="btn9" onClick={sendDataToAPI}>UPDATE</button>
        
        
        </form> 
        </div>
    );
}