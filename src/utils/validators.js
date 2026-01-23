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

export const validatePurchaseDate = (dateStr) => {
    if (!dateStr) return false;
  
    const inputDate = new Date(dateStr);
    const today = new Date();
  
    // normalize both to start of day (ignore time)
    inputDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
  
    if(inputDate >= today){
      return "";
    }
    return "You cannnot enter past date";
  };
  