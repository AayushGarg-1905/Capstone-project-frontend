export const CREATE_PURCHASE_ENTRY_ACTIVE="create-purchase-entry"
export const SHOW_PURCHASE_ENTRY_ACTIVE="show-purchase-entry"

// export const VENDOR_BASE_URL="http://localhost:8088";
// export const MATERIAL_BASE_URL="http://localhost:8087";
export const IMS_BASE_URL="http://localhost:8080/InventoryManagementSystem/api/IMS"

// private String vendorName;
//     private String materialCategoryId;
//     private String materialTypeId;
//     private String brandName;
//     private String unitId;
//     private Integer quantity;
//     private Double purchaseAmount;
 
//     @Temporal(TemporalType.DATE)
//     private Date purchaseDate;
 
//     private String status

export const CREATE_PURCHASE_ENTRY_INITIAL_STATE={
    vendorName: "",
    materialCategoryId: "",
    materialTypeId: "",
    unitId :"",
    brandName: "",
    quantity: "",
    purchaseAmount: "",
    purchaseDate: ""
}

export const SERVICE_URLS={
    "get_vendors":"vendors",
    "get_categories":"categories",
    "getUnits&TypesByCategory":"units-types",
    "create_purchase":"purchase",
    "get_reports":"reports/vendor"
}
