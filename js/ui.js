import { icon } from './icons.js'

export function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}

export function money(n) {
  return n === 0 ? 'Gratis' : '$' + n
}

// Copia texto con fallback cuando el Clipboard API está bloqueado (iframe/preview)
export function copyLink(text = location.href) {
  try {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text))
      return
    }
  } catch (_) {}
  fallbackCopy(text)
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  } catch (_) {}
}

export function avatar(initials, size = 40) {
  return `<div class="avatar-ph" style="width:${size}px;height:${size}px;font-size:${size * 0.36}px" aria-hidden="true">${esc(initials)}</div>`
}

export function stars(rating, size = 16) {
  let out = '<span class="stars">'
  for (let i = 1; i <= 5; i++) {
    out += `<span style="opacity:${i <= Math.round(rating) ? 1 : 0.25}">${icon('star', size)}</span>`
  }
  return out + '</span>'
}

// ----- Toast -----
export function toast(msg) {
  let wrap = document.getElementById('toast-wrap')
  if (!wrap) {
    wrap = document.createElement('div')
    wrap.id = 'toast-wrap'
    document.body.appendChild(wrap)
  }
  const t = document.createElement('div')
  t.className = 'toast'
  t.textContent = msg
  wrap.appendChild(t)
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300) }, 2400)
}

// ----- Modal -----
export function openModal(html, { wide = false } = {}) {
  closeModal()
  const overlay = document.createElement('div')
  overlay.className = 'modal-overlay'
  overlay.id = 'modal-overlay'
  overlay.innerHTML = `<div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`
  document.body.appendChild(overlay)
  document.body.style.overflow = 'hidden'
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal() })
  overlay.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal))
  return overlay
}

export function closeModal() {
  const o = document.getElementById('modal-overlay')
  if (o) o.remove()
  document.body.style.overflow = ''
}

export function modalHeader(title) {
  return `<div class="modal-head"><h3 style="font-size:1.2rem">${esc(title)}</h3><button class="modal-close" data-close aria-label="Cerrar">${icon('x', 22)}</button></div>`
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal() })
