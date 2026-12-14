import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import NavBar from "./PrescriptionNavBar";
import { isAdminSession } from "../../utils/auth";
import TablePagination, { usePagination } from "../common/TablePagination";
import "../styles/navBar.css";
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";


export default function Appointments() {
    const [Appoinments, setAppoinments] = useState([]);
   // const [SearchKeyword, setSearchKeyword] = useState("");
   const current = new Date();
    const date = `${current.getFullYear()}-${current.getMonth()+1}-${current.getDate()}`;
    console.log(date);
  
    useEffect(() => {
      const docID = window.localStorage.getItem("docID");
      const url =
        isAdminSession() || !docID
          ? "/appointment/"
          : "/appointment/get/doc/" + docID;

      api
        .get(url)
        .then((res) => {
          setAppoinments(
            res.data.existingAppointments || res.data.appointment || []
          );
        })
        .catch((err) => {
          toast.error(err.message || "Failed to load patient appointments");
        });
    }, []);
    
    const [serQuary,setSerQuary]=useState("");
  
    function searchAppointment(event){
          
          setSerQuary(event.target.value);
  
    }

    const filteredAppointments = (Appoinments || []).filter((appointment) =>
      (appointment.petName || "").toLowerCase().includes(serQuary.toLowerCase()) ||
      (appointment.petType || "").toLowerCase().includes(serQuary.toLowerCase())
    );
    const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
      usePagination(filteredAppointments, 7);
    return (
      <div className="main-container">
  
          <NavBar />
          <div className="body-container clearfix">
  
              <div className="order-section-one-container ">
                  <div className="order-section-one-left ">
                      <h3>
                          PATIENT APPOINTMENTS
                      </h3>
                      
                  </div>
                  <div className="order-section-one-right">
                      <input onChange={searchAppointment} type="search" placeholder="Search pet name or type" className="search-box" />
                  </div>
              </div>
       
              <div className="order-section-two-container">     
                  <table className="table">
                      <thead id="app-table">
  
                          <tr className="abc" >
                              <th className="order-table-header-col-1" scope="col">#</th>
                              <th className="order-table-header-col-1" scope="col">Pet Name</th>
                              <th className="order-table-header-col-1" scope="col">Pet Type</th>
                              <th className="order-table-header-col-1" scope="col">Reason for Visit</th>
                              <th className="order-table-header-col-1" scope="col">Time Slot</th>
                              <th className="order-table-header-col-1" scope="col">Action</th>
                          </tr>
  
                      </thead>
  
                      <tbody>
                      {pageItems.map((appointment, index) =>(
                          <tr className="order-table-row" key={appointment._id}>
                              <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                              <td className="order-table-col-1">{appointment.petName}</td>
                              <td className="order-table-col-1">{appointment.petType}</td>
                              <td className="order-table-col-1">{appointment.reasonFrVisit}</td>
                              <td className="order-table-col-1">{appointment.availableAppointmentSlot}</td>
  
                              <td id="action-button">
                              <Link to={"/AllPrescription/" + appointment.petId} id="table-button" className="btn btn-outline-primary btn-sm">View Prescriptions</Link>
                                 
                              </td>
  
                          </tr>
                      ))}
                      </tbody>
                  </table>
              </div>
              <TablePagination
                page={page}
                totalPages={totalPages}
                totalItems={totalItems}
                pageSize={pageSize}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
              />
          </div>
      </div>
  
      );
  }