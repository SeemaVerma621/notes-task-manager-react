import { useState } from 'react'
import AddNote from './component/AddNote'
import NotesList from './component/NotesList'

const App = () => {
      const [heading, setHeading] = useState('')
  const [desc, setDesc] = useState('')
    const [task, setTask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({heading, desc})
    setTask(copyTask)
    setHeading("")
    setDesc("")
  }

          const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  
  return (
    <div className='min-h-screen gap-2 p-10 bg-black grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6'>
      <AddNote heading={heading} setHeading={setHeading} desc={desc} setDesc={setDesc} submitHandler={submitHandler}/>
       <div className="hidden md:block w-[2px] bg-white"></div>
      <NotesList task={task} deleteNote={deleteNote} />
    </div>
  )
}

export default App
