import { useEffect, useState } from 'react'
import { canSpeak, onVoicesChanged, speak, voicesFor } from '../announcer'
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

function VoicePicker({ settings, onChange }: Props) {
  const { t, lang } = useI18n()
  const [voices, setVoices] = useState(() => voicesFor(lang))
  useEffect(() => {
    setVoices(voicesFor(lang))
    return onVoicesChanged(() => setVoices(voicesFor(lang)))
  }, [lang])
  if (!voices.length) return <p className="muted">{t('noVoices')}</p>
  return (
    <label className="setting setting--stack">
      <span>{t('announcerVoice')}</span>
      <span className="row">
        <select
          className="select"
          value={settings.voices?.[lang] ?? ''}
          onChange={(e) => onChange({ voices: { ...settings.voices, [lang]: e.target.value || undefined } })}
        >
          <option value="">{t('voiceDefault')}</option>
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name} ({v.lang})
            </option>
          ))}
        </select>
        <button
          type="button"
          className="iconbtn"
          aria-label={t('readAloud')}
          onClick={() => speak(lang === 'ar' ? 'أهلًا بكم في سهرة الليلة!' : 'Welcome to tonight\'s game!', lang, settings.voices?.[lang])}
        >
          <Icon name="speaker" size={18} />
        </button>
      </span>
    </label>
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
      {canSpeak() && (
        <>
          <label className="setting">
            <span>{t('announcer')}</span>
            <input type="checkbox" className="switch" checked={settings.announcer} onChange={(e) => onChange({ announcer: e.target.checked })} />
          </label>
          {settings.announcer && <VoicePicker settings={settings} onChange={onChange} />}
        </>
      )}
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
