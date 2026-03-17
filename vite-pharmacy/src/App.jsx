import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './Login.jsx'
import Register from './Register.jsx'
import {jwtDecode} from 'jwt-decode'
import axios from 'axios'
import UserForm from './UserForm'
import UserList from './UserList'
import Cashier from './Cashier.jsx'

function App() {
const [token, setToken] = useState(localStorage.getItem("AppToken") || "");
    const [showLogin, setShowLogin] = useState(true);
    const [medicines,setMedicines] = useState([]);
    const [role,setRole] = useState("");

    useState(()=>{
        const decoded = jwtDecode(token);
        const newRole = decoded.role;
        setRole(newRole)

        const config = {headers : {Authorization : `Bearer ${token}`}}
        axios.get('http://localhost:8080/medicines',config)
        .then(response =>{
            setMedicines(response.data)
            }
            )
        .catch(error => console.error("Error Fetching",error)
            )
        },[token,role]
        )
    console.log(medicines);



    function handleLoginSuccess(newToken) {
        localStorage.setItem("AppToken", newToken);
        setToken(newToken);
    }

    function handleLogout() {
        localStorage.removeItem("AppToken");
        setToken("");
        setRole("");
        setMedicines([]);
    }

  if (!token) {
      if (showLogin) {
          return <Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setShowLogin(false)} />
      } else {
          return <Register onSwitchToLogin={() => setShowLogin(true)} />
      }
  }

function addMed(newMed){
    setMedicines(m=> [...m,newMed]);
    }

function deleteMed(id){
    setMedicines(m => m.filter(med => med.id != id))
    }

function updateMed(modMed){
    setMedicines(m => m.map(med => med.id == modMed.id ? modMed : med))
    }


  return (
    <>
      <h1> App Name </h1>
      <button onClick={handleLogout}> Logout </button>
      { role == "CASHIER" && (
          <Cashier   onUpdate={updateMed} medicines={medicines} token={token} />
          )
          }
      { role == "PHARMACIST" && (
          <>
                 <UserForm onAdd={addMed} token={token} />
                      <UserList onDelete={deleteMed} onUpdate={updateMed} medicines={medicines} token={token}  />
</>
                )
                }
        </>
  )
}

export default App
