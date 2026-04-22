import type { Patient } from './index'
import PacienteDetalle from './PacienteDetalle'
import { usePacienteStore } from './store'

type PacienteProps = {
  paciente: Patient
  onDelete: (paciente: Patient) => void
}

const Paciente = ({ paciente, onDelete }: PacienteProps) => {
  const establecerPacienteActivo = usePacienteStore((state) => state.establecerPacienteActivo)

  const handleDeleteClick = () => {
    onDelete(paciente)
  }

  const handleEditClick = () => {
    establecerPacienteActivo(paciente)
  }

  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
      <PacienteDetalle label="Nombre" data={paciente.name} />
      <PacienteDetalle label="Propietario" data={paciente.caretaker} />
      <PacienteDetalle label="Email" data={paciente.email} />
      <PacienteDetalle label="Fecha Alta" data={paciente.date || ''} />
      <PacienteDetalle label="Sintomas" data={paciente.symptoms} />

      <div className="flex flex-col lg:flex-row gap-3 justify-between mt-10">
        <button
          type="button"
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
          onClick={handleEditClick}
        >
          Editar
        </button>

        <button
          type="button"
          className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
          onClick={handleDeleteClick}
        >
          Eliminar
        </button>
      </div>
    </div>
  )
}

export default Paciente
