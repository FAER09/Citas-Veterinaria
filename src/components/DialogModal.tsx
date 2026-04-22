import { useEffect, useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'

type DialogModalProps = {
  title: string
  isOpened: boolean
  onProceed: () => void
  onClose: () => void
  children: ReactNode
  proceedLabel?: string
  closeLabel?: string
  proceedButtonClassName?: string
}

const isClickInsideRectangle = (e: MouseEvent<HTMLDialogElement>, element: HTMLElement) => {
  const rectangle = element.getBoundingClientRect()

  return (
    e.clientX > rectangle.left &&
    e.clientX < rectangle.right &&
    e.clientY > rectangle.top &&
    e.clientY < rectangle.bottom
  )
}

const DialogModal = ({
  title,
  isOpened,
  onProceed,
  onClose,
  children,
  proceedLabel = 'Proceed',
  closeLabel = 'Close',
  proceedButtonClassName
}: DialogModalProps) => {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current

    if (!dialog) {
      return
    }

    if (isOpened) {
      if (!dialog.open) {
        dialog.showModal()
      }
      document.body.classList.add('modal-open')
      return
    }

    if (dialog.open) {
      dialog.close()
    }
    document.body.classList.remove('modal-open')
  }, [isOpened])

  useEffect(() => {
    return () => {
      document.body.classList.remove('modal-open')
    }
  }, [])

  const proceedAndClose = () => {
    onProceed()
    onClose()
  }

  const proceedClassName = proceedButtonClassName ?? 'bg-indigo-600 hover:bg-indigo-700 text-white'

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={(e) => {
        if (ref.current && !isClickInsideRectangle(e, ref.current)) {
          onClose()
        }
      }}
      className="dialog-modal fixed left-1/2 top-1/2 m-0 w-[min(92vw,34rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-200 p-0 shadow-2xl"
    >
      <div className="p-6 sm:p-7">
        <h3 className="text-2xl font-black text-gray-900">{title}</h3>

        <div className="mt-4 text-gray-700">{children}</div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto border border-gray-300 text-gray-700 hover:bg-gray-100 font-bold uppercase text-sm py-2.5 px-5 rounded-lg transition-colors"
          >
            {closeLabel}
          </button>

          <button
            type="button"
            onClick={proceedAndClose}
            className={`w-full sm:w-auto font-bold uppercase text-sm py-2.5 px-5 rounded-lg transition-colors ${proceedClassName}`}
          >
            {proceedLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default DialogModal
