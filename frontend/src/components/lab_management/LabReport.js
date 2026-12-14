import React, { useRef, useEffect, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './LabsNavBar';
import TablePagination, { usePagination } from '../common/TablePagination';
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";
import "../styles/abhiseka_css/LabReport.css";

export default function LabReport() {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const [reservations, setReservations] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .get("/reservation/reservation")
      .then((res) => {
        setReservations(res.data.existingReservation || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load lab report");
      });
  }, []);

  const filtered = [...reservations]
    .reverse()
    .filter((item) =>
      (item.petName || "").toLowerCase().includes(query.toLowerCase()) ||
      (item.petOwner || "").toLowerCase().includes(query.toLowerCase()) ||
      (item.testType || "").toLowerCase().includes(query.toLowerCase())
    );

  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filtered, 6);

  const renderRow = (item, index) => (
    <tr className="order-table-row" key={item._id || index}>
      <th className="order-table-col-1" scope="row">{index + 1}</th>
      <td className="order-table-col-1">{item.petName}</td>
      <td className="order-table-col-1">{item.petOwner}</td>
      <td className="order-table-col-1">{item.doctor}</td>
      <td className="order-table-col-1">{item.testType}</td>
      <td className="order-table-col-1">{item.lab}</td>
      <td className="order-table-col-1">{item.date}</td>
      <td className="order-table-col-1">{item.time}</td>
      <td className="order-table-col-1">{item.ownerContact}</td>
    </tr>
  );

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container no-print">
          <div className="order-section-one-left">
            <h3 style={{ marginLeft: "18px" }}>LABORATORY RESERVATION REPORT</h3>
          </div>
          <div className="order-section-one-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              placeholder="Enter pet name"
              className="search-box"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="button" className="dwnbtn" onClick={handlePrint}>
              <i className="fa fa-download"></i>&nbsp;Download PDF
            </button>
          </div>
        </div>

        <div ref={componentRef} className="order-section-two-container">
          <table className="table">
            <thead id="app-table">
              <tr>
                <th className="order-table-header-col-1">#</th>
                <th className="order-table-header-col-1">Pet Name</th>
                <th className="order-table-header-col-1">Owner</th>
                <th className="order-table-header-col-1">Doctor</th>
                <th className="order-table-header-col-1">Test</th>
                <th className="order-table-header-col-1">Lab</th>
                <th className="order-table-header-col-1">Date</th>
                <th className="order-table-header-col-1">Time</th>
                <th className="order-table-header-col-1">Contact No</th>
              </tr>
            </thead>
            <tbody className="vet-screen-rows">
              {pageItems.map((item, idx) => renderRow(item, startIndex + idx))}
            </tbody>
            <tbody className="vet-print-rows">
              {filtered.map((item, idx) => renderRow(item, idx))}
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