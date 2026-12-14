import React, { useState, useEffect } from "react";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import NavBar from "./MedNav";
import "../styles/vathila_css/buyerReq.css";
import TablePagination, { usePagination } from "../common/TablePagination";

export default function Request() {
  const [requests, setrequests] = useState([]);

  useEffect(() => {
    api
      .get("/requests/request")
      .then((res) => {
        setrequests(res.data.existingRequests || []);
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load buyer requests");
      });
  }, []);

  const handleClicUpdate = async (Rquantity, medid, _id) => {
    try {
      const medRes = await api.get(`/pharamarcy/medicine/${medid}`);
      const currentQty = Number(medRes.data.medicine?.quantity ?? 0);
      const reqQty = Number(Rquantity);

      if (currentQty < reqQty) {
        toast.error("Not enough quantity available in stock");
        return;
      }

      const newQty = currentQty - reqQty;
      await api.put(`/pharamarcy/medicine/update/${medid}`, {
        quantity: newQty,
      });
      await api.put(`/requests/request/status/${_id}`, {
        status: "approved",
      });
      setrequests((prev) => prev.filter((item) => item._id !== _id));
      toast.success("Stock request approved");
    } catch (err) {
      console.log(err);
      toast.error("Failed to approve request");
    }
  };

  const handleClickdelete = async (_id) => {
    const ok = await confirmDialog({
      title: "Reject Stock Request",
      message: "Mark this pharmacy restock request as rejected?",
      confirmText: "Reject",
    });
    if (!ok) return;
    api
      .put(`/requests/request/status/${_id}`, { status: "reject" })
      .then(() => {
        setrequests((prev) => prev.filter((item) => item._id !== _id));
        toast.info("Stock request rejected");
      })
      .catch(() => {
        toast.error("Failed to reject request");
      });
  };
  const pendingRequests = (requests || []).filter((data) => data.status === "null");
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, pageItems } =
    usePagination(pendingRequests, { mode: "cards" });

  return (
    <div className="main-container">
      <NavBar />
      <div className="body-container clearfix">
        <div className="order-section-one-container">
          <div className="order-section-one-left">
            <h3>BUYER REQUESTS</h3>
          </div>
        </div>
        <div className="card-wapper" style={{ padding: "4px 0 14px" }}>
          {pageItems.map((data, index) => (
            <div key={data._id || index}>
              <div id="card" className="card">
                <h2 className="course-name">MEDICINE ID : {data.medicineid}</h2>
                <div className="text-box-card">
                  <h3 className="course-name">
                    MEDICINE NAME : {data.medicinename}
                  </h3>
                  <h3 className="course-name">QUANTITY : {data.quantity}</h3>
                </div>
                <div className="card-button">
                  <div className="update-card-button">
                    <button
                      className="button-68"
                      onClick={() =>
                        handleClicUpdate(
                          data.quantity,
                          data.medicineid,
                          data._id
                        )
                      }
                    >
                      APPROVE
                    </button>
                  </div>
                  <div>
                    <button
                      className="button-78"
                      onClick={() => handleClickdelete(data._id)}
                    >
                      REJECT
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <TablePagination
          page={page}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          mode="cards"
          pageSizeOptions={[6, 9, 12, 15, 18]}
        />
      </div>
    </div>
  );
}
