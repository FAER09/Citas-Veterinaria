import { useState } from 'react'
import { toast } from 'react-toastify'
import DialogModal from './DialogModal'
import type { Patient } from './index'
import Paciente from './Paciente'
import { usePacienteStore } from './store'

const ListadoPacientes = () => {
  const pacientes = usePacienteStore((state) => state.pacientes)
  const eliminarPaciente = usePacienteStore((state) => state.eliminarPaciente)

  const [pacienteAEliminar, setPacienteAEliminar] = useState<Patient | null>(null)

  const abrirModalEliminar = (paciente: Patient) => {
    setPacienteAEliminar(paciente)
  }

  const cerrarModalEliminar = () => {
    setPacienteAEliminar(null)
  }

  const confirmarEliminacion = () => {
    if (!pacienteAEliminar) {
      return
    }

    eliminarPaciente(pacienteAEliminar.id)
    toast.success(`Paciente "${pacienteAEliminar.name}" eliminado exitosamente.`)
  }

  return (
    <>
      <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll">
        <h2 className="font-black text-3xl text-center">Listado de Pacientes</h2>

        {pacientes.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">No hay pacientes registrados.</p>
        ) : (
          pacientes.map((paciente) => <Paciente key={paciente.id} paciente={paciente} onDelete={abrirModalEliminar} />)
        )}
      </div>

      <DialogModal
        title="Confirmar eliminacion"
        isOpened={Boolean(pacienteAEliminar)}
        onProceed={confirmarEliminacion}
        onClose={cerrarModalEliminar}
        proceedLabel="Si, eliminar"
        closeLabel="Cancelar"
        proceedButtonClassName="bg-red-600 hover:bg-red-700 text-white"
      >
        <p className="text-sm text-gray-600">Revisa la informacion antes de confirmar.</p>

        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-red-800">Paciente a eliminar</p>
          <p className="text-sm text-gray-800">
            <span className="font-semibold">Nombre:</span> {pacienteAEliminar?.name}
          </p>
          <p className="text-sm text-gray-800">
            <span className="font-semibold">Propietario:</span> {pacienteAEliminar?.caretaker}
          </p>
          <p className="text-sm text-gray-800">
            <span className="font-semibold">Email:</span> {pacienteAEliminar?.email}
          </p>
        </div>

        <p className="mt-3 text-sm font-semibold text-red-700">Esta accion no se puede deshacer.</p>
      </DialogModal>
    </>
  )
}

export default ListadoPacientes
