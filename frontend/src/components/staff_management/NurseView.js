import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
 import "../styles/header.css";
 import "../styles/common.css";
 import "../styles/retrieveTable.css";
 //import "../css/style.css";
 //cd ..
 import NavBar from './StaffNav';
 import TablePagination, { usePagination } from "../common/TablePagination";


export default function NursView() {
  const [nurse, setnurse] = useState([]);

  
  useEffect(() => {
    api.get("/nurses/nurse/")
      .then((res) => {
        setnurse(res.data.existingPosts || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load nurses");
      });
  }, []);

  const deleteData = async (item) => {
    const ok = await confirmDialog({
      title: "Delete Nurse",
      message: `Remove ${item.nurseName} from the nurses roster?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/nurses/nurse/delete/${item._id}`)
      .then(() => {
        setnurse((prev) => prev.filter((n) => n._id !== item._id));
        toast.success("Nurse removed");
      })
      .catch(() => {
        toast.error("Failed to remove nurse");
      });
  };

  const [serQuary,setSerQuary]=useState("");

  function searchNurse(event){
        setSerQuary(event.target.value);
  }

  const filteredNurses = (nurse || []).filter((n) =>
    (n.nurseName || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (n.nId || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredNurses, 7);
  
  
  return (
    <div className="main-container">

         <NavBar /> 
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        ALL NURSE DETAILS
                    </h3>
                </div>
                <div className="order-section-one-right">
                    <input type="search" placeholder="Search Nurse Name" className="search-box" onChange={searchNurse}/>
                </div>
            </div>
     
            <div className="order-section-two-container">     
                <table className="table">
                    <thead id="app-table">

                        <tr >
                            <th className="order-table-header-col-1" scope="col">#</th>
                            <th className="order-table-header-col-1" scope="col">NURSE NAME</th>
                            <th className="order-table-header-col-1" scope="col">NURSE ID</th>
                            <th className="order-table-header-col-1" scope="col">AGE</th>
                            <th className="order-table-header-col-1" scope="col">WORK EXPERIENCE</th>
                            <th className="order-table-header-col-1" scope="col">GENDER</th>
                            <th className="order-table-header-col-1" scope="col">SALARY</th>
                            <th className="order-table-header-col-1" scope="col">ACTION</th>
                           

                        </tr>

                    </thead>

                    <tbody>
                    {pageItems.map((nurse, index) =>(
                        <tr className="order-table-row" key = {nurse._id}>

                            <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>                          
                            <td className="order-table-col-1">{nurse.nurseName}</td>
                            <td className="order-table-col-1">{nurse.nId}</td>
                            <td className="order-table-col-1">{nurse.nAge}</td>
                            <td className="order-table-col-1">{nurse.workEx}</td>
                            <td className="order-table-col-1">{nurse.gender}</td>
                            <td className="order-table-col-1">{nurse.nSalary}</td>
                            
                            <td id="action-button">
                              <Link to={"/UpdateNurse/"+ nurse._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-primary btn-sm" >
                                    <i className="fas fa-edit" ></i>&nbsp;Edit
                                </button>
                              </Link>
                              <button type="button" id="table-button" className="btn btn-outline-danger btn-sm" onClick={() => {deleteData(nurse)}}>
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
            {/* <a className="b11" href="/AddNurse"><button type="button" class="btn btn-outline-success"> ADD NURSE</button></a> */}
        </div>
    </div>

    );
    
 }