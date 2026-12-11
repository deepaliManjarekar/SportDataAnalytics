
import { useState } from 'react'
import './App.css'
import Profile from './components/Profile.jsx'
import "./components/Profile.css"

function App() {

const people = [
  {id: 0, name: "Default User" , age: 30},
  {id: 1, name: "John Doe" , age: 25},
  {id: 2, name: "Jane Smith" , age: 28},
  {id: 3,  name: "Alice Johnson" , age: 32},
  {id: 4, name: "Bob Brown" , age: 27},
  {id: 5, name: "Charlie Davis" , age: 29}
  
];
//const sorted = [...people].sort((a, b) => a.name.localeCompare(b.name));
const filtered = people.filter(person => person.age >= 30);
const [list, setList] = useState(people);
  return (
    <>
   
    <div className="profile-list">

    {
      list.map(person => <Profile key={person.id} name={person.name} />)
    }
      
    </div>
    <button onClick={() => setList(people => [...people, {id: people.length, name: "New User", age: 30}])}>
      Add User
    </button>
 
    </>
  )
}

export default App
