import { useState } from 'react'
import { Confetti } from '../components/fx'
import { Icon, type IconName } from '../components/Icon'
import { Sheet } from '../components/Sheet'
import { useI18n } from '../i18n'
import { sfx } from '../sound'
import { formatPrice, perGame, PRODUCTS, saving, type Product } from '../store/catalog'
import { provider, type PayMethod } from '../store/payments'
import { useWallet } from '../store/wallet'

const METHOD_ICONS: Record<PayMethod, IconName> = { applepay: 'phone', mada: 'card', stcpay: 'phone', card: 'card' }

interface Props {
  open: boolean
  onClose: () => void
  /** Shown above the products, e.g. "You're out of games". */
  reason?: string
  /** Called after a successful purchase. */
  onBought?: () => void
}

export function Store({ open, onClose, reason, onBought }: Props) {
  const { t, num, lang } = useI18n()
  const wallet = useWallet()
  const [product, setProduct] = useState<Product | null>(null)
  const [status, setStatus] = useState<'idle' | 'paying' | 'done' | 'failed'>('idle')
  const [burst, setBurst] = useState(0)

  const gamesLabel = (n: number) => (n === 1 ? t('oneGame') : t('nGames', { n }))

  const pay = async (method: PayMethod) => {
    if (!product) return
    setStatus('paying')
    const res = await wallet.buy(product.id, method)
    if (res.ok) {
      setStatus('done')
      sfx.coin()
      setBurst(Date.now())
    } else setStatus('failed')
  }

  const closeCheckout = () => {
    const bought = status === 'done'
    setProduct(null)
    setStatus('idle')
    if (bought) {
      onClose()
      onBought?.()
    }
  }

  return (
    <>
      <Sheet open={open && !product} onClose={onClose} title={t('storeTitle')}>
        {reason && <p className="store__reason">{reason}</p>}
        <div className="store__balance">
          <Icon name="ticket" size={22} />
          <span>{t('balance')}</span>
          <strong>{gamesLabel(wallet.credits)}</strong>
        </div>
        <p className="sheet__text">{t('storeHint')}</p>
        <ul className="products">
          {PRODUCTS.map((p) => (
            <li key={p.id}>
              <button className={`product ${p.badge ? `is-${p.badge}` : ''}`} onClick={() => setProduct(p)}>
                {p.badge && <span className="product__badge">{t(p.badge)}</span>}
                <span className="product__games">
                  <span className="product__n">{num(p.games)}</span>
                  <span>{p.games === 1 ? t('gameWord') : t('gamesWord')}</span>
                </span>
                <span className="product__price">{formatPrice(p.price, lang)}</span>
                <span className="product__per">
                  {p.games > 1 ? `${t('perGame', { price: formatPrice(perGame(p), lang) })} · ${t('save', { n: saving(p) })}` : ' '}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet open={!!product} onClose={closeCheckout} title={t('checkoutTitle')}>
        {product && (
          <div className="checkout">
            {provider.demo && <p className="checkout__demo">{t('demoBanner')}</p>}
            <div className="checkout__summary">
              <span>{gamesLabel(product.games)}</span>
              <strong>{formatPrice(product.price, lang)}</strong>
            </div>
            {status === 'done' ? (
              <div className="checkout__done">
                <span className="checkout__tick">
                  <Icon name="check" size={40} />
                </span>
                <p>{t('paid', { n: gamesLabel(product.games) })}</p>
                <button className="btn btn--primary btn--xl" onClick={closeCheckout}>
                  {t('done')}
                </button>
              </div>
            ) : (
              <>
                <p className="dock__label">{t('payWith')}</p>
                <div className="methods">
                  {provider.methods.map((m) => (
                    <button key={m} className={`method method--${m}`} disabled={status === 'paying'} onClick={() => pay(m)}>
                      <Icon name={METHOD_ICONS[m]} size={20} />
                      {t(`m_${m}` as 'm_card')}
                    </button>
                  ))}
                </div>
                {status === 'paying' && <p className="checkout__paying">{t('paying')}</p>}
                {status === 'failed' && <p className="checkout__failed">{t('payFailed')}</p>}
              </>
            )}
          </div>
        )}
      </Sheet>
      <Confetti fire={burst} amount={80} />
    </>
  )
}
