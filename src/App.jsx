import { useState,useEffect } from "react"
import 'font-awesome/css/font-awesome.min.css'
const App = () => {
  const fetchData =()=>{
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/users')

    .then((response)=>response.json())
    
    .then((users)=>{
      console.log(users)
      setUserData(users)
      setLoading(false)
    })

    .catch((error)=>{
        console.log(error)
        setLoading(false)
    })
  }
  const [userdata , setUserData] = useState ([])
  const [laoding, setLoading]=useState(false)
      useEffect(()=>{
        fetchData()
      },[])
  return (
    <div>
      <div style={{ width: '70%', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center' }}>Apna Qazi</h1>
        
        <button
         onClick={fetchData}
          style={{
            border: 'none',
            padding: '12px 32px',
            background: 'blue',
            borderRadius: '5px',
            color: 'white',
            fontSize: '18px'
          }}>
          Data Fetch
        </button>
            <div style={{
            marginTop:24,
            display:'flex',
            flexDirection:'column',
            gap:20
            }}>
              {
                laoding && 
                <i className="fa fa-spinner" style={{fontSize:50}}></i>
              }
              {
                userdata.map((user)=>(
            <div key={user.id} style={{
                  border:'1px solid #ccc',
                  padding:16,
                  boxShadow:'0 0 10px #ddd',
                  background:'white',
                  borderRadius:3
            }}>
              <h1 style={{padding:0,margin:0}}>{user.name}</h1>
              <p style={{padding:0,margin:0,color:'dodgerblue'}}>Email:{user.email }</p>
              <p style={{padding:0,margin:0,color:'gray'}}>Phone:{user.phone}</p>  
              <p style={{padding:0,margin:0,color:'gray'}}>ID:{user.id}</p>  
              <p style={{padding:0,margin:0,color:'gray'}}>Website:{user.website}</p>  
               
            </div>  
                ))
              }
            
          </div>
      </div>
    </div>
  )
}

export default App