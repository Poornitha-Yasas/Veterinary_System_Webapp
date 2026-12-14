import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";

import NavBar from "./MedNav";
import TablePagination, { usePagination } from "../common/TablePagination";

export default function Medicine() {
  const [Medicine, setmedicine] = useState([]);

  useEffect(() => {
    api
      .get("/medicine/medicineIn")
      .then((res) => {
        setmedicine(res.data.existingPosts || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load inventory");
      });
  }, []);

  const deleteData = async (item) => {
    const ok = await confirmDialog({
      title: "Delete Inventory Item",
      message: `Remove ${item.product_name} (Item #${item.item_no}) from inventory?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/medicine/medicineIn/delete/${item._id}`)
      .then(() => {
        setmedicine((prev) => prev.filter((m) => m._id !== item._id));
        toast.success("Inventory item deleted");
      })
      .catch(() => {
        toast.error("Failed to delete inventory item");
      });
  };

  const [serQuary, setSerQuary] = useState("");

  function searchmedicines(event) {
    setSerQuary(event.target.value);
  }

  const filteredMedicine = (Medicine || []).filter((m) =>
    (m.item_no || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (m.product_name || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredMedicine, 7);

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container ">
          <div className="order-section-one-left ">
            <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
            STOCK OF INVENTORY
            </h3>
          </div>
          <div className="order-section-one-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              onChange={searchmedicines}
              type="search"
              placeholder="Search by item no"
              className="search-box"
            />
            <Link to="/MedReport" style={{ textDecoration: "none" }}>
              <button id="report-button" type="button" className="btn btn-outline-success btn-sm">
                <i className="fa-sharp fa-solid fa-file-lines"></i>&nbsp;Annual Report
              </button>
            </Link>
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
                  PRODUCT NAME
                </th>
                <th className="order-table-header-col-1" scope="col">
                  ITEM NO
                </th>
                <th className="order-table-header-col-1" scope="col">
                  CATEGORY
                </th>
                <th className="order-table-header-col-1" scope="col">
                  QUANTITY
                </th>
                <th className="order-table-header-col-1" scope="col">
                  MANUFACTURE DATE
                </th>
                <th className="order-table-header-col-1" scope="col">
                  EXPIRY DATE
                </th>
                <th className="order-table-header-col-1" scope="col">
                  ACTION
                </th>
              </tr>
            </thead>

            <tbody>
              {pageItems.map((Medicine, index) => (
                <tr className="order-table-row" key={Medicine._id}>
                  <th className="order-table-col-1" scope="row">
                    {startIndex + index + 1}
                  </th>
                  <td className="order-table-col-1">{Medicine.product_name}</td>
                  <td className="order-table-col-1">{Medicine.item_no}</td>
                  <td className="order-table-col-1">{Medicine.category}</td>
                  <td className="order-table-col-1">{Medicine.quantity}</td>
                  <td className="order-table-col-1">
                    {Medicine.Manufacture_date ? Medicine.Manufacture_date.split("T")[0] : ""}
                  </td>
                  <td className="order-table-col-1">
                    {Medicine.expiry_date ? Medicine.expiry_date.split("T")[0] : ""}
                  </td>

                  <td id="action-button">
                    <Link
                      to={"/MedEdit/" + Medicine._id}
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
                        deleteData(Medicine);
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
