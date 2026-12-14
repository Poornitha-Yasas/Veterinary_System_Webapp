import React from "react";
import api from "../../api/client";
import { toast } from "../common/UiFeedback";
import "../styles/header.css";
import "../styles/common.css";
import "../styles/retrieveTable.css";
import "../styles/vathila_css/inventory.css";
import NavBar from "./MedNav";
// import { Link } from "react-router-dom";

export default class AddMed extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      product_name: "",
      item_no: "",
      category: "",
      quantity: "",
      Manufacture_date: "",
      expiry_date: "",
    };
  }
  handleInputChange = (e) => {
    const { name, value } = e.target;

    this.setState({
      ...this.state,
      [name]: value,
    });
  };

  onSubmit = (e) => {
    e.preventDefault();

    const {
      product_name,
      item_no,
      category,
      quantity,
      Manufacture_date,
      expiry_date,
    } = this.state;

    if (product_name.trim().length === 0) {
      toast.error("Product name cannot be empty");
    } else if(item_no.trim().length===0){
      toast.error("Item no cannot be empty");
    } else if(category.trim().length===0){
      toast.error("Category cannot be empty");
    } else if(quantity.trim().length===0){
      toast.error("Quantity cannot be empty");
    } else if(Manufacture_date.trim().length===0){
      toast.error("Manufacture date cannot be empty");
    } else if(expiry_date.trim().length===0){
      toast.error("Expiry date cannot be empty");
    } else {
      const data = { product_name, item_no, category, quantity, Manufacture_date, expiry_date };
      api
        .post("/medicine/medicineIn/save", data)
        .then((res) => {
          if (res.data.success) {
            this.setState({
              product_name: "", item_no: "", category: "",
              quantity: "", Manufacture_date: "", expiry_date: "",
            });
            toast.success("Medicine added to inventory");
          }
        })
        .catch(() => toast.error("Failed to add medicine"));
    }};
  render() {
    return (
      <div className="main-container">
        <NavBar />

        <div className="dropdown"></div>
        <form className="inventory-form">
          <div>
            <h2 className="invH2">ADD MEDICINES</h2>
          </div>
          <div className="inventory-half">
            <div className="inventory-item">
              <label className="inventory-label" htmlFor="product_name">
                PRODUCT NAME
              </label>
              <input
                className="inventory-half-item"
                type="text"
                name="product_name"
                id="name"
                value={this.state.product_name}
                onChange={this.handleInputChange}
                required
              />
            </div>
            <div className="inventory-item">
              <label className="inventory-label" htmlFor="item_no">
                ITEM NO
              </label>
              <input
                className="inventory-half-item"
                type="number"
                id="email"
                name="item_no"
                value={this.state.item_no}
                onChange={this.handleInputChange}
                required
              />
            </div>
          </div>
          <div className="inventory-half">
            <div className="inventory-item">
              <label className="inventory-label" htmlFor="product_name">
                CATEGORY
              </label>
              <input
                className="inventory-half-item"
                type="phone"
                id="name"
                name="category"
                value={this.state.category}
                onChange={this.handleInputChange}
                required
              />
            </div>

            <div className="inventory-item">
              <label className="inventory-label" htmlFor="product_name">
                QUANTITY
              </label>
              <input
                className="inventory-half-item"
                type="number"
                id="name"
                name="quantity"
                value={this.state.quantity}
                onChange={this.handleInputChange}
                required
              />
            </div>
          </div>
          <div className="inventory-half">
            <div className="inventory-item">
              <label className="inventory-label" htmlFor="product_name">
                MANUFACTURE DATE
              </label>
              <input
                className="inventory-half-item"
                type="date"
                id="name"
                name="Manufacture_date"
                value={this.state.Manufacture_date}
                onChange={this.handleInputChange}
                required
              />
            </div>
            <div className="inventory-item">
              <label className="inventory-label" htmlFor="product_name">
                EXPIRY DATE
              </label>
              <input
                className="inventory-half-item"
                type="date"
                id="name"
                name="expiry_date"
                value={this.state.expiry_date}
                onChange={this.handleInputChange}
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            id="invbtn"
            onClick={this.onSubmit}
          >
            Add Medicine
          </button>
        </form>
      </div>
    );
  }
}
