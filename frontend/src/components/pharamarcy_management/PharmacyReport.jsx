import React, { useRef, useEffect, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './MedicineNav';
import TablePagination, { usePagination } from '../common/TablePagination';
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";
import "../styles/vathila_css/medRep.css";

export default function PharmacyReport() {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .get("/pharamarcy/medicine/")
      .then((res) => {
        setItems(res.data.existingMedicines || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load pharmacy report");
      });
  }, []);

  const filtered = [...items]
    .reverse()
    .filter((m) =>
      (m.medicinename || "").toLowerCase().includes(query.toLowerCase()) ||
      (m.medicineid || "").toLowerCase().includes(query.toLowerCase())
    );

  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filtered, 6);

  const renderRow = (item, index) => (
    <tr className="order-table-row" key={item._id || index}>
      <th className="order-table-col-1" scope="row">{index + 1}</th>
      <td className="order-table-col-1">{item.medicineid}</td>
      <td className="order-table-col-1">{item.medicinename}</td>
      <td className="order-table-col-1">{item.category}</td>
      <td className="order-table-col-1">{item.quantity}</td>
      <td className="order-table-col-1">{item.manufacture ? item.manufacture.split("T")[0] : ""}</td>
      <td className="order-table-col-1">{item.expire ? item.expire.split("T")[0] : ""}</td>
    </tr>
  );

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container no-print">
          <div className="order-section-one-left">
            <h3 style={{ marginLeft: "18px" }}>MONTHLY PHARMACY REPORT</h3>
          </div>
          <div className="order-section-one-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              placeholder="Search medicine name or ID"
              className="search-box"
              type="search"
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
                <th className="order-table-header-col-1">Medicine ID</th>
                <th className="order-table-header-col-1">Medicine Name</th>
                <th className="order-table-header-col-1">Category</th>
                <th className="order-table-header-col-1">Quantity</th>
                <th className="order-table-header-col-1">Manufacture Date</th>
                <th className="order-table-header-col-1">Expiry Date</th>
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