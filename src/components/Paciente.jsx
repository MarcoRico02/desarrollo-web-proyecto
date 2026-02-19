import React from 'react'

const Paciente = () => {
  return (
    <div className='m-3 bg-white shadow-md px-5 py-10 rounded-x1'>
        <p className='font-bold mb-3 text-gray-700 uppercase'>
          Nombre: {''}
          <span className='font-normal normal-case'>
            Hook
          </span>
        </p>
        <p className='font-bold mb-3 text-gray-700 uppercase'>
          Propietario: {''}
          <span className='font-normal normal-case'>
            Juan
          </span>
        </p>
        <p className='font-bold mb-3 text-gray-700 uppercase'>
          Email: {''}
          <span className='font-normal normal-case'>
            marcorico2002@gmail.com
          </span>
        </p>
        <p className='font-bold mb-3 text-gray-700 uppercase'>
          Fecha Alta: {''}
          <span className='font-normal normal-case'>
            10 Febrero 2023
          </span>
        </p>
        <p className='font-bold mb-3 text-gray-700 uppercase'>
          Sintomas: {''}
          <span className='font-normal normal-case'>
            Lorem ipsum dolozr sit amet, consectetur adipisicing elit. Veniam deleniti placeat harum, tenetur reiciendis deserunt libero earum officia! Dicta explicabo eos ea minima qui odio ipsum veniam ipsa ratione consequuntur.
          </span>
        </p>
      </div>
  )
}

export default Paciente