export const validateQuantity = (value) => {
    if (!/^\d+$/.test(value)) {
      return "Please enter only numbers for Quantity.";
    }
    return "";
  };
  
export const validatePurchaseAmount = (value) => {
    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
      return "Please enter only numbers with two decimal places for Purchase Amount.";
    }
    return "";
  };