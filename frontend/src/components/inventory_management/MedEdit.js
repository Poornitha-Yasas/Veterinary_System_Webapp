import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import "../styles/vathila_css/inventory.css";
import NavBar from "./MedNav";

export default function Update() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product_name, setnamee] = useState("");
  const [item_no, setitem] = useState();
  const [category, setcatt] = useState("");
  const [quantity, setquantity] = useState("");
  const [Manufacture_date, setman] = useState("");
  const [expiry_date, setexp] = useState("");

  useEffect(() => {
    api.get(`/medicine/medicineIn/${id}`).then((getData) => {
      setnamee(getData.data.medicine.product_name);
      setitem(getData.data.medicine.item_no);
      setcatt(getData.data.medicine.category);
      setquantity(getData.data.medicine.quantity);
      setman(getData.data.medicine.Manufacture_date);
      setexp(getData.data.medicine.expiry_date);
    });
  }, [id]);

  const sendDataToAPI = (e) => {
    e.preventDefault();
    const data = {
      product_name, item_no, category, quantity, Manufacture_date, expiry_date,
    };
    api
      .put(`/medicine/medicineIn/update/${id}`, data)
      .then(() => {
        toast.success("Inventory item updated");
        navigate(-1);
      })
      .catch(() => {
        toast.error("Failed to update inventory item");
      });
  };

  return (
    //     <div>
    //     <div className="container-fluid">

    //   {/* <form className="d-flex">

    //     <input id="s1" className="form-control me-2" type="search" placeholder="Search" aria-label="Search" name="searchQuery" onChange={this.handleSearchArea}/>

    //     <button type="button" class="btn btn-info">Search</button>

    //   </form> */}

    // </div>
    <div className="main-container">
      <NavBar />
      <div className="Mededitinv">
        <div className="dropdown">
          <form className="inventory-form">
            <div>
              <h2 className="invH2">UPDATE MEDICINE</h2>
            </div>
            <div className="inventory-half">
              <div className="inventory-item">
                <label className="inventory-label" htmlFor="product_name">PRODUCT NAME</label>
                <input className="inventory-half-item"
                  type="text"
                  name="product_name"
                  id="name"
                  value={product_name}
                  onChange={(e) => setnamee(e.target.value)}
                  required
                />
              </div>
              <div className="inventory-item">
                <label className="inventory-label" htmlFor="item_no">ITEM NO</label>
                <input className="inventory-half-item"
                  type="text"
                  id="email"
                  name="item_no"
                  value={item_no}
                  onChange={(e) => setitem(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="inventory-half">
              <div className="inventory-item">
                <label className="inventory-label" htmlFor="category">CATEGORY</label>
                <input className="inventory-half-item"
                  type="phone"
                  id="name"
                  name="category"
                  value={category}
                  onChange={(e) => setcatt(e.target.value)}
                  required
                />
              </div>

              <div className="inventory-item">
                <label className="inventory-label" htmlFor="quantity">QUANTITY</label>
                <input className="inventory-half-item"
                  type="number"
                  id="name"
                  name="quantity"
                  value={quantity}
                  onChange={(e) => setquantity(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="inventory-half">
              <div className="inventory-item">
                <label className="inventory-label" htmlFor="Manufacture_date">MANUFACTURE DATE</label>
                <input className="inventory-half-item"
                  type="date"
                  id="Manufacture_date"
                  name="Manufacture_date"
                  value={Manufacture_date ? Manufacture_date.split("T")[0] : ""}
                  onChange={(e) => setman(e.target.value)}
                  required
                />
              </div>
              <div className="inventory-item">
                <label className="inventory-label" htmlFor="expiry_date">EXPIRY DATE</label>
                <input className="inventory-half-item"
                  type="date"
                  id="expiry_date"
                  name="expiry_date"
                  value={expiry_date ? expiry_date.split("T")[0] : ""}
                  onChange={(e) => setexp(e.target.value)}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              id="invbtn"
              onClick={sendDataToAPI}
            >
              Update
            </button>
          </form>
        </div>
      
    </div>
    </div>
  );
}
