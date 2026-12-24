import { useState } from 'react'
import { clearUsed } from '../game/logic'
import { useI18n } from '../i18n'
import type { Settings } from '../types'
import { Icon } from './Icon'

interface Props {
  settings: Settings
  onChange: (patch: Partial<Settings>) => void
}

function Stepper({ label, value, step, min, max, onChange }: { label: string; value: number; step: number; min: number; max: number; onChange: (v: number) => void }) {
  const { t, num } = useI18n()
  return (
    <div className="setting">
      <span>{label}</span>
      <div className="stepper">
        <button className="iconbtn" onClick={() => onChange(Math.max(min, value - step))} disabled={value <= min} aria-label={`${label} −${step}`}>
          <Icon name="minus" />
        </button>
        <output>
          {num(value)}
          {t('seconds')}
        </output>
        <button className="iconbtn" onClick={() => onChange(Math.min(max, value + step))} disabled={value >= max} aria-label={`${label} +${step}`}>
          <Icon name="plus" />
        </button>
      </div>
    </div>
  )
}

export function SettingsPanel({ settings, onChange }: Props) {
  const { t } = useI18n()
  const [cleared, setCleared] = useState(false)
  return (
    <div className="settings">
      <Stepper label={t('timerAsk')} value={settings.askSeconds} step={10} min={10} max={180} onChange={(v) => onChange({ askSeconds: v })} />
      <Stepper label={t('timerSteal')} value={settings.stealSeconds} step={5} min={5} max={90} onChange={(v) => onChange({ stealSeconds: v })} />
      <Stepper label={t('timerCall')} value={settings.callSeconds} step={5} min={10} max={90} onChange={(v) => onChange({ callSeconds: v })} />
      <Stepper label={t('timerPerform')} value={settings.performSeconds} step={10} min={20} max={180} onChange={(v) => onChange({ performSeconds: v })} />
      <label className="setting">
        <span>{t('finalRoundSetting')}</span>
        <input type="checkbox" className="switch" checked={settings.finalRound} onChange={(e) => onChange({ finalRound: e.target.checked })} />
      </label>
      <label className="setting">
        <span>{t('sound')}</span>
        <input type="checkbox" className="switch" checked={settings.sound} onChange={(e) => onChange({ sound: e.target.checked })} />
      </label>
      <label className="setting">
        <span>{t('announcer')}</span>
        <input type="checkbox" className="switch" checked={settings.announcer} onChange={(e) => onChange({ announcer: e.target.checked })} />
      </label>
      <label className="setting">
        <span>{t('banter')}</span>
        <input type="checkbox" className="switch" checked={settings.banter} onChange={(e) => onChange({ banter: e.target.checked })} />
      </label>
      <div className="setting setting--stack">
        <p className="muted">{t('resetHistoryHint')}</p>
        <button
          className="btn btn--ghost"
          onClick={() => {
            clearUsed()
            setCleared(true)
          }}
          disabled={cleared}
        >
          {cleared ? t('resetDone') : t('resetHistory')}
        </button>
      </div>
    </div>
  )
}
