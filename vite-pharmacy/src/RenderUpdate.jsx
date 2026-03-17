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

    return (
            <>
                <h1 className="med-title"> {medicine.name} </h1>
                <p className="med-text">  $ {medicine.price}</p>
                <p className="med-text">  Stock: {medicine.stockQuantity}</p>
                <p className="med-text">  Batch: {medicine.batchNumber}</p>
                <p className="med-text">  Exp: {medicine.expiryDate} </p>

                <button className="action-btn btn-delete" onClick={() => deleteHandler()}>Delete</button>

                <div style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                    <input className="form-input" type="text" name="name" value={med.name} placeholder="Name" onChange={changeHandler} />
                    <input className="form-input" type="number" name="price" value={med.price} placeholder="Price" onChange={changeHandler} />
                    <button className="action-btn btn-add" onClick={() => updateHandler()}> Update </button>
                </div>
            </>
        );

    }
export default RenderUpdate