import React, { useState, useEffect, useRef } from "react";
import { useReactToPrint } from 'react-to-print';
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import NavBar from "./PrescriptionNavBar";
import TablePagination, { usePagination } from "../common/TablePagination";
import { isAdminSession } from "../../utils/auth";

import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";

export default function Prescription() {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'prescription-data',
    onAfterPrint: () => toast.success('Prescription report sent to printer'),
  });

  const [prescriptions, setPrescriptions] = useState([]);
  const [serQuary, setSerQuary] = useState("");

  useEffect(() => {
    const docID = window.localStorage.getItem("docID");
    const url =
      isAdminSession() || !docID
        ? "/prescriptions/prescription/"
        : "/prescriptions/prescription/get/doc/" + docID;

    api
      .get(url)
      .then((res) => {
        setPrescriptions(res.data.existingPosts || res.data.prescription || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load prescription report");
      });
  }, []);

  const filtered = (prescriptions || []).filter(
    (p) =>
      (p.date || "").includes(serQuary) ||
      (p.petid || "").toLowerCase().includes(serQuary.toLowerCase()) ||
      (p._id || "").toLowerCase().includes(serQuary.toLowerCase())
  );

  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filtered, 6);

  const renderRow = (prescription, index) => (
    <tr className="order-table-row" key={prescription._id || index}>
      <th className="order-table-col-1" scope="row">{index + 1}</th>
      <td className="order-table-col-1">{prescription._id}</td>
      <td className="order-table-col-1">{prescription.petid}</td>
      <td className="order-table-col-1">{prescription.date ? prescription.date.split('T')[0] : ""}</td>
    </tr>
  );

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container no-print">
          <div className="order-section-one-left">
            <h3 style={{ marginLeft: "18px" }}>MY PRESCRIPTION REPORT</h3>
          </div>
          <div className="order-section-one-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              onChange={(e) => setSerQuary(e.target.value)}
              type="search"
              placeholder="Search date or Pet ID"
              className="search-box"
            />
            <button type="button" id="report-button" className="btn btn-primary btn-sm" onClick={handlePrint}>
              <i className="fa fa-print"></i>&nbsp;Print Report
            </button>
          </div>
        </div>

        <div ref={componentRef} className="order-section-two-container">
          <table className="table">
            <thead id="app-table">
              <tr className="abc">
                <th className="order-table-header-col-1" scope="col">#</th>
                <th className="order-table-header-col-1" scope="col">Prescription ID</th>
                <th className="order-table-header-col-1" scope="col">Pet ID</th>
                <th className="order-table-header-col-1" scope="col">Date</th>
              </tr>
            </thead>
            <tbody className="vet-screen-rows">
              {pageItems.map((p, idx) => renderRow(p, startIndex + idx))}
            </tbody>
            <tbody className="vet-print-rows">
              {filtered.map((p, idx) => renderRow(p, idx))}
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