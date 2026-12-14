import React, { useRef, useEffect, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import NavBar from './MedNav';
import TablePagination, { usePagination } from '../common/TablePagination';
import "../styles/common.css";
import "../styles/header.css";
import "../styles/retrieveTable.css";
import "../styles/vathila_css/medRep.css";

export default function MedReport() {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .get("/medicine/medicineIn")
      .then((res) => {
        setItems(res.data.existingPosts || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load inventory report");
      });
  }, []);

  const filtered = [...items]
    .reverse()
    .filter((m) =>
      (m.item_no || "").toLowerCase().includes(query.toLowerCase()) ||
      (m.product_name || "").toLowerCase().includes(query.toLowerCase())
    );

  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filtered, 6);

  const renderRow = (item, index) => (
    <tr className="order-table-row" key={item._id || index}>
      <th className="order-table-col-1" scope="row">{index + 1}</th>
      <td className="order-table-col-1">{item.product_name}</td>
      <td className="order-table-col-1">{item.item_no}</td>
      <td className="order-table-col-1">{item.category}</td>
      <td className="order-table-col-1">{item.quantity}</td>
      <td className="order-table-col-1">{item.Manufacture_date ? item.Manufacture_date.split("T")[0] : ""}</td>
      <td className="order-table-col-1">{item.expiry_date ? item.expiry_date.split("T")[0] : ""}</td>
    </tr>
  );

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container no-print">
          <div className="order-section-one-left">
            <h3 style={{ marginLeft: "18px" }}>ANNUAL MEDICINE INVENTORY REPORT</h3>
          </div>
          <div className="order-section-one-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              placeholder="Search item no or product"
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
                <th className="order-table-header-col-1">Product Name</th>
                <th className="order-table-header-col-1">Item No</th>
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