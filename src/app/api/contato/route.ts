import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ContactPayload = {
  name: string
  email: string
  company: string
  message: string
  page: string
}

type ParsedBody = {
  payload: ContactPayload
  token: string
  honeypot: string
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function parseBody(body: unknown): ParsedBody | null {
  if (!body || typeof body !== 'object') return null
  const data = body as Record<string, unknown>
  return {
    payload: {
      name: text(data.name, 120),
      email: text(data.email, 254),
      company: text(data.company, 120),
      message: text(data.message, 5000),
      page: text(data.page, 300),
    },
    token: text(data.token, 2048),
    honeypot: text(data.website, 200),
  }
}

function validate({ name, email, message }: ContactPayload): string | null {
  if (name.length < 2) return 'Informe seu nome.'
  if (!EMAIL_RE.test(email)) return 'Informe um e-mail válido.'
  if (message.length < 10) return 'Conte um pouco mais sobre o seu projeto (mínimo de 10 caracteres).'
  return null
}

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret || !token) return false

  const form = new URLSearchParams({ secret, response: token })
  if (ip) form.set('remoteip', ip)

  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body: form, cache: 'no-store' })
    if (!res.ok) return false
    const result = (await res.json()) as { success?: boolean; action?: string }
    return result.success === true && result.action === 'contato'
  } catch (error) {
    console.error('contato: falha ao verificar o Captcha', error)
    return false
  }
}

async function saveToSheet(payload: ContactPayload): Promise<boolean> {
  const url = process.env.SHEETS_WEBHOOK_URL
  const secret = process.env.SHEETS_WEBHOOK_SECRET
  if (!url || !secret) return false

  // O Apps Script responde com um redirect para o resultado; o fetch segue sozinho.
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ secret, ...payload }),
    cache: 'no-store',
  })
  if (!res.ok) return false
  const result = (await res.json().catch(() => null)) as { ok?: boolean } | null
  return result?.ok === true
}

export async function POST(request: Request) {
  const body = parseBody(await request.json().catch(() => null))
  if (!body) {
    return NextResponse.json({ ok: false, error: 'Requisição inválida.' }, { status: 400 })
  }

  // Campo invisível preenchido = robô. Responde como sucesso para não dar pistas.
  if (body.honeypot) return NextResponse.json({ ok: true })

  const invalid = validate(body.payload)
  if (invalid) return NextResponse.json({ ok: false, error: invalid }, { status: 400 })

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? null
  if (!(await verifyTurnstile(body.token, ip))) {
    return NextResponse.json(
      { ok: false, error: 'Não conseguimos confirmar que você não é um robô. Tente de novo.' },
      { status: 400 },
    )
  }

  try {
    if (await saveToSheet(body.payload)) return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('contato: falha ao gravar na planilha', error)
  }

  return NextResponse.json(
    { ok: false, error: 'Não foi possível enviar agora. Tente de novo em alguns minutos.' },
    { status: 502 },
  )
}
