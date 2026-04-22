import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import Error from './Error'
import { usePacienteStore } from './store'
import type { DraftPatient } from './index'

const EMPTY_PATIENT: DraftPatient = {
    name: '',
    caretaker: '',
    email: '',
    date: '',
    symptoms: ''
}

type FormErrors = Partial<Record<keyof DraftPatient, string>>

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i

const validatePatient = (data: DraftPatient): FormErrors => {
    const errors: FormErrors = {}

    if (!data.name.trim()) {
        errors.name = 'El nombre del paciente es obligatorio'
    }

    if (!data.caretaker.trim()) {
        errors.caretaker = 'El nombre del propietario es obligatorio'
    }

    if (!data.email.trim()) {
        errors.email = 'El email es obligatorio'
    } else if (!EMAIL_REGEX.test(data.email)) {
        errors.email = 'El email no es válido'
    }

    if (!data.date.trim()) {
        errors.date = 'La fecha de alta es obligatoria'
    }

    if (!data.symptoms.trim()) {
        errors.symptoms = 'Los síntomas son obligatorios'
    } else if (data.symptoms.trim().length < 8) {
        errors.symptoms = 'Los síntomas deben tener al menos 8 caracteres'
    }

    return errors
}

const Formulario = () => {
    const agregarPaciente = usePacienteStore((state) => state.agregarPaciente)
    const pacienteActivo = usePacienteStore((state) => state.pacienteActivo)
    const actualizarPaciente = usePacienteStore((state) => state.actualizarPaciente)
    const limpiarPacienteActivo = usePacienteStore((state) => state.limpiarPacienteActivo)

    const [formData, setFormData] = useState<DraftPatient>({ ...EMPTY_PATIENT })
    const [errors, setErrors] = useState<FormErrors>({})

    useEffect(() => {
        if (pacienteActivo) {
            setFormData({
                name: pacienteActivo.name,
                caretaker: pacienteActivo.caretaker,
                email: pacienteActivo.email,
                date: pacienteActivo.date,
                symptoms: pacienteActivo.symptoms
            })
            setErrors({})
            return
        }

        setFormData({ ...EMPTY_PATIENT })
        setErrors({})
    }, [pacienteActivo])

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const field = e.target.id as keyof DraftPatient
        const value = e.target.value

        setFormData((prev) => ({
            ...prev,
            [field]: value
        }))

        if (errors[field]) {
            setErrors((prev) => ({
                ...prev,
                [field]: undefined
            }))
        }
    }

    const registrarPaciente = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const validationErrors = validatePatient(formData)
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }

        const payload: DraftPatient = { ...formData }

        if (pacienteActivo) {
            actualizarPaciente(payload)
        } else {
            agregarPaciente(payload)
        }

        setFormData({ ...EMPTY_PATIENT })
        setErrors({})
    }

    const handleCancelar = () => {
        limpiarPacienteActivo()
        setFormData({ ...EMPTY_PATIENT })
        setErrors({})
    }
    
  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
        <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

        <p className="text-lg mt-5 text-center mb-10">
            {pacienteActivo ? 'Edita el Paciente y ' : 'Añade Pacientes y '}
            <span className="text-indigo-600 font-bold">
                {pacienteActivo ? 'Actualiza su informacion' : 'Administralos'}
            </span>
        </p>

        <form 
            className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
            noValidate
            onSubmit={registrarPaciente}
        >
              <div className="mb-5">
                  <label htmlFor="name" className="text-sm uppercase font-bold">
                      Paciente 
                  </label>
                  <input  
                      id="name"
                      className="w-full p-3  border border-gray-100"  
                      type="text" 
                      placeholder="Nombre del Paciente" 
                      value={formData.name}
                      onChange={handleChange}
                  />
                  {errors.name &&
                  <Error>{errors.name}</Error>
                  }
              </div>
              <div className="mb-5">
                <label htmlFor="caretaker" className="text-sm uppercase font-bold">
                    Propietario 
                </label>
                <input  
                    id="caretaker"
                    className="w-full p-3  border border-gray-100"  
                    type="text" 
                    placeholder="Nombre del Propietario" 
                    value={formData.caretaker}
                    onChange={handleChange}
                />
                {errors.caretaker && <Error>{errors.caretaker}</Error>}
              </div>

            <div className="mb-5">
              <label htmlFor="email" className="text-sm uppercase font-bold">
                  Email 
              </label>
              <input  
                  id="email"
                  className="w-full p-3  border border-gray-100"  
                  type="email" 
                  placeholder="Email de Registro" 
                                    value={formData.email}
                                    onChange={handleChange}
              />
                            {errors.email && <Error>{errors.email}</Error>}
            </div>

            <div className="mb-5">
                <label htmlFor="date" className="text-sm uppercase font-bold">
                    Fecha Alta 
                </label>
                <input  
                    id="date"
                    className="w-full p-3  border border-gray-100"  
                    type="date" 
                    value={formData.date}
                    onChange={handleChange}
                />
                {errors.date && <Error>{errors.date}</Error>}
            </div>
            
            <div className="mb-5">
                <label htmlFor="symptoms" className="text-sm uppercase font-bold">
                Síntomas 
                </label>
                <textarea  
                    id="symptoms"
                    className="w-full p-3  border border-gray-100"  
                    placeholder="Síntomas del paciente" 
                    value={formData.symptoms}
                    onChange={handleChange}
                ></textarea>
                {errors.symptoms && <Error>{errors.symptoms}</Error>}
            </div>

            <input
                type="submit"
                className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                value={pacienteActivo ? 'Actualizar Paciente' : 'Guardar Paciente'}
            />

            {pacienteActivo && (
                <button
                    type="button"
                    className="bg-gray-600 w-full p-3 text-white uppercase font-bold hover:bg-gray-700 cursor-pointer transition-colors mt-3"
                    onClick={handleCancelar}
                >
                    Cancelar
                </button>
            )}
        </form> 
    </div>
  )

}

export default Formulario