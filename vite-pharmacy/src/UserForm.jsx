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

return(<div>
    <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={med.name} placeholder="Name" onChange={changeHandler} />
                <input type="text" name="batchNumber" value={med.batchNumber} placeholder="Batch Number" onChange={changeHandler} />

        <input type="number" name="stockQuantity" value={med.stockQuantity} placeholder="Stock Quantity" onChange={changeHandler} />

        <input type="number" name="price" value={med.price} placeholder="Price" onChange={changeHandler} />

        <input type="date" name="date" value={med.date} placeholder="Date" onChange={changeHandler} />
        <button type="submit"> ADD </button>
        </form>
    </div>

    )

    }
export default UserForm