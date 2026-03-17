import React,{useState} from 'react';
import axios from 'axios';

function RenderCashier({onUpdate,medicine,token}){

    const [med,setMed] = useState(0)

       function changeHandler(event){
             const {name,value} = event.target
             setMed(value);
             }

    function updateHandler(){
                const config = {headers : {Authorization : `Bearer ${token}`},  params: { quantity: med } } ;

                axios.put(`http://localhost:8080/medicine/${medicine.id}/sell`,null,config)
                .then(response =>
                { onUpdate(response.data)
                    alert("Edited...!")
                    }
                    )
                .catch(error => console.error("Error Updating",error)
                    )

        }

   return(
       <>
           <h1 className="med-title"> {medicine.name} </h1>
           <p className="med-text">  $ {medicine.price}</p>
           <p className="med-text">  Stock: {medicine.stockQuantity}</p>
           <p className="med-text">  Batch: {medicine.batchNumber}</p>
           <p className="med-text">  Exp: {medicine.expiryDate} </p>

           <input
               className="form-input"
               type="number"
               name="quantity"
               value={med}
               placeholder="Qty"
               onChange={changeHandler}
           />
           <button className="action-btn btn-sell" onClick={()=> updateHandler()}> Sell </button>
       </>
   )

    }
export default RenderCashier