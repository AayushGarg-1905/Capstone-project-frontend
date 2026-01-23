import axios from "axios"
import { SERVICE_URLS, VENDOR_BASE_URL, MATERIAL_BASE_URL } from "../utils/constants";


export const fetchVendors =async()=>{

    const respData = await axios.get(`${VENDOR_BASE_URL}/${SERVICE_URLS.get_vendors}`);
    console.log(respData);
    return respData.data;
}

export const fetchMaterialCategories = async()=>{
    const respData = await axios.get(`${MATERIAL_BASE_URL}/${SERVICE_URLS.get_categories}`);
    console.log(respData);
    return respData.data;
}

export const fetchMaterialTypesByCategory = async(categoryId)=>{
    const respData = await axios.get(`${MATERIAL_BASE_URL}/${SERVICE_URLS.getTypesByCategory}${categoryId}`);
    console.log(respData);
    return respData.data;
}

export const fetchMaterialUnitsByCategory = async(categoryId)=>{
    const respData = await axios.get(`${MATERIAL_BASE_URL}/${SERVICE_URLS.getUnitsByCategory}${categoryId}`);
    console.log(respData);
    return respData.data;
}

export const createPurchaseEntry=async(formData)=>{
    console.log("final form data");
    console.log(formData);
    return "create_success";
}