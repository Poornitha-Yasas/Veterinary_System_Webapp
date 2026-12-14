import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from './LabsNavBar';
import TablePagination, { usePagination } from "../common/TablePagination";


export default function Reservation() {
  const [reservation, setReservation] = useState([]);
 // const [SearchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    api.get("/reservation/reservation")
      .then((res) => {
        setReservation(res.data.existingReservation || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load reservations");
      });
  }, []);
  
  const [serQuary,setSerQuary]=useState("");

  function searchAppointment(event){
        
        setSerQuary(event.target.value);

  }

  const filteredReservations = (reservation || []).filter((item) =>
    (item.petOwner || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (item.petName || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (item.testType || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredReservations, 7);

  const deleteData = async (item) => {
    const ok = await confirmDialog({
      title: "Delete Reservation",
      message: `Remove lab reservation for ${item.petName} (${item.testType})?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/reservation/delete/${item._id}`)
      .then(() => {
        setReservation((prev) => prev.filter((r) => r._id !== item._id));
        toast.success("Reservation deleted");
      })
      .catch(() => {
        toast.error("Failed to delete reservation");
      });
  };

  return (
    <div className="main-container">

        <NavBar />
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        ALL RESERVATIONS
                    </h3>
                </div>
                <div className="order-section-one-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <input onChange={searchAppointment} type="search" placeholder="Search" className="search-box" />
                    <Link to="/LabReport" style={{ textDecoration: "none" }}>
                      <button type="button" id="report-button" className="btn btn-outline-info btn-sm">
                        <i className="fa-sharp fa-solid fa-print"></i>&nbsp;Print Report
                      </button>
                    </Link>
                </div>
            </div>
     
            <div className="order-section-two-container">     
                <table className="table">
                    <thead id="app-table">

                        <tr id="res">

                            <th className="order-table-header-col-1" scope="col">#</th>
                            <th className="order-table-header-col-1" scope="col">Pet Name</th>
                            <th className="order-table-header-col-1" scope="col">Owner</th>
                            <th className="order-table-header-col-1" scope="col">Doctor</th>
                            <th className="order-table-header-col-1" scope="col">Test</th>
                            <th className="order-table-header-col-1" scope="col">Lab</th>
                            <th className="order-table-header-col-1" scope="col">Date</th>
                            <th className="order-table-header-col-1" scope="col">Time</th>
                            <th className="order-table-header-col-1" scope="col">Contact No</th>
                            <th className="order-table-header-col-1" scope="col">Actions</th>
                         
              
                        </tr>

                    </thead>

                    <tbody id="resbody">
                    {pageItems.map((reservation, index) =>(
                        <tr className="order-table-row" key = {reservation._id}>

                            <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                         
                            <td className="order-table-col-1">{reservation.petName}</td>
                            <td className="order-table-col-1">{reservation.petOwner}</td>
                            <td className="order-table-col-1">{reservation.doctor}</td>
                            <td className="order-table-col-1">{reservation.testType}</td>
                            <td className="order-table-col-1">{reservation.lab}</td>
                            <td className="order-table-col-1">{reservation.date}</td>
                            <td className="order-table-col-1">{reservation.time}</td>
                            <td className="order-table-col-1">{reservation.ownerContact}</td>
            
                            <td id="action-button">
                              <Link to={"/EditReservation/"+reservation._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-primary btn-sm" >
                                    <i className="fas fa-edit" ></i>&nbsp;Edit
                                </button>
                              </Link>
                              <button type="button" id="table-button" className="btn btn-outline-danger btn-sm" onClick={() => {deleteData(reservation)}}>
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