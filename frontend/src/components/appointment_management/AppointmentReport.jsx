import React, { useRef, useEffect, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './AppointmentsNavBar';
import TablePagination, { usePagination } from '../common/TablePagination';
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";
import "../styles/appointment/appointmentReport.css";

export default function VaccinationReport() {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const [appointmentReport, setAppointmentReport] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .get("/appointment/")
      .then((res) => {
        setAppointmentReport(res.data.existingAppointments || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load report");
      });
  }, []);

  const filtered = [...appointmentReport]
    .reverse()
    .filter((item) => {
      const isVac = (item.reasonFrVisit || "").toLowerCase().includes("vaccination");
      if (!isVac) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        (item.name || "").toLowerCase().includes(q) ||
        (item.petName || "").toLowerCase().includes(q) ||
        (item.doctorName || "").toLowerCase().includes(q)
      );
    });

  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filtered, 6);

  const renderRow = (item, index) => (
    <tr className="order-table-row" key={item._id || index}>
      <th className="order-table-col-1" scope="row">{index + 1}</th>
      <td className="order-table-col-1">{item.name}</td>
      <td className="order-table-col-1">{item.contactNo}</td>
      <td className="order-table-col-1">{item.petName}</td>
      <td className="order-table-col-1">{item.petType}</td>
      <td className="order-table-col-1">{item.date ? item.date.split('T')[0] : ""}</td>
      <td className="order-table-col-1">{item.reasonFrVisit}</td>
      <td className="order-table-col-1">{item.availableAppointmentSlot}</td>
      <td className="order-table-col-1">{item.doctorName}</td>
    </tr>
  );

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container no-print">
          <div className="order-section-one-left">
            <h3 style={{ marginLeft: "18px" }}>VACCINATION REPORT</h3>
          </div>
          <div className="order-section-one-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              type="search"
              placeholder="Search owner, pet or doctor"
              className="search-box"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="button" className="reportbtn" onClick={handlePrint}>
              <i className="fa fa-download"></i>&nbsp;Download PDF
            </button>
          </div>
        </div>

        <div ref={componentRef} className="order-section-two-container">
          <table className="table">
            <thead id="app-table">
              <tr>
                <th className="order-table-header-col-1">#</th>
                <th className="order-table-header-col-1">Owner</th>
                <th className="order-table-header-col-1">Contact</th>
                <th className="order-table-header-col-1">Pet Name</th>
                <th className="order-table-header-col-1">Pet Type</th>
                <th className="order-table-header-col-1">Date</th>
                <th className="order-table-header-col-1">Reason</th>
                <th className="order-table-header-col-1">Slot</th>
                <th className="order-table-header-col-1">Doctor</th>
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