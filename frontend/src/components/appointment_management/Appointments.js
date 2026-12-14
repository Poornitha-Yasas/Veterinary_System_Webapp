import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from './AppointmentsNavBar';
import TablePagination, { usePagination } from "../common/TablePagination";


export default function Appointments() {
  const [Appoinments, setAppoinments] = useState([]);
  const [serQuary,setSerQuary]=useState("");

 // const [SearchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    api.get("/appointment/")
      .then((res) => {
        setAppoinments(res.data.existingAppointments || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load appointments");
      });
  }, []);
  
  function searchAppointment(event){
        
    setSerQuary(event.target.value);

  }

  const filteredAppointments = Appoinments.filter((appointment) =>
    (appointment.nic || "").includes(serQuary) ||
    (appointment._id || "").includes(serQuary) ||
    (appointment.name || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (appointment.petName || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredAppointments, 7);

  const deleteData = async (appointment) => {
    const ok = await confirmDialog({
      title: "Delete Appointment",
      message: `Remove appointment for ${appointment.petName} (${appointment.name})?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/appointment/delete/${appointment._id}`)
      .then(() => {
        setAppoinments((prev) => prev.filter((item) => item._id !== appointment._id));
        toast.success("Appointment deleted");
      })
      .catch(() => {
        toast.error("Failed to delete appointment");
      });
  };

  return (
    <div className="main-container">

        <NavBar />
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        ALL APPOINTMENTS
                    </h3>
                </div>
                <div className="order-section-one-right">
                    <input onChange={searchAppointment} type="search" placeholder="Search" className="search-box" />
                </div>
            </div>
     
            <div className="order-section-two-container">     
                <table className="table">
                    <thead id="app-table">

                        <tr >

                            <th className="order-table-header-col-1" scope="col">#</th>
                            
                            <th className="order-table-header-col-1" scope="col">Name</th>
                            <th className="order-table-header-col-1" scope="col">NIC</th>
                            <th className="order-table-header-col-1" scope="col">ContactNo</th>
                            <th className="order-table-header-col-1" scope="col">Pet Name</th>
                            <th className="order-table-header-col-1" scope="col">Pet ID</th>
                            <th className="order-table-header-col-1" scope="col">Pet Type</th>
                            <th className="order-table-header-col-1" scope="col">Date</th>
                            <th className="order-table-header-col-1" scope="col">Reason For Visit</th>
                            <th className="order-table-header-col-1" scope="col">Appointment Time</th>
                            <th className="order-table-header-col-1" scope="col">Doctor Name</th>
                            <th className="order-table-header-col-1" scope="col">Action</th>

                        </tr>

                    </thead>

                    <tbody>
                    {pageItems.map((appointment, index) =>(
                        <tr className="order-table-row" key = {appointment._id}>

                            <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                            
                            <td className="order-table-col-1">
                                <Link to={'/appointmentDetails/'+appointment._id} style={{textDecoration:'none'}}>
                                {appointment.name}
                                </Link>
                            </td>
                            <td className="order-table-col-1">{appointment.nic}</td>
                            <td className="order-table-col-1">{appointment.contactNo}</td>
                            <td className="order-table-col-1">{appointment.petName}</td>
                            <td className="order-table-col-1">{appointment.petId}</td>
                            <td className="order-table-col-1">{appointment.petType}</td>
                            <td className="order-table-col-1">{appointment.date ? appointment.date.split('T')[0] : ""}</td>
                            <td className="order-table-col-1">{appointment.reasonFrVisit}</td>
                            <td className="order-table-col-1">{appointment.availableAppointmentSlot}</td>
                            <td className="order-table-col-1">{appointment.doctorName}</td>
                            <td id="action-button">
                              <Link to={"/updateAppointment/"+appointment._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-primary btn-sm" >
                                    <i className="fas fa-edit" ></i>&nbsp;Edit
                                </button>
                              </Link>
                              <button type="button" id="table-button" className="btn btn-outline-danger btn-sm" onClick={() => {deleteData(appointment)}}>
                                  <i className="fas fa-trash-alt"></i>&nbsp;Delete
                              </button>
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