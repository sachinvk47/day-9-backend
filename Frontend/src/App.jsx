import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import axios from "axios";


function App() {

  const [ notes, setNotes ] = useState([
    {
      title: "test title",
      description: "test description"
    },
    {
      title: "test title",
      description: "test description"
    },
    {
      title: "test title",
      description: "test description"
    },
    {
      title: "test title",
      description: "test description"
    },
  ])

  function fetchNotes(){
   axios.get('http://localhost:3000/api/notes')
  .then((res)=>{
    setNotes(res.data.notes)
  })
  }
  useEffect(()=>{
    fetchNotes()
  },[])
  
 function handleSubmit(e){
  e.preventDefault()

  const { title, description } = e.target.elements

  console.log(title.value, description.value)
  axios.post("http://localhost:3000/api/notes",{
    title:title.value,
    description:description.value
  })
  .then(res=>{
    console.log(res.data)
    fetchNotes()
  })
}

function handleDeleteNote(noteId){
    axios.delete("http://localhost:3000/api/notes/" + noteId)
    .then(res => {
        console.log(res.data)
        fetchNotes()
    })
}

// function handleSubmit(e){
//   e.preventDefault()
//   console.log("clicked")

//   const title = e.target.title.value
//   const description = e.target.description.value

//   console.log("Title:", title)
//   console.log("Description:", description)
// }





  return (
    <>

    <form className= 'note-create-form' onSubmit = {handleSubmit}>
      <input name='title' type="text" placeholder='enter title' />
      <input name='description' type="text" placeholder='enter description' />
      <button type='submit'>create note</button>
    </form>

      <div className="notes">
     {
        notes.map(note => {
          return (
            <div className="note">
              <h1>{note.title}</h1>
              <p>{note.description}</p>
              <button onClick={()=>{handleDeleteNote(note._id)}}>Delete</button>
            </div>
          )
        })
      }
  </div>
    </>
  )
}

export default App
