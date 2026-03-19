import React from 'react'
import NoteCard from './NoteCard'

const NotesList = ({task,deleteNote}) => {
  return (
    <div className='RightSec flex flex-col bg-black'>
    <h2 className='text-3xl md:text-4xl lg:text-4xl text-white font-bold flex flex-row text-center pb-2'>Recent Notes</h2>
    <div className='flex gap-5 flex-wrap'>
      {task.map((note, idx)=>{
        return <NoteCard idx={idx} key={idx} note={note} deleteNote={deleteNote}/>
      })}
    </div>
      </div>
  )
}

export default NotesList
