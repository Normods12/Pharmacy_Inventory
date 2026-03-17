
import React,{useState} from 'react';
import axios from 'axios';
import RenderUpdate from './RenderUpdate.jsx'

function UserList({onDelete,onUpdate,medicines,token}){

return(
    <div>

         {
        medicines.map(
            m =>

        (  <div key={m.id}>
            <RenderUpdate onDelete={onDelete} onUpdate={onUpdate} medicine={m} token={token} />
            </div>
            )

                      )
        }
    </div>
    )

    }
export default UserList