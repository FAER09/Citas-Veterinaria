type PacienteDetalleProps = {
  label: string
  data: string
}

const PacienteDetalle = ({ label, data }: PacienteDetalleProps) => {
  return (
    <p className="font-bold mb-3 text-gray-700 uppercase">
      {label}:{' '}
      <span className="font-normal normal-case">{data}</span>
    </p>
  )
}

export default PacienteDetalle
