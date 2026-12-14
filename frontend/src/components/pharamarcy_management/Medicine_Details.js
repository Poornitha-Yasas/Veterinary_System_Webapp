import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from "./MedicineNav";
import TablePagination, { usePagination } from "../common/TablePagination";

export default function Medicine_Details() {
  const [medicines, setmedicines] = useState([]);
  // const [SearchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    api
      .get("/pharamarcy/medicine/")
      .then((res) => {
        setmedicines(res.data.existingMedicines || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load pharmacy stock");
      });
  }, []);

  const [serQuary, setSerQuary] = useState("");

  function searchAppointment(event) {
    setSerQuary(event.target.value);
  }

  const filteredMedicines = (medicines || []).filter((medicine) =>
    (medicine._id || "").includes(serQuary) ||
    (medicine.medicinename || "").toLowerCase().includes(serQuary.toLowerCase()) ||
    (medicine.medicineid || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, startIndex, pageItems } =
    usePagination(filteredMedicines, 7);

  const deleteData = async (medicine) => {
    const ok = await confirmDialog({
      title: "Delete Medicine",
      message: `Remove ${medicine.medicinename} from pharmacy stock?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api
      .delete(`/pharamarcy/medicine/delete/${medicine._id}`)
      .then(() => {
        setmedicines((prev) => prev.filter((item) => item._id !== medicine._id));
        toast.success("Medicine removed from pharmacy stock");
      })
      .catch(() => {
        toast.error("Failed to delete medicine");
      });
  };

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container ">
          <div className="order-section-one-left ">
            <h3 style={{ marginLeft: "25px", marginRight: "5px" }}>
              PHARMACY STOCK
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
                  Medicine ID
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Medicine Name
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Category
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Quantity
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Manufacture Date
                </th>
                <th className="order-table-header-col-1" scope="col">
                  Expire Date
                </th>
                <th className="order-table-header-col-1" scope="col">
                  action
                </th>
              </tr>
            </thead>

            <tbody>
              {pageItems.map((medicine, index) => (
                  <tr className="order-table-row" key={medicine._id}>
                    <th className="order-table-col-1" scope="row">
                      {startIndex + index + 1}
                    </th>
                    <td className="order-table-col-1">
                      {medicine.medicineid}
                    </td>

                    <td className="order-table-col-1">
                      {medicine.medicinename}
                    </td>
                    <td className="order-table-col-1">{medicine.category}</td>
                    <td className="order-table-col-1">{medicine.quantity}</td>
                    <td className="order-table-col-1">
                      {medicine.manufacture ? medicine.manufacture.split("T")[0] : ""}
                    </td>
                    <td className="order-table-col-1">
                      {medicine.expire ? medicine.expire.split("T")[0] : ""}
                    </td>

                    <td id="action-button">
                      <Link
                        to={"/Update_Medicine/" + medicine._id}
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
                          deleteData(medicine);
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
