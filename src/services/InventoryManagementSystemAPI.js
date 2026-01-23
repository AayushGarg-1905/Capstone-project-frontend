import axios from "axios"
import { SERVICE_URLS, IMS_BASE_URL } from "../utils/constants";


export const fetchVendors =async()=>{
    const respData = await axios.get(`${IMS_BASE_URL}/${SERVICE_URLS.get_vendors}`);
    console.log(respData);
    return respData.data;
}

export const fetchMaterialCategories = async()=>{
    const respData = await axios.get(`${IMS_BASE_URL}/${SERVICE_URLS.get_categories}`);
    console.log(respData);
    return respData.data;
}

export const fetchMaterialTypesUnitsByCategory = async(categoryId)=>{
    const respData = await axios.get(`${IMS_BASE_URL}/${SERVICE_URLS["getUnits&TypesByCategory"]}/${categoryId}`);
    console.log(respData);
    return respData.data;
}


export const createPurchaseEntry=async(formData)=>{
    const respData = await axios.post(`${IMS_BASE_URL}/${SERVICE_URLS.create_purchase}`,formData);
    console.log("create purchase resp :",respData);
    return;
}