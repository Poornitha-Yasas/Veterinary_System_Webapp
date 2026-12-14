import React, { useState, useEffect } from 'react'
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import PaymentNavbar from './PaymentNavbar';
import PaymentDetails from "../payment_management/PaymentDetails"
import "../styles/common.css";
import TablePagination, { usePagination } from "../common/TablePagination";

export default function DisplayPaymets() {

  //Getting DB values
  const [payment, setPayment] = useState([]);

  useEffect(()=>{
    api.get("/payment/").then((res)=>{
      setPayment(res.data || []);
    }).catch((error)=>{
      toast.error("Error: Payment details not found");
      console.log(error);
    })
  }, []);

  const current = new Date();
  const date = `${current.getFullYear()}-${current.getMonth()+1}-${current.getDate()}`;
  console.log(date);

  //Search Using Payment Id
  const [serQuary,setSerQuary]=useState("");

  function searchPayment(event){
    setSerQuary(event.target.value);
  }

  const filteredPayments = (payment || []).filter((p) =>
    (p.createdAt || "").includes(serQuary)
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, pageItems } =
    usePagination(filteredPayments, 7);

  return (

    <div className="main-container">
      <PaymentNavbar/>
      <div className="body-container">

      <div className="payment-search-container">
        <input onChange={searchPayment} type="search" placeholder="Search Date (YYYY-MM-DD)" className="date-search-box"/>
      </div>

      <div id="table-head-container">
        <th className="table-head">
          <b>Payment ID</b>
        </th>
        <th className="table-head">
          <b>Appointment number</b>
        </th>
        <th className="table-head">
          <b>Owner Name</b>
        </th>
        <th className="table-head">
          <b>Pay Date</b>
        </th>
        <th className="table-head">
          <b>View / Update</b>
        </th>
        <th className="table-head">
          <b>Delete</b>
        </th>
      </div>

      <div className="display-container">
        {pageItems.map((item)=>(
          <PaymentDetails
            key={item._id}
            payment={item}
            onDeleted={(id) => setPayment((prev) => prev.filter((p) => p._id !== id))}
          />
      ))}
      </div>
      <div style={{ marginTop: "8px", width: "100%" }}>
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
    </div>
  )
}