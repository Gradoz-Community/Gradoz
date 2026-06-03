import { mountShell } from './shell.js'
import { icon } from './icons.js'
import { getMyCommunities, getPosts, getLessons, getResources, getReviews, avgRating, addPost, addLesson, addResource } from './data.js'
import { avatar, esc, money, stars, toast, openModal, closeModal, modalHeader } from './ui.js'

const REVENUE = [
  { m: 'Ene', v: 1850 }, { m: 'Feb', v: 2120 }, { m: 'Mar', v: 2580 },
  { m: 'Abr', v: 2310 }, { m: 'May', v: 3040 }, { m: 'Jun', v: 3620 },
]

const QUICK = [
  { key: 'post', icon: 'edit', color: '#446df6', title: 'Publicar', desc: 'Escribe una actualización en el feed' },
  { key: 'lesson', icon: 'video', color: '#e5484d', title: 'Subir lección', desc: 'Sube un video a tu catálogo' },
  { key: 'resource', icon: 'file', color: '#0f8a6f', title: 'Añadir recurso', desc: 'Comparte un archivo descargable' },
  { key: 'invite', icon: 'users', color: '#7c5cff', title: 'Invitar miembros', desc: 'Comparte tu enlace de invitación' },
  { key: 'broadcast', icon: 'megaphone', color: '#e6a700', title: 'Enviar anuncio', desc: 'Notifica a todos por correo' },
  { key: 'payout', icon: 'trending', color: '#22c1a0', title: 'Retirar dinero', desc: 'Transfiere tus ganancias' },
]

function revenueChart(data) {
  const w = 560, h = 200, pad = 28
  const max = Math.max(...data.map(d => d.v)) * 1.1
  const step = (w - pad * 2) / (data.length - 1)
  const x = i => pad + i * step
  const y = v => h - pad - (v / max) * (h - pad * 2)
  const pts = data.map((d, i) => `${x(i)},${y(d.v)}`).join(' ')
  const area = `${pad},${h - pad} ${pts} ${x(data.length - 1)},${h - pad}`
  return `
    <svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="Ingresos mensuales">
      <polygon points="${area}" fill="rgba(68,109,246,.12)" />
      <polyline points="${pts}" fill="none" stroke="#446df6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      ${data.map((d, i) => `<circle cx="${x(i)}" cy="${y(d.v)}" r="4" fill="#446df6" />`).join('')}
      ${data.map((d, i) => `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" class="chart-label">${d.m}</text>`).join('')}
    </svg>`
}

function statCard(label, value, sub, ic, color) {
  return `
    <div class="section-card stat-card">
      <div class="stat-icon" style="background:${color}1a;color:${color}">${icon(ic, 22)}</div>
      <div>
        <div class="stat-value">${value}</div>
        <div class="text-muted" style="font-size:.85rem">${label}</div>
        ${sub ? `<div style="font-size:.78rem;color:#0f8a6f;font-weight:600;margin-top:2px">${sub}</div>` : ''}
      </div>
    </div>`
}

function render() {
  const mine = getMyCommunities()
  const main = mine[0]
  const slug = main?.slug
  const members = mine.reduce((a, c) => a + c.members, 0)
  const mrr = mine.reduce((a, c) => a + c.price * Math.round(c.members * 0.35), 0)
  const lessons = slug ? getLessons(slug).length : 0
  const reviews = slug ? getReviews(slug) : []

  const content = `
    <div class="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 class="page-title">Panel de creador</h1>
        <p class="page-sub">Gestiona tus comunidades, contenido e ingresos.</p>
      </div>
      <a href="/create-community.html" class="btn btn-primary">${icon('plus', 18)} Nueva comunidad</a>
    </div>

    <div class="stat-grid">
      ${statCard('Miembros totales', members.toLocaleString('es'), '+12% este mes', 'users', '#446df6')}
      ${statCard('Ingresos mensuales', '$' + mrr.toLocaleString('es'), '+8% este mes', 'trending', '#0f8a6f')}
      ${statCard('Lecciones publicadas', lessons, null, 'play', '#e6a700')}
      ${statCard('Valoración media', (main?.rating || 0).toFixed(1), `${reviews.length} reseñas`, 'star', '#e5484d')}
    </div>

    <div class="dash-grid">
      <div class="section-card">
        <div class="flex items-center justify-between mb-4">
          <h3 style="font-size:1.1rem">Ingresos</h3>
          <span class="badge badge-gray">Últimos 6 meses</span>
        </div>
        ${revenueChart(REVENUE)}
      </div>

      <div class="section-card">
        <h3 style="font-size:1.1rem" class="mb-4">Acciones rápidas</h3>
        <div class="quick-actions">
          ${QUICK.map(q => `
            <button class="quick-action" data-action="${q.key}" style="--qa:${q.color}">
              <span class="qa-ic">${icon(q.icon, 20)}</span>
              <span class="qa-text">
                <span class="qa-title">${q.title}</span>
                <span class="qa-desc">${q.desc}</span>
              </span>
            </button>`).join('')}
        </div>
      </div>
    </div>

    <div class="section-card">
      <h3 style="font-size:1.1rem" class="mb-4">Tus comunidades</h3>
      <div class="manage-list">
        ${mine.map(c => `
          <div class="manage-row">
            ${avatar(c.initials, 44)}
            <div style="flex:1;min-width:0">
              <div class="post-author">${esc(c.name)}</div>
              <div class="text-muted" style="font-size:.82rem">${c.members.toLocaleString('es')} miembros · ${money(c.price)}${c.price ? '/mes' : ''}</div>
            </div>
            <div class="flex items-center gap-2">
              ${stars(c.rating, 14)}
              <a href="/community.html?c=${c.slug}" class="btn btn-outline btn-sm">Ver</a>
            </div>
          </div>`).join('')}
      </div>
    </div>

    <div class="section-card">
      <h3 style="font-size:1.1rem" class="mb-4">Reseñas recientes</h3>
      ${reviews.length ? reviews.slice(0, 3).map(r => `
        <div class="review-row">
          ${avatar(r.initials, 38)}
          <div style="flex:1">
            <div class="flex items-center gap-2"><span class="post-author" style="font-size:.92rem">${esc(r.author)}</span>${stars(r.rating, 13)}</div>
            <p class="text-muted" style="font-size:.9rem;margin-top:2px">${esc(r.text)}</p>
          </div>
        </div>`).join('') : '<p class="text-muted">Aún no hay reseñas.</p>'}
    </div>`

  mountShell('dashboard', content)
  bindActions(slug)
}

const TITLES = {
  post: 'Publicar en el feed', lesson: 'Subir una lección en video', resource: 'Añadir un recurso',
  invite: 'Invitar miembros', broadcast: 'Enviar un anuncio', payout: 'Retirar ganancias',
}

function bindActions(slug) {
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => openAction(btn.dataset.action, slug))
  })
}

function openAction(key, slug) {
  if (key === 'lesson') return openLessonUpload(slug)
  if (key === 'resource') return openResourceUpload(slug)

  let body = ''
  let confirmLabel = 'Listo'
  if (key === 'post') {
    body = `
      <p class="text-muted mb-4">Comparte una actualización con tus miembros.</p>
      <div class="field"><label>Tu publicación</label><textarea class="textarea" id="action-input" placeholder="¿Qué quieres compartir hoy?"></textarea></div>`
    confirmLabel = 'Publicar'
  } else if (key === 'broadcast') {
    body = `
      <p class="text-muted mb-4">Se enviará por correo a todos tus miembros y aparecerá en sus avisos.</p>
      <div class="field"><label>Mensaje del anuncio</label><textarea class="textarea" id="action-input" placeholder="Escribe tu anuncio..."></textarea></div>`
    confirmLabel = 'Enviar anuncio'
  } else if (key === 'invite') {
    body = `
      <p class="text-muted mb-4">Comparte este enlace para que se unan a tu comunidad.</p>
      <div class="field">
        <label>Enlace de invitación</label>
        <div class="flex gap-2">
          <input class="input" id="invite-link" value="https://gradoz.app/c/${slug}?ref=tu-invitacion" readonly />
          <button class="btn btn-primary" id="copy-invite">Copiar</button>
        </div>
      </div>`
    confirmLabel = 'Listo'
  } else if (key === 'payout') {
    body = `
      <p class="text-muted mb-4">Transfiere tus ingresos disponibles a tu cuenta de PayPal.</p>
      <div class="payout-box">
        <span class="text-muted">Disponible para retirar</span>
        <strong style="font-size:1.6rem">$1.842</strong>
      </div>
      <div class="field"><label>Cuenta de destino</label><input class="input" value="PayPal · tu-correo@ejemplo.com" readonly /></div>
      <p class="text-muted" style="font-size:.8rem">Configura tu cuenta de cobro en Perfil → Facturación y pagos.</p>`
    confirmLabel = 'Retirar a PayPal'
  }

  openModal(`
    ${modalHeader(TITLES[key])}
    <div class="modal-body">
      ${body}
      <button class="btn btn-primary btn-lg btn-block mt-4" id="action-confirm">${confirmLabel}</button>
    </div>`)

  const copy = document.getElementById('copy-invite')
  if (copy) copy.addEventListener('click', () => { import('./ui.js').then(m => m.copyLink(document.getElementById('invite-link').value)); toast('Enlace copiado') })

  document.getElementById('action-confirm').addEventListener('click', () => {
    const input = document.getElementById('action-input')
    if (input && !input.value.trim()) { toast('Completa el campo'); return }
    if (key === 'post' && slug) addPost(slug, input.value.trim(), null)
    closeModal()
    const msg = {
      post: '¡Publicación creada!', invite: 'Enlace listo para compartir',
      broadcast: 'Anuncio enviado a tus miembros', payout: 'Retiro a PayPal en proceso (1-2 días)',
    }[key]
    toast(msg)
  })
}

// ----- Subida de lección en video (con vista previa) -----
function openLessonUpload(slug) {
  openModal(`
    ${modalHeader('Subir una lección en video')}
    <div class="modal-body">
      <p class="text-muted mb-4">Así se verá al subir un video. Tus miembros lo verán en la pestaña Lecciones.</p>
      <form id="lesson-form">
        <label class="upload-drop" id="vid-drop">
          <input type="file" id="vid-file" accept="video/*" hidden />
          <div id="vid-prompt" class="upload-prompt">
            ${icon('video', 26)}
            <strong>Selecciona tu video</strong>
            <span class="text-muted">MP4, MOV o WebM</span>
          </div>
          <div id="vid-info" class="upload-fileinfo hidden">
            <div class="vid-thumb">${icon('play', 22)}</div>
            <div style="flex:1;min-width:0">
              <strong id="vid-name" style="display:block;font-size:.9rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></strong>
              <span class="text-muted" id="vid-size" style="font-size:.8rem"></span>
            </div>
          </div>
        </label>
        <div class="field mt-4"><label for="les-title">Título de la lección *</label><input class="input" id="les-title" placeholder="Ej: Introducción a React" required /></div>
        <div class="field"><label for="les-desc">Descripción</label><textarea class="textarea" id="les-desc" placeholder="¿Qué aprenderán en esta lección?"></textarea></div>
        <div class="field">
          <label>Acceso</label>
          <div class="price-pick">
            <label class="price-option"><input type="radio" name="les-access" value="free" checked /><span class="price-option-box"><strong>Gratis</strong><small>Para todos</small></span></label>
            <label class="price-option"><input type="radio" name="les-access" value="premium" /><span class="price-option-box"><strong>Premium</strong><small>Solo miembros</small></span></label>
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-lg btn-block mt-2">${icon('video', 18)} Publicar lección</button>
      </form>
    </div>`, { wide: false })

  const file = document.getElementById('vid-file')
  const prompt = document.getElementById('vid-prompt')
  const info = document.getElementById('vid-info')
  let dur = '00:00'
  file.addEventListener('change', () => {
    const f = file.files[0]
    if (!f) return
    document.getElementById('vid-name').textContent = f.name
    document.getElementById('vid-size').textContent = (f.size / (1024 * 1024)).toFixed(1) + ' MB'
    prompt.classList.add('hidden'); info.classList.remove('hidden')
    // intentar leer la duración real del video
    try {
      const v = document.createElement('video')
      v.preload = 'metadata'
      v.onloadedmetadata = () => {
        const s = Math.round(v.duration)
        dur = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
        document.getElementById('vid-size').textContent += ' · ' + dur
        URL.revokeObjectURL(v.src)
      }
      v.src = URL.createObjectURL(f)
    } catch (_) {}
  })

  document.getElementById('lesson-form').addEventListener('submit', e => {
    e.preventDefault()
    const title = document.getElementById('les-title').value.trim()
    if (!title) { toast('Escribe un título'); return }
    if (slug) addLesson(slug, {
      title, desc: document.getElementById('les-desc').value.trim(),
      dur, free: document.querySelector('input[name="les-access"]:checked').value === 'free',
    })
    closeModal()
    toast('Lección publicada con éxito')
  })
}

// ----- Subida de recurso -----
function openResourceUpload(slug) {
  openModal(`
    ${modalHeader('Añadir un recurso')}
    <div class="modal-body">
      <p class="text-muted mb-4">Sube un archivo descargable para tu comunidad.</p>
      <form id="res-form">
        <label class="upload-drop" id="res-drop">
          <input type="file" id="res-file" hidden />
          <div id="res-prompt" class="upload-prompt">
            ${icon('file', 26)}
            <strong>Selecciona un archivo</strong>
            <span class="text-muted">PDF, ZIP, XLSX...</span>
          </div>
          <div id="res-fileinfo" class="upload-fileinfo hidden">
            <div class="vid-thumb" style="background:var(--primary-soft);color:var(--primary-dark)">${icon('file', 20)}</div>
            <div style="flex:1;min-width:0"><strong id="res-name" style="display:block;font-size:.9rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></strong><span class="text-muted" id="res-size" style="font-size:.8rem"></span></div>
          </div>
        </label>
        <div class="field mt-4"><label for="res-title">Nombre del recurso *</label><input class="input" id="res-title" placeholder="Ej: Plantilla de proyecto" required /></div>
        <div class="field">
          <label>Acceso</label>
          <div class="price-pick">
            <label class="price-option"><input type="radio" name="res-access" value="free" checked /><span class="price-option-box"><strong>Gratis</strong><small>Para todos</small></span></label>
            <label class="price-option"><input type="radio" name="res-access" value="premium" /><span class="price-option-box"><strong>Premium</strong><small>Solo miembros</small></span></label>
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-lg btn-block mt-2">${icon('file', 18)} Añadir recurso</button>
      </form>
    </div>`)

  const file = document.getElementById('res-file')
  let meta = { type: 'PDF', size: '—' }
  file.addEventListener('change', () => {
    const f = file.files[0]
    if (!f) return
    meta.type = (f.name.split('.').pop() || 'FILE').toUpperCase()
    meta.size = f.size > 1024 * 1024 ? (f.size / (1024 * 1024)).toFixed(1) + ' MB' : Math.round(f.size / 1024) + ' KB'
    document.getElementById('res-name').textContent = f.name
    document.getElementById('res-size').textContent = meta.type + ' · ' + meta.size
    document.getElementById('res-prompt').classList.add('hidden')
    document.getElementById('res-fileinfo').classList.remove('hidden')
    if (!document.getElementById('res-title').value) document.getElementById('res-title').value = f.name.replace(/\.[^.]+$/, '')
  })

  document.getElementById('res-form').addEventListener('submit', e => {
    e.preventDefault()
    const name = document.getElementById('res-title').value.trim()
    if (!name) { toast('Escribe un nombre'); return }
    if (slug) addResource(slug, { name, type: meta.type, size: meta.size, free: document.querySelector('input[name="res-access"]:checked').value === 'free' })
    closeModal()
    toast('Recurso añadido')
  })
}

render()
