'use client'

import Script from 'next/script'
import { FormEvent, useCallback, useEffect, useRef, useState } from 'react'

type TurnstileOptions = {
  sitekey: string
  action?: string
  theme?: 'light' | 'dark' | 'auto'
  language?: string
  callback?: (token: string) => void
  'expired-callback'?: () => void
  'error-callback'?: () => void
}

type Turnstile = {
  render: (container: HTMLElement, options: TurnstileOptions) => string
  reset: (widgetId?: string) => void
  remove: (widgetId?: string) => void
}

declare global {
  interface Window {
    turnstile?: Turnstile
  }
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''

export function ContactForm() {
  const captchaRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const [scriptReady, setScriptReady] = useState(false)
  const [token, setToken] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const renderCaptcha = useCallback(() => {
    if (!SITE_KEY || !captchaRef.current || !window.turnstile || widgetId.current) return
    widgetId.current = window.turnstile.render(captchaRef.current, {
      sitekey: SITE_KEY,
      action: 'contato',
      theme: 'dark',
      language: 'pt-br',
      callback: setToken,
      'expired-callback': () => setToken(''),
      'error-callback': () => setToken(''),
    })
  }, [])

  useEffect(() => {
    if (scriptReady) renderCaptcha()
  }, [scriptReady, renderCaptcha])

  useEffect(
    () => () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current)
      widgetId.current = null
    },
    [],
  )

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (!token) {
      setStatus('error')
      setError('Confirme que você não é um robô antes de enviar.')
      return
    }

    setStatus('sending')
    setError('')

    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          company: data.get('company'),
          message: data.get('message'),
          website: data.get('website'),
          page: window.location.href,
          token,
        }),
      })
      const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
      if (!res.ok || !result?.ok) throw new Error(result?.error || 'Não foi possível enviar agora.')

      form.reset()
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Não foi possível enviar agora.')
    } finally {
      setToken('')
      if (widgetId.current) window.turnstile?.reset(widgetId.current)
    }
  }

  if (status === 'sent') {
    return (
      <div className='contact-form-done' role='status'>
        <strong>Mensagem enviada!</strong>
        <p>Obrigado pelo contato. Respondemos em breve no e-mail que você informou.</p>
        <button type='button' className='btn btn-ghost' onClick={() => setStatus('idle')}>
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <>
      <Script
        src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        strategy='afterInteractive'
        onReady={() => setScriptReady(true)}
      />
      <form className='contact-form' onSubmit={handleSubmit}>
        <div className='contact-form-row'>
          <label>
            <span>Nome</span>
            <input name='name' type='text' autoComplete='name' required minLength={2} maxLength={120} />
          </label>
          <label>
            <span>E-mail</span>
            <input name='email' type='email' autoComplete='email' required maxLength={254} />
          </label>
        </div>
        <label>
          <span>
            Empresa <small>(opcional)</small>
          </span>
          <input name='company' type='text' autoComplete='organization' maxLength={120} />
        </label>
        <label>
          <span>O que você precisa construir?</span>
          <textarea name='message' rows={5} required minLength={10} maxLength={5000} />
        </label>

        {/* Armadilha para robôs: invisível para pessoas e leitores de tela. */}
        <div className='contact-form-trap' aria-hidden='true'>
          <label>
            Site
            <input name='website' type='text' tabIndex={-1} autoComplete='off' />
          </label>
        </div>

        <div ref={captchaRef} className='contact-form-captcha' />

        {status === 'error' && error ? (
          <p className='contact-form-error' role='alert'>
            {error}
          </p>
        ) : null}

        <button type='submit' className='btn btn-primary' disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
        </button>
      </form>
    </>
  )
}
