import React, { useState } from "react";
import { toast } from "react-toastify";

const AgendarCita = ({ pacientes, agregarCita, citas }) => {
  const [pacienteId, setPacienteId] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [motivo, setMotivo] = useState("");
  const [duracion, setDuracion] = useState("30");

  const duraciones = [
    { value: "15", label: "15 minutos" },
    { value: "30", label: "30 minutos" },
    { value: "45", label: "45 minutos" },
    { value: "60", label: "1 hora" },
    { value: "90", label: "1 hora 30 minutos" },
    { value: "120", label: "2 horas" },
  ];

  // IA: Copilot sugirió este handler para validar campos requeridos
  // y usar toast parafeedback al usuario
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!pacienteId || !fecha || !hora || !motivo) {
      toast.error("Por favor completa todos los campos");
      return;
    }

    const paciente = pacientes.find(p => p.id === parseInt(pacienteId));
    if (!paciente) {
      toast.error("Paciente no encontrado");
      return;
    }

    // Verificar si ya existe una cita a la misma hora
    const citaExistente = citas.find(c => 
      c.fecha === fecha && c.hora === hora
    );
    
    if (citaExistente) {
      toast.error("Ya existe una cita programada a esta hora");
      return;
    }

    const nuevaCita = {
      id: Date.now(),
      pacienteId: parseInt(pacienteId),
      nombrePaciente: paciente.nombre,
      fecha,
      hora,
      motivo,
      duracion: parseInt(duracion),
    };

    agregarCita(nuevaCita);
    toast.success("Cita agendada con éxito");

    // Limpiar formulario
    setPacienteId("");
    setFecha("");
    setHora("");
    setMotivo("");
    setDuracion("30");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="font-bold text-xl text-gray-800 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Agendar Cita
        </h3>
        <p className="text-gray-500 text-sm mt-1">Programa una nueva cita</p>
      </div>

      {pacientes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <svg className="w-12 h-12 mx-auto text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p>No hay pacientes registrados.</p>
          <p className="text-sm">Agrega un paciente primero para agendar una cita.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-1 text-sm">
              Paciente
            </label>
            <select
              value={pacienteId}
              onChange={(e) => setPacienteId(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            >
              <option value="">Seleccionar paciente...</option>
              {pacientes.map(p => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1 text-sm">
                Fecha
              </label>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1 text-sm">
                Hora
              </label>
              <input
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1 text-sm">
              Motivo de consulta
            </label>
            <textarea
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Describe el motivo de la cita..."
              rows="2"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1 text-sm">
              Duración estimada
            </label>
            <select
              value={duracion}
              onChange={(e) => setDuracion(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            >
              {duraciones.map(d => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            Agendar Cita
          </button>
        </form>
      )}
    </div>
  );
};

export default AgendarCita;
