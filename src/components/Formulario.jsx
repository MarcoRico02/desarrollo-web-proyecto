import React, { useState } from "react";
import { toast } from "react-toastify";
import { z } from "zod";

const getInitialValue = (pacienteEditando, field) => {
  if (pacienteEditando) {
    return pacienteEditando[field] || "";
  }
  return "";
};

const Formulario = ({ pacienteEditando, setPacienteEditando, agregarPaciente }) => {
  const [nombre, setNombre] = useState(() => getInitialValue(pacienteEditando, "nombre"));
  const [propietario, setPropietario] = useState(() => getInitialValue(pacienteEditando, "propietario"));
  const [email, setEmail] = useState(() => getInitialValue(pacienteEditando, "email"));
  const [fecha, setFecha] = useState(() => getInitialValue(pacienteEditando, "fecha"));
  const [sintomas, setSintomas] = useState(() => getInitialValue(pacienteEditando, "sintomas"));
  const [error, setError] = useState({});

  React.useEffect(() => {
    if (pacienteEditando) {
      setNombre(pacienteEditando.nombre || "");
      setPropietario(pacienteEditando.propietario || "");
      setEmail(pacienteEditando.email || "");
      setFecha(pacienteEditando.fecha || "");
      setSintomas(pacienteEditando.sintomas || "");
    } else {
      setNombre("");
      setPropietario("");
      setEmail("");
      setFecha("");
      setSintomas("");
    }
  }, [pacienteEditando]);

  const notify = () => toast(pacienteEditando ? "Paciente actualizado con éxito" : "Paciente agregado con éxito");
  const pacienteSchema = z.object({
    nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),

    propietario: z
      .string()
      .min(5, "El propietario debe tener al menos 5 caracteres"),

    email: z.string().email("El email no es válido"),

    fecha: z
      .string()
      .refine((value) => !isNaN(Date.parse(value)), {
        message: "La fecha no es válida",
      })
      .refine((value) => new Date(value) <= new Date(), {
        message: "La fecha no puede ser futura",
      }),

    sintomas: z
      .string()
      .min(10, "Describe los síntomas con al menos 10 caracteres"),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const resultado = pacienteSchema.safeParse({
      nombre,
      propietario,
      email,
      fecha,
      sintomas,
    });

    if (!resultado.success) {
      console.log(resultado.error.format());
      setError(resultado.error.format());
      return;
    }

    setError(false);
    console.log("nombre:", nombre, "tiene numero?", /\d/.test(nombre));
    const objetoPaciente = {
      nombre,
      propietario,
      email,
      fecha,
      sintomas,
    };

    agregarPaciente(objetoPaciente);
    setError(false);
    setNombre("");
    setPropietario("");
    setEmail("");
    setFecha("");
    setSintomas("");
    setPacienteEditando(null);
    notify();
    console.log(`Todo fino`);
  };

  const handleCancel = () => {
    setPacienteEditando(null);
    setNombre("");
    setPropietario("");
    setEmail("");
    setFecha("");
    setSintomas("");
    setError({});
  };

  return (
    <div className="md:w-1/2 lg:w-2/5 px-4">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden mt-8">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
          <h2 className="font-bold text-2xl text-white text-center">
            {pacienteEditando ? "Editar Paciente" : "Nuevo Paciente"}
          </h2>
          <p className="text-indigo-100 text-center text-sm mt-1">
            {pacienteEditando ? "Actualiza los datos del paciente" : "Ingresa los datos del paciente"}
          </p>
        </div>

        <form className="p-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide" htmlFor="mascota">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                Nombre de la Mascota
              </span>
            </label>
            <input type="text" id="mascota" placeholder="Ej: Max, Luna, Buddy..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-400" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            {error?.nombre?._errors[0] && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{error.nombre._errors[0]}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide" htmlFor="propietario">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                Nombre del Propietario
              </span>
            </label>
            <input type="text" id="propietario" placeholder="Ej: Juan Pérez" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-400" value={propietario} onChange={(e) => setPropietario(e.target.value)} />
            {error?.propietario?._errors[0] && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{error.propietario._errors[0]}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide" htmlFor="email">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Correo Electrónico
              </span>
            </label>
            <input type="email" id="email" placeholder="juan@ejemplo.com" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-400" value={email} onChange={(e) => setEmail(e.target.value)} />
            {error?.email?._errors[0] && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{error.email._errors[0]}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide" htmlFor="Alta">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                Fecha de Alta
              </span>
            </label>
            <input type="date" id="Alta" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            {error?.fecha?._errors[0] && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{error.fecha._errors[0]}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide" htmlFor="sintomas">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Síntomas
              </span>
            </label>
            <textarea id="sintomas" placeholder="Describe los síntomas del paciente..." rows="3" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-400 resize-none" value={sintomas} onChange={(e) => setSintomas(e.target.value)}></textarea>
            {error?.sintomas?._errors[0] && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{error.sintomas._errors[0]}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <input type="submit" className={`flex-1 py-3 px-6 rounded-lg font-bold uppercase tracking-wider transition-all ${pacienteEditando ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg'}`} value={pacienteEditando ? "Guardar Cambios" : "Agregar Paciente"} />
            {pacienteEditando && (
              <button type="button" onClick={handleCancel} className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-bold uppercase tracking-wider transition-all">Cancelar</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Formulario;
