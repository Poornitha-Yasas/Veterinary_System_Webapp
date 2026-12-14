import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from './LabsNavBar';
import "../styles/abhiseka_css/labs.css";
import TablePagination, { usePagination } from "../common/TablePagination";
// import lab from "../../../Backend/models/lab";


export default function Labs() {
  const [lab, setLabs] = useState([]);
 // const [SearchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    api.get("/lab/labs")
      .then((res) => {
        setLabs(res.data.existingLabs || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load laboratories");
      });
  }, []);
  
  const [serQuary,setSerQuary]=useState("");

  function searchLabs(event){
        
        setSerQuary(event.target.value);

  }

  const filteredLabs = (lab || []).filter((labs) =>
    (labs.labType || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (labs.assignedLabAssistant || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredLabs, 7);

  const deleteData = async (labs) => {
    const ok = await confirmDialog({
      title: "Delete Laboratory",
      message: `Remove ${labs.labType} from laboratories?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/lab/delete/${labs._id}`)
      .then(() => {
        setLabs((prev) => prev.filter((item) => item._id !== labs._id));
        toast.success("Laboratory deleted");
      })
      .catch(() => {
        toast.error("Failed to delete laboratory");
      });
  };

  return (
    <div className="main-container">

        <NavBar />
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                        ALL LABORATORIES
                    </h3>
                </div>
                <div className="order-section-one-right">
                    <input onChange={searchLabs} type="search" placeholder="Search" className="search-box" />
                </div>
            </div>
     
            <div className="order-section-two-container">     
                <table className="table">
                    <thead id="app-table">

                        <tr id="labhead">

                            <th className="order-table-header-col-1" scope="col">#</th>
                            <th className="order-table-header-col-1" scope="col">Lab Type</th>
                            <th className="order-table-header-col-1" scope="col">Lab Assistant</th>
                            <th className="order-table-header-col-1" scope="col">Actions</th>
                         
              
                        </tr>

                    </thead>

                    <tbody id="labbody">
                    {pageItems.map((labs, index) =>(
                        <tr className="order-table-row" key = {labs._id}>

                            <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                         
                            <td className="order-table-col-1">{labs.labType}</td>
                            <td className="order-table-col-1">{labs.assignedLabAssistant}</td>
                            
            
                            <td id="action-button">
                              <Link to={"/EditLab/"+labs._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-primary btn-sm" >
                                    <i className="fas fa-edit" ></i>&nbsp;Edit
                                </button>
                              </Link>
                              <button type="button" id="table-button" className="btn btn-outline-danger btn-sm" onClick={() => {deleteData(labs)}}>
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
