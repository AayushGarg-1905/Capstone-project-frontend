import React,{useState} from 'react';

import {CREATE_PURCHASE_ENTRY_ACTIVE, SHOW_PURCHASE_ENTRY_ACTIVE} from '../src/utils/constants'
import CreatePurchaseEntry from './Components/CreatePurchaseEntry.jsx';
import ShowPurchaseEntry from './Components/ShowPurchaseEntry';
// import '../src/styles/styles.css'
import "./App.css"
function App() {
  const[active,setActive] = useState(null);
  return (
    <div className="App">
      
      <h2>Inventory Management System</h2>

      <div>
        <button className='my-button' onClick={()=>setActive(CREATE_PURCHASE_ENTRY_ACTIVE)}>Create Purchase Entry</button>
        <button className='my-button' onClick={()=>setActive(SHOW_PURCHASE_ENTRY_ACTIVE)}>Show Purchase Entries</button>
      </div>
      {active==CREATE_PURCHASE_ENTRY_ACTIVE? <CreatePurchaseEntry/>:null}
      {active==SHOW_PURCHASE_ENTRY_ACTIVE? <ShowPurchaseEntry/>:null}
      
    </div>
  );
}

export default App;
