import React,{useState} from 'react';
import axios from 'axios';

function UserForm({onAdd,token}){

    const [med,setMed] = useState({name:"",batchNumber:"",stockQuantity:0,price:0,expiryDate:""})

    function changeHandler(event){
        const {name,value} = event.target
        setMed(m => ({...m,[name]:value}));
        }

    function handleSubmit(event){
        event.preventDefault();
        const config = {headers : {Authorization : `Bearer ${token}`}}
        axios.post(`http://localhost:8080/medicine`,med,config)
        .then(response =>{
            onAdd(response.data)
            alert("Added...!")
            }
            )
        .catch(error => console.error("Error Adding",error)
            )
        }
return (
        <div className="cashier-container">
            <div className="medicine-card" style={{ width: "100%", maxWidth: "500px", marginBottom: "30px" }}>
                <h2 className="med-title">Add New Medicine</h2>
                <form onSubmit={handleSubmit}>
                    <input className="form-input" type="text" name="name" value={med.name} placeholder="Name" onChange={changeHandler} />
                    <input className="form-input" type="text" name="batchNumber" value={med.batchNumber} placeholder="Batch Number" onChange={changeHandler} />
                    <input className="form-input" type="number" name="stockQuantity" value={med.stockQuantity} placeholder="Stock Quantity" onChange={changeHandler} />
                    <input className="form-input" type="number" name="price" value={med.price} placeholder="Price" onChange={changeHandler} />

                    {/* Fixed 'name' to match your state variable 'expiryDate' */}
                    <input className="form-input" type="date" name="expiryDate" value={med.expiryDate} placeholder="Date" onChange={changeHandler} />

                    <button className="action-btn btn-add" type="submit"> ADD </button>
                </form>
            </div>
        </div>
    );

    }
export default UserForm