import { useEffect, useRef, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import { Icon } from './Icon'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

/** A modal sheet built on <dialog>: slides up from the bottom on phones, centred on larger screens. */
export function Sheet({ open, onClose, title, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useI18n()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="sheet"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      {open && (
        <div className="sheet__body">
          <header className="sheet__head">
            <h2>{title}</h2>
            <button className="iconbtn" onClick={onClose} aria-label={t('close')}>
              <Icon name="close" />
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  )
}

/** Yes/no confirmation built on Sheet. */
export function Confirm({
  open,
  message,
  confirmLabel,
  onConfirm,
  onClose,
}: {
  open: boolean
  message: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}) {
  const { t } = useI18n()
  return (
    <Sheet open={open} onClose={onClose} title={confirmLabel}>
      <p className="sheet__text">{message}</p>
      <div className="row">
        <button className="btn btn--ghost" onClick={onClose}>
          {t('back')}
        </button>
        <button
          className="btn btn--danger"
          onClick={() => {
            onConfirm()
            onClose()
          }}
        >
          {confirmLabel}
        </button>
      </div>
    </Sheet>
  )
}
