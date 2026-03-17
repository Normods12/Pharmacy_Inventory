
import React,{useState} from 'react';
import axios from 'axios';
import RenderUpdate from './RenderUpdate.jsx'

function UserList({onDelete,onUpdate,medicines,token}){
return (
        <div className="cashier-container">
            <div className="medicine-grid">
                {medicines.map(m => (
                    <div className="medicine-card" key={m.id}>
                        <RenderUpdate onDelete={onDelete} onUpdate={onUpdate} medicine={m} token={token} />
                    </div>
                ))}
            </div>
        </div>
    );

    }
export default UserList