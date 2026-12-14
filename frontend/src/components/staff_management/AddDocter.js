import React from 'react';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
 import "../styles/header.css";
 import "../styles/common.css";
 import "../styles/retrieveTable.css";
//  import "../CSS/style.css";
 import NavBar from './StaffNav';
 import "../styles/ranugi_css/AddDocter.css";
   

 


export default class AddDocter extends React.Component{
    constructor(props){
        super(props);
        this.state={
            docName:"",
            docID:"",
            age:"",
            specialization:"",
            experience:"",
            salary:"",
            password:"",
        }
      }
      handleInputChange= (e) =>{
        const {name,value}=e.target;
    
        this.setState({
          ...this.state,
          [name]:value
        })
      }
      
      onSubmit=(e)=>{
        e.preventDefault();
    
        const{docName,docID,age,specialization,experience,salary,password}=this.state;
    
        const data={
            docName:docName,
            docID:docID,
            age:age,
            specialization:specialization,
            experience:experience,
            salary:salary,
            password:password
         
        }
    
        console.log(data)
    
        api.post("/doctors/doctor/save",data).then((res)=>{
          if(res.status === 201 || res.data.success || res.data.message){
            this.setState({
              docName:"", docID:"", age:"", specialization:"",
              experience:"", salary:"", password:""
            })
            toast.success("Doctor added successfully");
          }
        }).catch((err)=>{
          toast.error(err?.response?.data?.message || "Failed to add doctor");
        })
    
      
      }
      render(){
        return(
          <div className="main-container">
             <NavBar/>     
         
       <form className="add-doctor-container"> 
       <div className="title_add">
              <h2>Add Doctor Details </h2>
            </div>
            <div className="Dochalf">
              <div className="Docitem">
                <label htmlFor="docName">Doctor Name</label>
                <input className="doctor" type="text" name="docName" id="docName" value={this.state.docName} onChange={this.handleInputChange} required />
              </div>
              <div className="Docitem">
                <label htmlFor="docID">Doctor ID</label>
                <input className="doctor" type="number" id="docID" name="docID" value={this.state.docID} onChange={this.handleInputChange} required />
              </div>
            </div>
            <div className="Dochalf">
              <div className="Docitem">
                <label htmlFor="age">Age</label>
                <input className="doctor" type="number" id="age" name="age" value={this.state.age} onChange={this.handleInputChange} required />
              </div>
              <div className="Docitem">
                <label htmlFor="specialization">Specialization</label>
                <input className="doctor" type="text" id="specialization" name="specialization" value={this.state.specialization} onChange={this.handleInputChange} required />
              </div>
            </div>
            <div className="Dochalf">
              <div className="Docitem">
                <label htmlFor="experience">Experience (Years)</label>
                <input className="doctor" type="number" id="experience" name="experience" value={this.state.experience} onChange={this.handleInputChange} required />
              </div>
              <div className="Docitem">
                <label htmlFor="salary">Salary</label>
                <input className="doctor" type="number" id="salary" name="salary" value={this.state.salary} onChange={this.handleInputChange} required />
              </div>
              <div className="Docitem">
                <label htmlFor="password">Password</label>
                <input className="doctor" type="text" id="password" name="password" value={this.state.password} onChange={this.handleInputChange} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" id="btn9" onClick={this.onSubmit}>ADD DOCTOR</button>
             
        
         </form> 
         
             
       
   

                   </div>
                   

        )


    }



}