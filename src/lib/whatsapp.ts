/** Monta link do WhatsApp com mensagem pronta. */

export function whatsappHref(baseUrl: string, text?: string): string {
  const trimmed = baseUrl?.trim()
  if (!trimmed || trimmed === '#') return '#'

  if (!text?.trim()) return trimmed

  const message = text.trim()

  try {
    const url = new URL(trimmed)
    const host = url.hostname.replace(/^www\./, '')

    // wa.me/5511... ou api.whatsapp.com/send?phone=
    if (
      host === 'wa.me' ||
      host === 'api.whatsapp.com' ||
      host === 'whatsapp.com'
    ) {
      url.searchParams.set('text', message)
      return url.toString()
    }
  } catch {
    // URL inválida — cai no compose genérico
  }

  // Grupo (chat.whatsapp.com) não aceita text= — abre o app com a mensagem pronta
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}
