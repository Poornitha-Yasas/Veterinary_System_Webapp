import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import api from '../../api/client';
import NavBar from './AppointmentsNavBar';
import "../styles/appointment/appointmentForm.css";

export default function EditAppointment(){
    const navigate = useNavigate();
    const {id} = useParams();
    const [name , setName] = useState('');
    const [nic , setNic] = useState();
    const [email , setEmail] = useState('');
    const [contactNo , setContactNo] = useState('');
    const [petName, setPetName] = useState('');
    const [petId, setPetId] = useState('');
    const [petType, setPetType] = useState('');
    const [date, setDate] = useState('');
    const [reasonFrVisit, setReasonFrVisit] = useState('');
    const [availableAppointmentSlot, setAppointmentSlot] = useState('');
    const [doctorId, setDoctorId] = useState('');
    const [doctorName, setDoctorName] = useState('');   
    
    useEffect(()=>{
        api.get(`/appointment/get/${id}`)
        .then((getData)=>{        
            setName(getData.data.appointment.name);
            setNic(getData.data.appointment.nic);
            setEmail(getData.data.appointment.email);
            setContactNo(getData.data.appointment.contactNo);
            setPetName(getData.data.appointment.petName);
            setPetId(getData.data.appointment.petId);
            setPetType(getData.data.appointment.petType);
            setDate(getData.data.appointment.date ? getData.data.appointment.date.split('T')[0] : "");
            setReasonFrVisit(getData.data.appointment.reasonFrVisit);
            setAppointmentSlot(getData.data.appointment.availableAppointmentSlot);
            setDoctorId(getData.data.appointment.doctorId);
            setDoctorName(getData.data.appointment.doctorName);
        })
    },[id])

    return(
        <div className="main-container">
            <NavBar/>
            <div className="body-container clearfix">
                <div className="order-section-one-container ">
                    <div className="order-section-one-left ">
                        <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                            VIEW APPOINTMENTS
                        </h3>
                    </div>
                    <div className="order-section-one-right no-print">
                        <button type="button" id="report-button" className="btn btn-outline-info btn-sm" onClick={() => window.print()}>
                            <i className="fa-sharp fa-solid fa-print"></i>&nbsp;Print Appointment
                        </button>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7 mx-auto">
                            <div className="card mt-2 mx-auto p-4 bg-light">
                                <div className="card-body bg-light">
                                    <div className="container">
                                        <form>
                                            <div className="controls">
                                                <div className="row">
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="name">Name</label>
                                                            <input type="text" value={name} name="OwnerName" className='form-control' placeholder="Owner Name" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="nic">NIC</label>
                                                            <input type="text" value={nic || ""} name="OwnerNic" className="form-control" placeholder="Owner NIC" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="email">Email</label>
                                                            <input type="text" value={email} name="OwnerEmail" className='form-control' placeholder="Owner Email" readOnly/>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className='col-md-4'>
                                                        <div className="form-group">
                                                            <label htmlFor="contactNo">Contact No</label>
                                                            <input type="text" value={contactNo} name="OwnerContactNo" className="form-control" placeholder="Contact No" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="petName">Pet Name</label>
                                                            <input type="text" value={petName} name="petName" className="form-control" placeholder="Pet Name" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="petId">Pet ID</label>
                                                            <input type="text" value={petId} name="petId" className="form-control" placeholder="Pet Id" readOnly/>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="petType">Pet Type</label>
                                                            <input type="text" value={petType} name="petType" className="form-control" placeholder="Pet Type" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="date">Appointment Date</label>
                                                            <input type="text" value={date} name="date" className="form-control" placeholder="Date" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="reasonFrVisit">Reason For Visit</label>
                                                            <input type="text" value={reasonFrVisit} name="reasonForVisit" className="form-control" placeholder="Reason For Visit" readOnly/>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="availableAppointmentSlot">Appointment Slot</label>
                                                            <input type="text" value={availableAppointmentSlot} name="appointmentSlot" className="form-control" placeholder="Appointment Slot" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <div className="form-group">
                                                            <label htmlFor="doctorId">Doctor ID</label>
                                                            <input type="text" value={doctorId} name="doctorId" className="form-control" placeholder="Doctor ID" readOnly/>
                                                        </div>
                                                    </div>
                                                    <div className='col-md-4'>
                                                        <div className="form-group">
                                                            <label htmlFor="doctorName">Doctor Name</label>
                                                            <input type="text" value={doctorName} name="doctorName" className="form-control" placeholder="Doctor Name" readOnly/>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-md-12">
                                                        <button type="button" onClick={() => navigate("/all")} style={{textDecoration:'none'}} id="submit-btn" className="btn btn-success btn-send pt-2 btn-block">BACK</button>
                                                    </div>
                                                </div>
                                            </div>              
                                        </form>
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