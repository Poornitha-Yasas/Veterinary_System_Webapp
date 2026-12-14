import React, { useState, useEffect } from "react";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import NavBar from "./PetNavBar";
import TablePagination, { usePagination } from "../common/TablePagination";
import "../styles/navBar.css";
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";
import "../styles/pavani_css/ViewInquiries.css";


export default function Pet() {
    
    const [post, setprofile] = useState([]);

    useEffect(() => {
      api.get("/inquiry/inquiries/")
        .then((res) => {
          setprofile(res.data.existingPosts || []);
        })
        .catch((err) => {
          toast.error(err.message || "Failed to load inquiries");
        });
    }, []);

    const deleteData = async (item) => {
      const ok = await confirmDialog({
        title: "Delete Inquiry",
        message: `Remove inquiry from ${item.o_name}?`,
        confirmText: "Delete",
      });
      if (!ok) return;
      api
        .delete(`/inquiry/inquiries/delete/${item._id}`)
        .then(() => {
          setprofile((prev) => prev.filter((p) => p._id !== item._id));
          toast.success("Inquiry deleted");
        })
        .catch(() => {
          toast.error("Failed to delete inquiry");
        });
    };
      const [serQuary,setSerQuary]=useState("");

  function searchinquiry(event){
        
        setSerQuary(event.target.value);

  }

  const filteredInquiries = (post || []).filter((p) =>
    (p.o_name || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (p.inquiry || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredInquiries, 7);

  
  return (
    <div className="main-container">

        <NavBar />
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                       INQUIRIES
                    </h3>
                </div>
                
                <div className="order-section-one-right">
                    <input onChange={searchinquiry} type="search" placeholder="Search" className="search-box" />
                </div>
                
                
            </div>

            <div className="order-section-two-container">   
             
                <table className="table">
                    <thead id="app-table">

                        <tr id="inq">

                           <th className="order-table-header-col-1" scope="col">#</th>
                            <th className="order-table-header-col-1" scope="col">Owner ID</th>
                            <th className="order-table-header-col-1" scope="col">Pet Owner Name</th>
                            <th className="order-table-header-col-1" scope="col">Email</th>
                            <th className="order-table-header-col-1" scope="col">Inquiry</th>
                            <th className="order-table-header-col-1" scope="col">Action</th>
                          
                            
                        </tr>

                    </thead>

                    <tbody>
                    {pageItems.map((post, index) =>(
                       
                            <tr className="order-table-row" key={post._id}>
                              
                           <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                           
                           
                            <td className="order-table-col-1">{post.ownerid || post._id}</td>

                            <td className="order-table-col-1">
                              {post.o_name}
                            </td>
                            <td className="order-table-col-1">
                              <a href={"mailto:" + post.e_address}>
                                {post.e_address}
                              </a>
                            </td>
                            <td className="order-table-col-1">{post.inquiry}</td>

                            <td id="action-button">
                              <button type="button" id="table-button" className="btn btn-outline-danger btn-sm" onClick={() => {deleteData(post)}}>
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
