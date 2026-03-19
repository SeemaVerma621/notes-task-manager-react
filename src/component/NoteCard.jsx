import React from 'react'

const NoteCard = ({idx, note, deleteNote}) => {

  return (
    <div key={idx} className='flex justify-between flex-col relative w-40 h-52 lg:w-40 lg:h-52 md:w-40 md:h-40 rounded-xl bg-cover bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)] rounded p-5'>
        
          <div>
          <h2 className='text-black leading-tight font-semibold text-3xl'>{note.heading}</h2>
          <p className='text-black leading-tight font-semibold text-gray-600'>{note.desc}</p>
          </div>
          <button onClick={()=>{
            deleteNote(idx)
          }} className='bg-red-500 text-white active:scale-95 cursor-pointer px-3 py-1 rounded w-full font-semibold'>Delete</button>
        </div>
  )
}

export default NoteCard
