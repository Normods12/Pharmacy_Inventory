import React,{useState} from 'react';
import axios from 'axios';

function RenderUpdate({onDelete,onUpdate,medicine,token}){

    const [med,setMed] = useState({name:medicine.name,price:medicine.price})

       function changeHandler(event){
             const {name,value} = event.target
             setMed(m => ({...m,[name]:value}));
             }

    function deleteHandler(){
                const config = {headers : {Authorization : `Bearer ${token}`}}
                axios.delete(`http://localhost:8080/medicine/${medicine.id}`,config)
                .then(response =>
                { onDelete(medicine.id)
                    alert("Deleted...!")
                    }
                    )
                .catch(error => console.error("Error Deleting",error)
                    )
        }

    function updateHandler(){
                const config = {headers : {Authorization : `Bearer ${token}`}}
                axios.put(`http://localhost:8080/medicine/${medicine.id}`,med,config)
                .then(response =>
                { onUpdate(response.data)
                    alert("Edited...!")
                    }
                    )
                .catch(error => console.error("Error Deleting",error)
                    )

        }

    return(<>
        <h1> {medicine.name} </h1>
        <p>  $ {medicine.price}</p>
        <p>  {medicine.stockQuantity}</p>
        <p> {medicine.batchNumber}</p>
        <p> {medicine.expiryDate} </p>
        <button onClick={() => deleteHandler()}>Delete</button>
           <input type="text" name="name" value={med.name} placeholder="Name" onChange={changeHandler} />

            <input type="number" name="price" value={med.price} placeholder="Price" onChange={changeHandler} />
       <button onClick={()=> updateHandler()}> Update </button>
        </>

        )

    }
export default RenderUpdate