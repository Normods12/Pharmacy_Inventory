
import React,{useState} from 'react';
import axios from 'axios';
import RenderCashier from './RenderCashier.jsx'

function Cashier({onDelete,onUpdate,medicines,token}){

return(
    <div>

         {
        medicines.map(
            m =>

        (
            <div key={m.id}>
            <RenderCashier onDelete={onDelete} onUpdate={onUpdate} medicine={m} token={token} />
           </div>
           )
       )


        }
    </div>
    )

    }
export default Cashier