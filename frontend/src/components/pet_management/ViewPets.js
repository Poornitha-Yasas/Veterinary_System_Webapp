import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import NavBar from "./PetNavBar";
import TablePagination, { usePagination } from "../common/TablePagination";
import "../styles/navBar.css";
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";


export default function Pet() {
    
    const [post, setprofile] = useState([]);

    useEffect(() => {
      api.get("/profile/profiles/")
        .then((res) => {
          setprofile(res.data.existingPosts || []);
        })
        .catch((err) => {
          toast.error(err.message || "Failed to load pet profiles");
        });
    }, []);

    const deleteData = async (item) => {
      const ok = await confirmDialog({
        title: "Delete Pet Profile",
        message: `Remove pet profile for ${item.pet_name} (Owner: ${item.pet_owner_name})?`,
        confirmText: "Delete",
      });
      if (!ok) return;
      api
        .delete(`/profile/profiles/delete/${item._id}`)
        .then(() => {
          setprofile((prev) => prev.filter((p) => p._id !== item._id));
          toast.success("Pet profile deleted");
        })
        .catch(() => {
          toast.error("Failed to delete pet profile");
        });
    };
      const [serQuary,setSerQuary]=useState("");

  function searchProfile(event){
        
        setSerQuary(event.target.value);

  }

  const filteredPosts = (post || []).filter((p) =>
    (p.pet_owner_name || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (p.pet_name || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredPosts, 7);

  
  return (
    <div className="main-container">

        <NavBar />
        <div className="body-container clearfix">

            <div className="order-section-one-container ">
                <div className="order-section-one-left ">
                    <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
                       PET PROFILES
                    </h3>
                </div>
                
                <div className="order-section-one-right">
                    <input onChange={searchProfile} type="search" placeholder="Search" className="search-box" />
                </div>
                
                
            </div>

            <div className="order-section-two-container">   
             
                <table className="table">
                    <thead id="app-table">

                        <tr id="petT">

                           <th className="order-table-header-col-1" scope="col">#</th>
                            
                            <th className="order-table-header-col-1" scope="col">Pet Owner Name</th>
                            <th className="order-table-header-col-1" scope="col">Pet Name</th>
                            <th className="order-table-header-col-1" scope="col">Pet Type</th>
                            <th className="order-table-header-col-1" scope="col">Action</th>
                          
                            
                        </tr>

                    </thead>

                    <tbody>
                    {pageItems.map((post, index) =>(
                       
                            <tr className="order-table-row" id="petT" key={post._id}>
                              
                           <th className="order-table-col-1" scope="row">{startIndex + index + 1}</th>
                           
                           
                            <td className="order-table-col-1">
                              <Link to={'/ViewProfile/'+post._id}>
                                {post.pet_owner_name}
                              </Link>
                            </td>

                            
                            <td className="order-table-col-1">{post.pet_name}</td>
                            <td className="order-table-col-1">{post.pet_Type}</td>
                           
                       
                            <td id="action-button">
                              <Link to={"/UpdateProfile/"+post._id} style={{textDecoration:'none'}}>
                                <button type="button" id="table-button" className="btn btn-outline-primary btn-sm" >
                                    <i className="fas fa-edit" ></i>&nbsp;Edit
                                </button>
                              </Link>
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
