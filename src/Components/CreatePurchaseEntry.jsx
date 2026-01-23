import React, { useState } from 'react'
import { useEffect } from 'react';
import { createPurchaseEntry, fetchMaterialCategories, fetchMaterialTypesByCategory, fetchMaterialTypesUnitsByCategory, fetchMaterialUnitsByCategory, fetchVendors } from '../services/InventoryManagementSystemAPI';
import { CREATE_PURCHASE_ENTRY_INITIAL_STATE } from '../utils/constants'
import { validateQuantity, validatePurchaseAmount, validatePurchaseDate } from '../utils/validators';
import '../styles/styles.css'

const CreatePurchaseEntry = () => {

  const [formData, setFormData] = useState(CREATE_PURCHASE_ENTRY_INITIAL_STATE);
  const [vendors, setVendors] = useState([]);
  const [materialCategories, setMaterialCategories] = useState([]);
  const [materialTypes, setMaterialTypes] = useState([]);
  const [materialUnits, setMaterialUnits] = useState([]);

  const [fieldErrors, setFieldErrors] = useState({
    quantity: "",
    purchaseAmount: "",
    purchaseDate:""
  });

  const [apiErrors, setApiErrors] = useState({
    vendors: "",
    categories: "",
    types: "",
    units: ""
  });

  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const loadInitialState = async () => {
      try {
        const [vendorData, materialCategoriesData] = await Promise.all([
          fetchVendors(),
          fetchMaterialCategories()
        ]);
        console.log("vendors ", vendorData);
        console.log("categories", materialCategoriesData);
        setVendors(vendorData);
        setMaterialCategories(materialCategoriesData);

        setApiErrors(prev => ({
          ...prev,
          vendors: "",
          categories: ""
        }));

      } catch (err) {
        console.log("Error in loading initial state" + err);
        setApiErrors(prev => ({
          ...prev,
          vendors: "Failed to load vendors",
          categories: "Failed to load categories"
        }));
      }
    }
    loadInitialState();
  }, [])

  useEffect(() => {
    if (!formData.materialCategoryId) {
      setMaterialTypes([]);
      setMaterialUnits([]);
      return;
    }

    const loadCategorySpecificData = async () => {
      try {
        console.log("materialData", materialCategories);
        // const singleMaterialData = materialCategories.find((data)=>data.categoryName===formData.materialCategoryName);
        console.log("materialID: " + formData.materialCategoryId);
        // const [materialTypeData, materialUnitData] = await Promise.all([
        //   fetchMaterialTypesByCategory(formData.materialCategoryId),
        //   fetchMaterialUnitsByCategory(formData.materialCategoryId)
        // ]);
        const responseData = await fetchMaterialTypesUnitsByCategory(formData.materialCategoryId);

        setMaterialTypes(responseData.types);
        setMaterialUnits(responseData.units);

        setFormData(prev => ({
          ...prev,
          materialTypeId: "",
          unitId: ""
        }));

        setApiErrors(prev => ({
          ...prev,
          types: "",
          units: ""
        }));
      } catch (err) {
        console.error(err);
        setApiErrors(prev => ({
          ...prev,
          types: "Failed to load material types",
          units: "Failed to load material units"
        }));
      }
    };

    loadCategorySpecificData();
  }, [formData.materialCategoryId]);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === "quantity") {
      setFieldErrors(prev => ({
        ...prev,
        quantity: validateQuantity(value)
      }));
    }

    if (name === "purchaseAmount") {
      setFieldErrors(prev => ({
        ...prev,
        purchaseAmount: validatePurchaseAmount(value)
      }));
    }

    if(name==="purchaseDate"){
      setFieldErrors(prev => ({
        ...prev,
        purchaseDate: validatePurchaseDate(value)
      }));
    }

  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const quantityError = validateQuantity(formData.quantity);
    const amountError = validatePurchaseAmount(formData.purchaseAmount);
    const purchaseDateError = validatePurchaseDate(formData.purchaseDate);

    if (quantityError || amountError || purchaseDateError) {
      setFieldErrors({
        quantity: quantityError,
        purchaseAmount: amountError,
        purchaseDate: purchaseDateError
      });
      return;
    }
    if (!formData.vendorName || !formData.brandName || !formData.materialCategoryId || !formData.materialTypeId || !formData.purchaseAmount || !formData.purchaseDate || !formData.quantity || !formData.unitId) {
      setSubmitError("Please enter all the fields");
      return;
    }
    try {
      console.log("Form submitted");
      setSubmitError("");
      const payload = {
        ... formData,
        quantity:Number(formData.quantity),
        purchaseAmount:Number(formData.purchaseAmount)
      }
      const resp = await createPurchaseEntry(payload);
      console.log("form submitssion resp:" + resp);
      setFormData(CREATE_PURCHASE_ENTRY_INITIAL_STATE);
      alert("Entry created successfully");
    } catch (err) {
      setSubmitError("error occured while creating purchase entry")
    }

  }
  return (
    <div className='create-purchase-main-container'>
      <h4 className='create-purchase-heading'>Materials Purchase Entry</h4>
      <form onSubmit={handleSubmit} clasName="create-purchase-form">

        <table className="create-purchase-table">
          <tbody>
            <tr>
              <td>Vendor Name</td>
              <td>
                <select name="vendorName" value={formData.vendorName} onChange={handleChange} className="fieldWidth">
                  <option value="">Select Vendor</option>
                  {vendors.map(v => (
                    <option key={v.vendorId} value={v.vendorName}>{v.vendorName}</option>
                  ))}
                </select>
                {apiErrors.vendors && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {apiErrors.vendors}
                  </div>
                )}
              </td>
            </tr>

            <tr>
              <td>Material Category</td>
              <td>
                <select name="materialCategoryId" value={formData.materialCategoryId} onChange={handleChange} className="fieldWidth">
                  <option value="">Select Category</option>
                  {materialCategories.map(c => (
                    <option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>
                  ))}
                </select>
                {apiErrors.categories && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {apiErrors.categories}
                  </div>
                )}
              </td>
            </tr>

            <tr>
              <td>Material Type</td>
              <td>
                <select name="materialTypeId" value={formData.materialTypeId} onChange={handleChange} className="fieldWidth">
                  <option value="">Select Type</option>
                  {materialTypes.map(t => (
                    <option key={t.typeId} value={t.typeId}>{t.typeName}</option>
                  ))}
                </select>
                {apiErrors.types && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {apiErrors.types}
                  </div>
                )}
              </td>
            </tr>

            <tr>
              <td>Unit</td>
              <td>
                <select name="unitId" value={formData.unitId} onChange={handleChange} className="fieldWidth">
                  <option value="">Select Unit</option>
                  {materialUnits.map(u => (
                    <option key={u.unitId} value={u.unitId}>{u.unitName}</option>
                  ))}
                </select>
                {apiErrors.units && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {apiErrors.units}
                  </div>
                )}
              </td>
            </tr>

            <tr>
              <td>Brand Name</td>
              <td>
                <input
                  type="text"
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleChange}
                  className="fieldWidth"
                />
              </td>
            </tr>

            <tr>
              <td>Quantity</td>
              <td>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="fieldWidth"
                />
                {fieldErrors.quantity && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {fieldErrors.quantity}
                  </div>
                )}
              </td>
            </tr>

            <tr>
              <td>Purchase Amount</td>
              <td>
                <input
                  type="text"
                  name="purchaseAmount"
                  value={formData.purchaseAmount}
                  onChange={handleChange}
                  className="fieldWidth"
                />
                {fieldErrors.purchaseAmount && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {fieldErrors.purchaseAmount}
                  </div>
                )}
              </td>
            </tr>

            <tr>
              <td>Purchase Date</td>
              <td>
                <input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                  className="fieldWidth"
                />
                {fieldErrors.purchaseDate && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {fieldErrors.purchaseDate}
                  </div>
                )}
              </td>
            </tr>

            <tr>
              <td colSpan="2" align="center">
                <button type="submit" className="my-button submitBtn">Submit</button>
                {submitError && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {submitError}
                  </div>
                )}
              </td>

            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
}

export default CreatePurchaseEntry;