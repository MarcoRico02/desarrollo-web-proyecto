import React from 'react'
import Paciente from './Paciente'

const ListadoPacientes = () => {


  return (
    <div className='mb:w-1/2 lg:w-3/5 md:h-screen md:overflow-scroll'>
      <h2 className='font-black text-3x1 text-center'>
        Listado Pacientes
      </h2>
      <p className='text-x1 mt-5 mb-10 text-center'>
        Administra tus {''}
        <span className='text-indigo-600 font-bold'>
          Pacientes y Citas
        </span>
      </p>  
      <Paciente/>
      <Paciente/>
      <Paciente/>
      <Paciente/>
      <Paciente/>
      <Paciente/>
      <Paciente/>
    </div>
  )
}

export default ListadoPacientes