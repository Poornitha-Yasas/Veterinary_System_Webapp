import React, { useState, useEffect } from 'react'
import api from '../../api/client';
import { toast } from '../common/UiFeedback';
import PaymentNavbar from './PaymentNavbar';
import "../styles/common.css";
import PaymentDetails from './PaymentDetails';
import TablePagination, { usePagination } from '../common/TablePagination';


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

  //Search Using Payment Id
  const [serQuary,setSerQuary]=useState("");

  function searchPayment(event){
        setSerQuary(event.target.value);
  }

  const filteredPayments = (payment || []).filter((p) =>
    (p._id || "").includes(serQuary) ||
    (p.appointment_number || "").includes(serQuary) ||
    (p.owner_name || "").toLowerCase().includes(serQuary.toLowerCase())
  );
  const { page, setPage, pageSize, setPageSize, totalPages, totalItems, pageItems } =
    usePagination(filteredPayments, 7);

  return (

    <div className="main-container">
      <PaymentNavbar/>
      <div className="body-container">
      <div className="payment-search-container">
        <div>
          <input type="text" placeholder="Payment ID" id="search-payment-id" onChange={searchPayment}/>
        </div>
        <div>
          <input type="text" placeholder="Appointment NO" id="search-appointment-id" onChange={searchPayment}/>
        </div>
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
