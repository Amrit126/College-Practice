import {useState, useEffect} from 'react'
import {getAllUser} from "../api/user.api"
import "../styles/Users.css"

function Users() {
    const [users, setUsers] = useState([])
    const[loading, setLoading] = useState()
    const[error, setError] = useState(null)

    useEffect(() => {
        const fetchUsers = async () => {
            try{
            setLoading(true)
            const data = await getAllUser()
            setUsers(data)
            }catch(e){
                setError(e)
                console.error(e.message)
            }finally{
                setLoading(false)
            }
        }

        fetchUsers()
        console.log(users)
    }, [])

    function showresult(){
        console.log(users)
    }

    if(error){
        return (
            <div>
                <p>{error.message}</p>
            </div>
        )
    }

  return (
    <div className='users-data h-full'>
    {loading
        ?
        <p>Loading...</p>
        :
        
        users.map((user) => (
    <div className="user-card" key={user.id}>
      <h3>{user.name}</h3>
      <p>Username: @{user.username}</p>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <p>Gender: {user.gender}</p>
      <p>Department: {user.department}</p>
      <p>Country: {user.country}</p>
      <p>Phone: {user.phone}</p>
      <p>Status: {user.active ? "Active" : "Inactive"}</p>
      <p>Newsletter: {user.newsletter ? "Subscribed" : "Not subscribed"}</p>

      <div>
        <strong>Skills:</strong>
        {user.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  ))}
    </div>
  )
}

export default Users