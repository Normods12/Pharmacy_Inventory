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

    return(<>
        <h1> {medicine.name} </h1>
        <p>  $ {medicine.price}</p>
        <p>  {medicine.stockQuantity}</p>
        <p> {medicine.batchNumber}</p>
        <p> {medicine.expiryDate} </p>
           <input type="number" name="quantity" value={med} placeholder="Quantity" onChange={changeHandler} />
       <button onClick={()=> updateHandler()}> Sell </button>
        </>

        )

    }
export default RenderCashier