import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './Login.jsx'
import Register from './Register.jsx'
import { jwtDecode } from 'jwt-decode'
import axios from 'axios'
import UserForm from './UserForm'
import UserList from './UserList'
import Cashier from './Cashier.jsx'

function App() {
const [token, setToken] = useState(localStorage.getItem("AppToken") || "");
    const [showLogin, setShowLogin] = useState(true);
    const [medicines,setMedicines] = useState([]);
    const [role,setRole] = useState("");

    useEffect(()=>{
        if (token && token !== "") {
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
        }
        else {
                // If there is no token (logged out), make sure the screen is cleared
                setRole("");
                setMedicines([]);
            }
        },[token,role]
        )




    function handleLoginSuccess(newToken) {
        localStorage.setItem("AppToken", newToken);
        setToken(newToken);
        try {
                const decoded = jwtDecode(newToken);
                setRole(decoded.role);
            } catch (error) {
                console.error("Error decoding token on login", error);
            }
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
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', paddingBottom: '50px' }}>

      {/* 🌟 Professional Navigation Bar */}
      <nav style={{
          backgroundColor: '#2c3e50',
          color: 'white',
          padding: '15px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>

          <h2 style={{ margin: 0, fontSize: '24px', letterSpacing: '1px' }}>
              💊 MediCore Inventory
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{
                  backgroundColor: '#34495e',
                  padding: '6px 15px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  border: '1px solid #455a64'
              }}>
                  Logged in as: {role}
              </span>

              <button
                  onClick={handleLogout}
                  className="action-btn btn-delete"
                  style={{ margin: 0, padding: '8px 20px' }}
              >
                  Logout
              </button>
          </div>
      </nav>

      {/* 📦 Main Dashboard Content */}
      <div style={{ marginTop: '20px' }}>

          {role === "CASHIER" && (
              <Cashier onUpdate={updateMed} medicines={medicines} token={token} />
          )}

          {role === "PHARMACIST" && (
              <>
                  <UserForm onAdd={addMed} token={token} />
                  <UserList onDelete={deleteMed} onUpdate={updateMed} medicines={medicines} token={token}  />
              </>
          )}

      </div>
    </div>
  )
}

export default App
