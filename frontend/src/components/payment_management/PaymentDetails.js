import React from 'react'
import {Link} from "react-router-dom";
import api from "../../api/client";
import { toast, confirmDialog } from "../common/UiFeedback";
import "../styles/lakindu_css/PaymentDetails.css"

export default function PaymentDetails({payment, onDeleted}) {

  const onDelete = async () => {
    const ok = await confirmDialog({
      title: "Delete Payment",
      message: `Delete payment record for ${payment.owner_name} (Appointment #${payment.appointment_number})?`,
      confirmText: "Delete",
    });
    if (!ok) return;
    api.delete(`/payment/delete/${payment._id}`)
      .then(() => {
        toast.success("Payment deleted successfully");
        if (onDeleted) onDeleted(payment._id);
      })
      .catch((error) => {
        toast.error("Failed to delete payment");
        console.log(error);
      });
  };
    

  const sendID = (_id)=>{  
    localStorage.setItem('ID', _id);
  }


  return (
    <div className="details-container"><br/>
      <tr className="payment-display-container">

        <td className="table-data">
          {payment._id}
        </td>

        <td className="table-data">
          {payment.appointment_number}
        </td>

        <td className="table-data">
          {payment.owner_name}
        </td>

        <td className="table-data">
          {payment.createdAt ? payment.createdAt.split('T')[0] : ""}
        </td>

        <td className="table-data">
          <Link to='/update-payment'>
            <button id="edit-btn" onClick={()=>sendID(payment._id)}>View / Update</button>
          </Link>
        </td>
           
        <td className="table-data">
          <button id="delete-btn" type="button" onClick={onDelete}>Delete</button>
        </td>

      </tr><br/>
    </div>
  )
}
