import React, { useState, useEffect } from "react";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from "./MedicineNav";
import TablePagination, { usePagination } from "../common/TablePagination";

export default function Medicine_Details() {
  const [prescription, setprescription] = useState([]);
  // const [SearchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    api
      .get("/prescriptions/prescription/")
      .then((res) => {
        setprescription(res.data.existingPosts || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load prescriptions");
      });
  }, []);

  const [serQuary, setSerQuary] = useState("");

  function searchAppointment(event) {
    setSerQuary(event.target.value);
  }

  const filteredPrescriptions = (prescription || []).filter((item) =>
    (item._id || "").includes(serQuary) ||
    (item.medicine || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredPrescriptions, 7);

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container ">
          <div className="order-section-one-left ">
            <h3>
              PATIENT PRESCRIPTIONS
            </h3>
          </div>
          <div className="order-section-one-right">
            <input
              onChange={searchAppointment}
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
                  Reference Number
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Medicine Names
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Date
                </th>
              </tr>
            </thead>

            <tbody>
              {pageItems.map((prescription, index) => (
                  <tr className="order-table-row" key={prescription._id}>
                    <th className="order-table-col-1" scope="row">
                      {startIndex + index + 1}
                    </th>

                    <td className="order-table-col-1">{prescription._id}</td>
                    <td className="order-table-col-1">
                      {prescription.medicine}
                    </td>
                    <td className="order-table-col-1">
                      {prescription.date ? prescription.date.split("T")[0] : ""}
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
