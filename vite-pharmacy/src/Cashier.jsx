
import React,{useState} from 'react';
import axios from 'axios';
import RenderCashier from './RenderCashier.jsx'

function Cashier({onDelete,onUpdate,medicines,token}){
return(
        <div className="cashier-container">
             <div className="medicine-grid">
                 {medicines.map(m => (
                    <div className="medicine-card" key={m.id}>
                        <RenderCashier onDelete={onDelete} onUpdate={onUpdate} medicine={m} token={token} />
                   </div>
                 ))}
            </div>
        </div>
    )

    }
export default Cashier