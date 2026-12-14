import React from 'react';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
//  import "../CSS/style.css";
import NavBar from './StaffNav';
import "../styles/ranugi_css/AddNurse.css"


export default class AddNurse extends React.Component{
  constructor(props){
    super(props);
    this.state={
    nurseName:"",
    nId:"",
    nAge:"",
    workEx:"",
    gender:"",
    nSalary:""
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
    
    const{nurseName,nId,nAge,workEx,gender,nSalary}=this.state;
    
    const data={
      nurseName:nurseName,
      nId:nId,
      nAge:nAge,
      workEx:workEx,
      gender:gender,
      nSalary:nSalary
    }
    
    console.log(data)
    
        api.post("/nurses/nurse/save",data).then((res)=>{
          if(res.data.success){
            this.setState({
              nurseName:"", nId:"", nAge:"", workEx:"", gender:"", nSalary:""
            })
            toast.success("Nurse added successfully");
          }
        }).catch(() => toast.error("Failed to add nurse"))
    
      
      }
  render(){
    return(
      <div className="main-container">
        <NavBar/> 
          
          <form className="add-nurse-form"> 
            <div className="title_addnur">
              <h2>Add Nurse Details </h2>
            </div>
            <div className="half">
              <div className="item">
                <label htmlFor="nurseName">Nurse Name</label>
                <input className="nurse" type="text" name="nurseName" id="nurseName" value={this.state.nurseName} onChange={this.handleInputChange} required />
              </div>
              <div className="item">
                <label htmlFor="nId">Nurse ID</label>
                <input className="nurse" type="text" id="nId" name="nId" value={this.state.nId} onChange={this.handleInputChange} required />
              </div>
            </div>
            <div className="half">
              <div className="item">
                <label htmlFor="nAge">Nurse Age</label>
                <input className="nurse" type="text" id="nAge" name="nAge" value={this.state.nAge} onChange={this.handleInputChange} required />
              </div>
              <div className="item">
                <label htmlFor="workEx">Work Experience</label>
                <input className="nurse" type="text" id="workEx" name="workEx" value={this.state.workEx} onChange={this.handleInputChange} required />
              </div>
            </div>
            <div className="half">
              <div className="item">
                <label htmlFor="gender">Gender</label>
                <input className="nurse" type="text" id="gender" name="gender" value={this.state.gender} onChange={this.handleInputChange} required />
              </div>
              <div className="item">
                <label htmlFor="nSalary">Nurse Salary</label>
                <input className="nurse" type="text" id="nSalary" name="nSalary" value={this.state.nSalary} onChange={this.handleInputChange} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" id="btn9" onClick={this.onSubmit}>ADD NURSE</button>
        
        
        </form>     
       
   

                   </div>
                   

        )
    }

}