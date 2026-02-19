import Header from './components/Header'
import ListadoPacientes from './components/ListadoPacientes'
import Formulario from './components/Formulario'
import { useState } from 'react';

function App() {
  const [pacientes, setPacientes] = useState([])
  return (
    <>
     <Header/>
     <div className="flex">
       <Formulario
       pacientes = {pacientes}
       setPacientes= {setPacientes}
       />
       <ListadoPacientes/>
     </div>      
    </>
    
  )
}

export default App
