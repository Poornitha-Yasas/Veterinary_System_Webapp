import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import NavBar from "./PrescriptionNavBar";
import TablePagination, { usePagination } from "../common/TablePagination";
import "../styles/navBar.css";
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";
import "../styles/prescription/stylePrescription.css"


export default function Doc() {
    const [Prescription, setPrescription] = useState([]);

    const {petid} = useParams();

    useEffect(() => {
      api.get(`/prescriptions/prescription/get/${petid}`)
        .then((res) => {
          setPrescription(res.data.prescription || []);
        })
        .catch((err) => {
          toast.error(err.message || "Failed to load prescriptions");
        });
    }, [petid]);

    const deleteData = async (item) => {
      const ok = await confirmDialog({
        title: "Delete Prescription",
        message: "Remove this prescription record permanently?",
        confirmText: "Delete",
      });
      if (!ok) return;
      api
        .delete(`/prescriptions/prescription/delete/${item._id}`)
        .then(() => {
          setPrescription((prev) => prev.filter((p) => p._id !== item._id));
          toast.success("Prescription deleted");
        })
        .catch(() => {
          toast.error("Failed to delete prescription");
        });
    };

  
      const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
        usePagination(Prescription, 7);

  return (
    <div className="main-container">

        <NavBar />
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3>
                        PET PRESCRIPTIONS
                    </h3>
                </div>
                <div className="order-section-one-right">
                    <Link to={"/Newprescription/"+petid} style={{textDecoration:'none'}}>
                      <button type="button" id="report-button" className="btn btn-success btn-sm">
                        + Add New Prescription
                      </button>
                    </Link>
                </div>
            </div>

            <div className="order-section-two-container">   
             
                <table className="table">
                    <thead id="app-table">

                        <tr >

                    
                            <th className="order-table-header-col-1" scope="col">#</th>      
                            <th className="order-table-header-col-1" scope="col">Date</th>                            
                            <th className="order-table-header-col-1" scope="col">Advice</th>
                            <th className="order-table-header-col-1" scope="col">Medicine</th>
                            <th className="order-table-header-col-1" scope="col">Action</th>
                            
                        </tr>

                    </thead>

                    <tbody>
                    {pageItems.map((e, index) =>(
                       
                            <tr className="order-table-row" key={e._id}>

                           <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                           
                           
                            
                            <td className="order-table-col-1">{e.date ? e.date.split('T')[0] : ""}</td>
                            <td className="order-table-col-1">{e.advicegiven}</td>
                            <td className="order-table-col-1">{e.medicine}</td>
                       
                            <td id="action-button">
                              <Link to={"/DocViewPrescription/"+petid+"/"+e._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-primary btn-sm" >
                                    <i className="fas fa-edit" ></i>&nbsp;Edit
                                </button>
                              </Link>
                              <button type="button" id="table-button" className="btn btn-outline-danger btn-sm" onClick={() => {deleteData(e)}}>
                                  <i className="fas fa-trash-alt"></i>&nbsp;Delete
                              </button>
                              <Link to={"/GivePrescrption/"+petid+"/"+e._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-info btn-sm" >
                                    <i className="fas fa-print" ></i>&nbsp;Print
                                </button>
                              </Link>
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