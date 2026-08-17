export function createWhatsAppLink(baseUrl: string, message: string) {
  return `${baseUrl}?text=${encodeURIComponent(message)}`
}
