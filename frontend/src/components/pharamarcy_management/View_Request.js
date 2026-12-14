import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from "./MedicineNav";
import TablePagination, { usePagination } from "../common/TablePagination";

export default function View_Request() {
  const [requests, setrequests] = useState([]);
  // const [SearchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    api
      .get("/requests/request/")
      .then((res) => {
        setrequests(res.data.existingRequests || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load stock requests");
      });
  }, []);

  const [serQuary, setSerQuary] = useState("");

  function searchRequest(event) {
    setSerQuary(event.target.value);
  }

  const filteredRequests = (requests || []).filter(
    (request) =>
      request.status === "null" &&
      ((request._id || "").includes(serQuary) ||
        (request.medicinename || "").toLowerCase().includes(serQuary.toLowerCase()))
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredRequests, 7);

  const deleteData = async (request) => {
    const ok = await confirmDialog({
      title: "Delete Stock Request",
      message: `Cancel restock request for ${request.medicinename}?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/requests/request/delete/${request._id}`)
      .then(() => {
        setrequests((prev) => prev.filter((item) => item._id !== request._id));
        toast.success("Stock request deleted");
      })
      .catch(() => {
        toast.error("Failed to delete stock request");
      });
  };

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container ">
          <div className="order-section-one-left ">
            <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
              View Medicine Requests
            </h3>
          </div>
          <div className="order-section-one-right">
            <input
              onChange={searchRequest}
              type="search"
              placeholder="Search"
              className="search-box"
            />
          </div>
        </div>

        <div className="order-section-two-container">
          <table className="table">
            <thead id="app-table">
              <tr>
                <th className="order-table-header-col-1" scope="col">
                  #
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Medicine ID
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Medicine Name
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Quantity
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {pageItems.map((request, index) => (
                      <tr className="order-table-row" key={request._id}>
                        <th className="order-table-col-1" scope="row">
                          {startIndex + index + 1}
                        </th>
                        <td className="order-table-col-1">
                          {request.medicineid}
                        </td>

                        <td className="order-table-col-1">
                          {request.medicinename}
                        </td>
                        <td className="order-table-col-1">
                          {request.quantity}
                        </td>
                        <td id="action-button">
                          <Link
                            to={`/Update_Request/${request._id}`}
                            style={{ textDecoration: "none" }}
                          >
                            <button
                              type="button"
                              id="table-button"
                              className="btn btn-outline-primary btn-sm"
                            >
                              <i className="fas fa-edit"></i>&nbsp;Edit
                            </button>
                          </Link>
                          <button
                            type="button"
                            id="table-button"
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => {
                              deleteData(request);
                            }}
                          >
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
