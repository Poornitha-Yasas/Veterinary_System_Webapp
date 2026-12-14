import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from './AppointmentsNavBar';
import TablePagination, { usePagination } from "../common/TablePagination";


export default function DailyAppointments() {
    
  const [Appoinments, setAppoinments] = useState([]);

  const [serQuary,setSerQuary]=useState("Vaccination");

 // const [SearchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    api.get("/appointment/")
      .then((res) => {
        setAppoinments(res.data.existingAppointments || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load vaccinations");
      });
  }, []);

  const filteredAppointments = Appoinments.filter((appointment) =>
    (appointment.reasonFrVisit || "").includes(serQuary)
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredAppointments, 7);

  return (
    <div className="main-container">

        <NavBar />
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        VACCINATIONS
                    </h3>
                </div>
                <div className="order-section-one-right">
                  <Link to="/AppointmentReport" style={{ textDecoration: "none" }}>
                    <button type="button" id="report-button" className="btn btn-outline-info btn-sm">
                        <i className="fa-sharp fa-solid fa-download"></i>&nbsp;Print Report
                    </button>
                  </Link>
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

                        </tr>

                    </thead>

                    <tbody>
                    {pageItems.map((appointment, index) =>(
                        <tr className="order-table-row" key = {appointment._id}>

                            <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                            
                            <td className="order-table-col-1">{appointment.name}</td>
                            <td className="order-table-col-1">{appointment.nic}</td>
                            <td className="order-table-col-1">{appointment.contactNo}</td>
                            <td className="order-table-col-1">{appointment.petName}</td>
                            <td className="order-table-col-1">{appointment.petId}</td>
                            <td className="order-table-col-1">{appointment.petType}</td>
                            <td className="order-table-col-1">{appointment.date ? appointment.date.split('T')[0] : ""}</td>
                            <td className="order-table-col-1">{appointment.reasonFrVisit}</td>
                            <td className="order-table-col-1">{appointment.availableAppointmentSlot}</td>
                            <td className="order-table-col-1">{appointment.doctorName}</td>
                            {/* <td id="action-button">
                              <a href="#">
                                <button id="table-button" className="btn btn-outline-info btn-sm" onClick={() => {deleteData(appointment)}}>
                                    <i className="fa-solid fa-check"></i>&nbsp;Check In
                                </button>
                              </a>
                            </td> */}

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