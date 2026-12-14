import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
// import "../CSS/style.css";
import NavBar from './StaffNav';
import TablePagination, { usePagination } from "../common/TablePagination";


export default function DocView() {
  const [Doctor, setDoctor] = useState([]);

  
  useEffect(() => {
    api.get("/doctors/doctor/")
      .then((res) => {
        setDoctor(res.data.existingPosts || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load doctors");
      });
  }, []);

  const deleteData = async (doc) => {
    const ok = await confirmDialog({
      title: "Delete Doctor",
      message: `Remove ${doc.docName} from the doctors roster?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/doctors/doctor/delete/${doc._id}`)
      .then(() => {
        setDoctor((prev) => prev.filter((item) => item._id !== doc._id));
        toast.success("Doctor removed");
      })
      .catch(() => {
        toast.error("Failed to remove doctor");
      });
  };
  
  const [serQuary,setSerQuary]=useState("");

  function searchDoc(event){
        setSerQuary(event.target.value);
  }

  const filteredDoctors = (Doctor || []).filter((d) =>
    (d.docName || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (d.specialization || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredDoctors, 7);
  
  return (
    <div className="main-container">

         <NavBar /> 
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        ALL DOCTOR DETAILS
                    </h3>
                </div>
                <div className="order-section-one-right">
                    <input type="search" placeholder="Search Name" className="search-box" onChange={searchDoc}/>
                </div>
            </div>
     
            <div className="order-section-two-container">     
                <table className="table">
                    <thead id="app-table">

                        <tr >
                            <th className="order-table-header-col-1" scope="col">#</th>
                            <th className="order-table-header-col-1" scope="col">DOCTOR NAME</th>
                            <th className="order-table-header-col-1" scope="col">DOCTOR ID</th>
                            <th className="order-table-header-col-1" scope="col">AGE</th>
                            <th className="order-table-header-col-1" scope="col">SPECIALIZATION</th>
                            <th className="order-table-header-col-1" scope="col">EXPERIENCE</th>
                            <th className="order-table-header-col-1" scope="col">SALARY</th>
                            <th className="order-table-header-col-1" scope="col">ACTION</th>
                           

                        </tr>

                    </thead>

                    <tbody>
                    {pageItems.map((Doctor, index) =>(
                        <tr className="order-table-row" key = {Doctor._id}>

                            <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>                          
                            <td className="order-table-col-1">{Doctor.docName}</td>
                            <td className="order-table-col-1">{Doctor.docID}</td>
                            <td className="order-table-col-1">{Doctor.age}</td>
                            <td className="order-table-col-1">{Doctor.specialization}</td>
                            <td className="order-table-col-1">{Doctor.experience}</td>
                            <td className="order-table-col-1">{Doctor.salary}</td>
                            
                            <td id="action-button">
                              <Link to={"/Updatedoc/"+ Doctor._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-primary btn-sm" >
                                    <i className="fas fa-edit" ></i>&nbsp;Edit
                                </button>
                              </Link>
                              <button type="button" id="table-button" className="btn btn-outline-danger btn-sm" onClick={() => {deleteData(Doctor)}}>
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
            {/* <a className="b11" href="/AddDocter"><button type="button" class="btn btn-outline-success"> ADD DOCTOR</button></a> */}
        </div>
    </div>

    );
    
 }