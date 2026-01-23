import Axios from 'axios'
import React, { useEffect, useState } from 'react'
import '../styles/styles.css'
import { SERVICE_URLS, VENDOR_BASE_URL } from '../utils/constants'

const ShowPurchaseEntry = () => {
  const [vendorData, setVendorData] = useState({})
  const [vendorList, setVendorList] = useState(["default"]);
  const [reportTable, setReportTable] = useState([]);
  const [isShowReportActive, setShowReportActive] = useState(false);
  const [isFetchReportError, setIsFetchReportError] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState({});

  useEffect(() => {
    Axios.get(VENDOR_BASE_URL + '/' + SERVICE_URLS.get_vendors)
    .then((response) => {
      setVendorData(response.data)
      let vendorNames = response.data.map((item) => item.vendorName)
      setVendorList(vendorNames)
    }).catch((error) => {
      setIsFetchReportError(true)
      console.log("Error: Some error occured while fetching vendor data")
    })
  }, [])

  const handleSelectVendorClick = (event) => {
    if(event.target.value == "") {
      setSelectedVendor({})
    } else {
      setSelectedVendor(vendorData.find((item) => item.vendorName == event.target.value));
    }
  }
  const handleSearch = () => {
    const vendorName = document.getElementById("vendor-name").value;
    const fromDate = document.getElementById("from-date").value;
    const toDate = document.getElementById("to-date").value;

    console.log(vendorName, " ", fromDate, " ", toDate);
    setIsFetchReportError(false);
    console.log(VENDOR_BASE_URL + '/' + SERVICE_URLS.get_vendors)

    
    setShowReportActive(true)
    setReportTable([
      {
        materialCategory : "something",
        materialType : "something",
        brand : "something",
        quantity : "something",
        unit : "something",
        price : "something",
        balance : "something",
        purchaseDate : "something",
      },
      {
        materialCategory : "something2",
        materialType : "something2",
        brand : "something2",
        quantity : "something2",
        unit : "something2",
        price : "something2",
        balance : "something2",
        purchaseDate : "something2",
      }
    ])
  }
  return (
    <div className="show-purchase-main-container">
      <h4 className="show-purchase-heading">Vendor purchase report</h4>
      <div className="report-search-input-container">
        <p> Vendor Name </p>
        <select id="vendor-name" onChange={handleSelectVendorClick}>
          <option value="">--Select Vendor--</option>
          {vendorList.map((item, key) => {
            return <option value={item}>{item}</option>
          })}
        </select>
        <p> From date </p>
        <input type="date" id="from-date" name="from-date"/>
        <p> To date</p>
        <input type="date" id="to-date" name="to-date"/>

        <button className="my-button" onClick={handleSearch}>Search</button>
      </div>
      <div>
      <table className="vendor-info-table">
          <tbody>
          <tr>
            <td>Address:</td>
            <td>{selectedVendor.vendorAddress}</td>
            <td>Contact number:</td>
            <td>{selectedVendor.contactNumber}</td>
            <td>Contact person:</td>
            <td>{selectedVendor.contactPerson}</td>
          </tr>
          </tbody>
        </table>
      </div>
      {isShowReportActive == false ? null : <ReportElement reportTable={reportTable}/>}
      {isFetchReportError == false ? null : <p className="error"> Some Error Occured. Please try again after some time</p>}

      
    </div>
  )
}

const ReportElement = ({reportTable}) => {
  return(
    <div className="report-search-output-container">
        <table className="report-table">
          <thead>
            <tr>
              <td>Material Category</td>
              <td>Material Type</td>
              <td>Brand</td>
              <td>Quantity</td>
              <td>Unit</td>
              <td>Price</td>
              <td>Balance</td>
              <td>Purchase Date</td>
            </tr>
          </thead>
          <tbody>
          {reportTable.map((item, key) => {
            return (
              <tr key={key}>
                <td>{item.materialCategory}</td>
                <td>{item.materialType}</td>
                <td>{item.brand}</td>
                <td>{item.quantity}</td>
                <td>{item.unit}</td>
                <td>{item.price}</td>
                <td>{item.balance}</td>
                <td>{item.purchaseDate}</td>
              </tr>
            )
          })}
          </tbody>
        </table>
      </div>
  )
}
export default ShowPurchaseEntry