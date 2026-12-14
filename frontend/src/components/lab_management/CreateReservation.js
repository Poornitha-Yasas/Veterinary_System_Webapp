import React, { Component } from "react";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import NavBar from './LabsNavBar';
// import "../components/styles/common.css";
// import "../components/styles/header.css";
import "../styles/navBar.css";
// import "../components/styles/retrieveTable.css"
import "../styles/abhiseka_css/createreservation.css";

export default class CreateReservation extends Component{


    constructor(props){
        super(props);
        this.state={
            petName:"",
            petOwner:"",
            doctor:"",
            testType:"",
            lab:"",
            date:"",
            time:"",
            ownerContact:""
        }
    }







    

    handleInputChange = (e) =>{
        const {name,value} = e.target;

        this.setState({
            ...this.state,
            [name]:value
        })
    }

    onSubmit = (e) =>{
        e.preventDefault();

        const {petName,petOwner,doctor,testType,lab,date,time,ownerContact} = this.state;

        if (petName.trim().length === 0) {
            toast.error("Pet name cannot be empty");
          } else if(petOwner.trim().length===0){
            toast.error("Pet Owner name cannot be empty");
          } else if(doctor.trim().length===0){
            toast.error("Doctor cannot be empty");
          } else if(testType.trim().length===0){
            toast.error("Test Type cannot be empty");
          } else if(lab.trim().length===0){
            toast.error("Laboratory cannot be empty");
          } else if(date.trim().length===0){
            toast.error("Date cannot be empty");
          } else if(time.trim().length===0){
            toast.error("Time cannot be empty");
          } else if(ownerContact.trim().length===0){
            toast.error("Owner Contact no cannot be empty");
          } else {
        const data = {
            petName, petOwner, doctor, testType, lab, date, time, ownerContact
        }

        api.post("/reservation/reservation/save",data).then((res) =>{
            if(res.data.success){
                toast.success("Lab reservation created successfully");
                this.setState({
                    petName:"", petOwner:"", doctor:"", testType:"",
                    lab:"", date:"", time:"", ownerContact:""
                })
            }
        }).catch(() => toast.error("Failed to create reservation"))
    }

    }



    render(){
        return(
            <div className='main-container'>
        <NavBar/>
        
            <div className="card-body bg-light">
            <div className="col-md-8 mt-4 mx-auto">
                <h1 className="text-center">Make New Reservation</h1>
                    <form id="createres" className="createreservation" noValidate>
                    <div className="resfields">
                      <div className="row">
                        <div className="col">
                          <div className="petname">
                            <label>Pet Name</label>
                            <input type="text" className="form-control" name="petName" placeholder="Enter pet name" value={this.state.petName} onChange={this.handleInputChange} />
                          </div>
                        </div>
                        <div className="col">
                          <div className="doctor">
                            <label>Doctor</label>
                            <input type="text" className="form-control" name="doctor" placeholder="Enter doctor" value={this.state.doctor} onChange={this.handleInputChange} />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col">
                          <div className="powner">
                            <label>Owner</label>
                            <input type="text" className="form-control" name="petOwner" placeholder="Enter Pet Owner" value={this.state.petOwner} onChange={this.handleInputChange} />
                          </div>
                        </div>
                        <div className="col">
                          <div className="contactno">
                            <label>Contact No</label>
                            <input type="tel" className="form-control" name="ownerContact" placeholder="0xxx xx xxxx" value={this.state.ownerContact} onChange={this.handleInputChange} />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col">
                          <div className="testtype">
                            <label>Test</label>
                            <input type="text" className="form-control" name="testType" placeholder="Enter test" value={this.state.testType} onChange={this.handleInputChange} />
                          </div>
                        </div>
                        <div className="col">
                          <div className="laboratory">
                            <label>Laboratory</label>
                            <input type="text" className="form-control" name="lab" placeholder="Enter Lab" value={this.state.lab} onChange={this.handleInputChange} />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col">
                          <div className="resdate">
                            <label>Date</label>
                            <input type="Date" className="form-control" name="date" placeholder="Enter date" value={this.state.date} onChange={this.handleInputChange} />
                          </div>
                        </div>
                        <div className="col">
                          <div className="restime">
                            <label>Time</label>
                            <input type="time" className="form-control" name="time" placeholder="Enter time" value={this.state.time} onChange={this.handleInputChange} />
                          </div>
                        </div>
                      </div>

                      <div className="d-grid gap-2 col-5 mx-auto">
                        <button className="btn" type="submit" id="myBtn2" onClick={this.onSubmit}>
                          <i className="far fa-check-square"></i>
                          &nbsp; Create
                        </button>
                      </div>
                    </div>
                    </form>


                 
            </div>
            </div>
            </div>
          

        )
    }
}