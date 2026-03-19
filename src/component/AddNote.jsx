import React from 'react'

const AddNote = ({ heading, setHeading, desc, setDesc, submitHandler }) => {
  return (
     <div className='bg-black'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <div className='flex flex-col gap-3'>
          <h2 className='text-3xl md:text-4xl lg:text-4xl text-white font-bold flex flex-row '>Add Notes</h2>
        <input type='text' placeholder='Enter Notes Heading' value={heading} onChange={(e)=>{setHeading(e.target.value)}} className='px-3 py-3 rounded border-2 self-stretch border-gray-50 text-gray-50 text-2xl w-full md:w-full lg:w-full'/>
        <textarea placeholder='Enter Details Here' value={desc} onChange={(e)=>{setDesc(e.target.value)}} className='px-3 py-2 border-2 self-stretch border-gray-50 text-gray-50 text-2xl rounded'/>
        <button className='bg-white px-3 py-4 rounded w-full active:bg-gray-300 cursor font-bold text-2xl'>Add Note</button>
        </div>
      </form>
      </div>
  )
}

export default AddNote
