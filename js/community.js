import { mountShell } from './shell.js'
import { icon } from './icons.js'
import {
  getCommunity, getCategory, getPosts, getLessons, getResources,
  getReviews, addReview, avgRating, isMember,
} from './data.js'
import { avatar, esc, money, stars, toast, openModal, modalHeader, closeModal } from './ui.js'
import { postCard, bindPosts, composer, bindComposer } from './posts.js'
import { startSubscribe } from './subscribe.js'

const slug = new URLSearchParams(location.search).get('c')
let community = getCommunity(slug)

if (!community) {
  mountShell('explore', `<div class="empty">${icon('compass', 48)}<h3>Comunidad no encontrada</h3><p>Vuelve a explorar para descubrir más.</p><a href="/explore.html" class="btn btn-primary mt-4">Explorar</a></div>`)
} else {
  render()
}

function render() {
  const cat = getCategory(community.category)
  const member = isMember(community.slug)
  const content = `
    <div style="margin-bottom:20px">
      <img class="cmm-banner" src="${community.cover}" alt="Portada de ${esc(community.name)}" />
      <div class="cmm-header">
        <img class="cmm-logo" src="${community.cover}" alt="" />
        <div class="cmm-meta">
          <span class="badge" style="background:${cat.soft};color:${cat.color}">${esc(cat.name)}</span>
          <h1 class="mt-2">${esc(community.name)}</h1>
          <div class="flex items-center gap-4 text-muted mt-2" style="flex-wrap:wrap;font-size:.9rem">
            <span class="flex items-center gap-2">${avatar(community.initials, 24)} ${esc(community.creator)}</span>
            <span class="flex items-center gap-2">${icon('users', 16)} ${community.members.toLocaleString('es')} miembros</span>
            <span class="flex items-center gap-2">${stars(community.rating, 15)} ${community.rating || '—'} (${community.reviewsCount})</span>
          </div>
        </div>
        <div id="join-area">${joinButton(member)}</div>
      </div>
    </div>

    <p class="mb-6" style="font-size:1.05rem;max-width:760px">${esc(community.tagline)}</p>

    <div class="tabs" id="tabs">
      <button class="tab active" data-tab="feed">Publicaciones</button>
      <button class="tab" data-tab="lessons">Lecciones</button>
      <button class="tab" data-tab="resources">Recursos</button>
      <button class="tab" data-tab="reviews">Reseñas</button>
      <button class="tab" data-tab="about">Acerca de</button>
    </div>

    <div class="tab-panel active" data-panel="feed">${feedPanel(member)}</div>
    <div class="tab-panel" data-panel="lessons">${lessonsPanel(member)}</div>
    <div class="tab-panel" data-panel="resources">${resourcesPanel(member)}</div>
    <div class="tab-panel" data-panel="reviews">${reviewsPanel(member)}</div>
    <div class="tab-panel" data-panel="about">${aboutPanel()}</div>`

  mountShell('explore', content)
  wireTabs()
  wireJoin()
  wireFeed(member)
  wireLessons(member)
  wireResources(member)
  wireReviews(member)
}

// ---------- Join ----------
function joinButton(member) {
  if (member) return `<span class="btn btn-secondary" style="pointer-events:none">${icon('check', 18)} Miembro</span>`
  return `<button class="btn btn-primary btn-lg" data-join>${community.price ? `Suscribirse · ${money(community.price)}/mes` : 'Unirse gratis'}</button>`
}
function wireJoin() {
  document.querySelector('[data-join]')?.addEventListener('click', () => {
    startSubscribe(community, () => { community = getCommunity(slug); render() })
  })
}

// ---------- Tabs ----------
function wireTabs() {
  document.querySelectorAll('#tabs .tab').forEach(t => t.addEventListener('click', () => {
    document.querySelectorAll('#tabs .tab').forEach(x => x.classList.remove('active'))
    document.querySelectorAll('.tab-panel').forEach(x => x.classList.remove('active'))
    t.classList.add('active')
    document.querySelector(`[data-panel="${t.dataset.tab}"]`).classList.add('active')
  }))
}

// ---------- Feed ----------
function feedPanel(member) {
  const posts = getPosts(community.slug)
  return `
    ${member ? composer(community.slug, { compact: true }) : lockBanner('Únete para publicar e interactuar con la comunidad.')}
    <div id="cfeed">${posts.length ? posts.map(p => postCard(p, community.slug)).join('') : emptyState('message', 'Aún no hay publicaciones', 'Sé el primero en compartir algo.')}</div>`
}
function wireFeed(member) {
  const feed = document.getElementById('cfeed')
  if (!feed) return
  bindPosts(feed, community.slug)
  if (member) {
    bindComposer(document.querySelector('[data-panel="feed"]'), community.slug, post => {
      feed.insertAdjacentHTML('afterbegin', postCard(post, community.slug))
      bindPosts(feed, community.slug)
    })
  }
}

// ---------- Lessons / Videos ----------
function lessonsPanel(member) {
  const lessons = getLessons(community.slug)
  if (!lessons.length) return emptyState('video', 'Sin lecciones todavía', 'El creador aún no ha publicado videos.')
  return `<div class="lesson-list">${lessons.map(l => {
    const locked = !l.free && !member
    return `
    <div class="lesson" data-lesson="${l.id}" data-locked="${locked}">
      <div class="video-thumb lesson-thumb" style="width:140px">
        <img src="${l.thumb}" alt="" />
        ${locked
          ? `<div class="video-lock">${icon('lock', 22)}</div>`
          : `<div class="video-play"><span>${icon('play', 22)}</span></div>`}
        <span class="video-dur">${l.dur}</span>
      </div>
      <div class="lesson-info">
        <div class="flex items-center gap-2 mb-2">
          ${l.free ? '<span class="badge badge-green">Gratis</span>' : '<span class="badge badge-yellow">Premium</span>'}
        </div>
        <h4>${esc(l.title)}</h4>
        <p class="text-muted" style="font-size:.88rem">${esc(l.desc)}</p>
      </div>
      <button class="btn ${locked ? 'btn-secondary' : 'btn-outline'} btn-sm" data-watch="${l.id}">${locked ? 'Desbloquear' : 'Ver'} ${icon(locked ? 'lock' : 'play', 15)}</button>
    </div>`
  }).join('')}</div>`
}
function wireLessons(member) {
  document.querySelectorAll('[data-watch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const l = getLessons(community.slug).find(x => x.id === btn.dataset.watch)
      const locked = !l.free && !member
      if (locked) {
        startSubscribe(community, () => { community = getCommunity(slug); render() })
      } else {
        openVideo(l)
      }
    })
  })
}
function openVideo(l) {
  openModal(`
    ${modalHeader(l.title)}
    <div class="modal-body" style="padding:0">
      <div style="position:relative;background:#000;aspect-ratio:16/9;display:grid;place-items:center">
        <img src="${l.thumb}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.4" />
        <div style="position:relative;text-align:center;color:#fff">
          <div class="video-play"><span style="width:72px;height:72px">${icon('play', 28)}</span></div>
          <p class="mt-4" style="opacity:.85">Reproduciendo (demo) · ${l.dur}</p>
        </div>
      </div>
      <div style="padding:20px">
        <div class="flex items-center gap-2 mb-2">${l.free ? '<span class="badge badge-green">Gratis</span>' : '<span class="badge badge-yellow">Premium</span>'}<span class="text-muted" style="font-size:.85rem">${l.dur}</span></div>
        <p class="text-muted">${esc(l.desc)}</p>
      </div>
    </div>`, { wide: true })
  toast('Reproduciendo: ' + l.title)
}

// ---------- Resources ----------
function resourcesPanel(member) {
  const res = getResources(community.slug)
  if (!res.length) return emptyState('file', 'Sin recursos todavía', 'El creador aún no ha subido archivos.')
  return res.map(r => {
    const locked = !r.free && !member
    return `
    <div class="res-item">
      <div class="res-icon">${icon('file', 22)}</div>
      <div class="res-info">
        <h4>${esc(r.name)}</h4>
        <span>${r.type} · ${r.size} ${r.free ? '· <span style="color:var(--success);font-weight:600">Gratis</span>' : '· <span style="color:#8a6d00;font-weight:600">Premium</span>'}</span>
      </div>
      <button class="btn ${locked ? 'btn-secondary' : 'btn-outline'} btn-sm" data-res="${r.id}" data-locked="${locked}">${locked ? icon('lock', 15) + ' Desbloquear' : icon('download', 15) + ' Descargar'}</button>
    </div>`
  }).join('')
}
function wireResources(member) {
  document.querySelectorAll('[data-res]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.locked === 'true') {
        startSubscribe(community, () => { community = getCommunity(slug); render() })
      } else {
        toast('Descargando archivo (demo)')
      }
    })
  })
}

// ---------- Reviews ----------
function reviewsPanel(member) {
  const reviews = getReviews(community.slug)
  const avg = avgRating(community.slug) || community.rating || 0
  const dist = [5, 4, 3, 2, 1].map(n => reviews.filter(r => r.rating === n).length)
  const total = reviews.length || 1
  return `
    <div class="rating-summary">
      <div class="text-center">
        <div class="rating-big">${avg.toFixed(1)}</div>
        ${stars(avg, 18)}
        <div class="text-muted mt-2" style="font-size:.85rem">${reviews.length} reseñas</div>
      </div>
      <div style="flex:1;min-width:200px">
        ${[5, 4, 3, 2, 1].map((n, i) => `
          <div class="flex items-center gap-3 mb-2" style="font-size:.85rem">
            <span style="width:12px">${n}</span>${icon('star', 13)}
            <div style="flex:1;height:8px;background:var(--border);border-radius:4px;overflow:hidden"><div style="height:100%;width:${(dist[i] / total) * 100}%;background:var(--secondary-dark)"></div></div>
            <span class="text-muted" style="width:24px;text-align:right">${dist[i]}</span>
          </div>`).join('')}
      </div>
    </div>
    ${member
      ? `<button class="btn btn-outline mb-6" data-add-review>${icon('edit', 16)} Escribir una reseña</button>`
      : `<div class="mb-6">${lockBanner('Únete a la comunidad para dejar tu reseña.')}</div>`}
    <div id="review-list">${reviews.length ? reviews.map(reviewItem).join('') : emptyState('star', 'Sin reseñas', 'Sé el primero en valorar esta comunidad.')}</div>`
}
function reviewItem(r) {
  return `
    <div class="review">
      <div class="review-head">${avatar(r.initials, 40)}<div><strong style="font-family:var(--font-heading)">${esc(r.author)}</strong><div class="text-muted" style="font-size:.8rem">${esc(r.time)}</div></div><span style="margin-left:auto">${stars(r.rating, 15)}</span></div>
      <p>${esc(r.text)}</p>
    </div>`
}
function wireReviews(member) {
  document.querySelector('[data-add-review]')?.addEventListener('click', () => openReviewForm())
}
function openReviewForm() {
  let rating = 0
  openModal(`
    ${modalHeader('Escribe tu reseña')}
    <div class="modal-body">
      <p class="text-muted mb-4">¿Cómo calificarías esta comunidad?</p>
      <div class="star-pick mb-4" id="star-pick">
        ${[1, 2, 3, 4, 5].map(n => `<button data-star="${n}" aria-label="${n} estrellas">${icon('star', 30)}</button>`).join('')}
      </div>
      <form id="review-form">
        <div class="field"><label for="review-text">Tu opinión</label><textarea class="textarea" id="review-text" placeholder="Cuéntanos tu experiencia..." required></textarea></div>
        <button type="submit" class="btn btn-primary btn-block">Publicar reseña</button>
      </form>
    </div>`)
  const pick = document.getElementById('star-pick')
  pick.querySelectorAll('[data-star]').forEach(b => {
    b.addEventListener('click', () => {
      rating = Number(b.dataset.star)
      pick.querySelectorAll('[data-star]').forEach(x => x.classList.toggle('on', Number(x.dataset.star) <= rating))
    })
  })
  document.getElementById('review-form').addEventListener('submit', e => {
    e.preventDefault()
    if (!rating) { toast('Selecciona una calificación'); return }
    const text = document.getElementById('review-text').value.trim()
    addReview(community.slug, rating, text)
    closeModal()
    toast('¡Gracias por tu reseña!')
    // refrescar panel de reseñas
    const panel = document.querySelector('[data-panel="reviews"]')
    panel.innerHTML = reviewsPanel(true)
    wireReviews(true)
  })
}

// ---------- About ----------
function aboutPanel() {
  return `
    <div class="section-card">
      <h3>Acerca de esta comunidad</h3>
      <p class="text-muted">${esc(community.about)}</p>
    </div>
    <div class="section-card">
      <h3>Qué incluye</h3>
      <ul>${community.perks.map(p => `<li class="flex items-center gap-3 mb-2">${icon('check', 18)} ${esc(p)}</li>`).join('')}</ul>
    </div>
    <div class="section-card">
      <h3>Tu mentor</h3>
      <div class="flex items-center gap-4">${avatar(community.initials, 56)}<div><strong style="font-family:var(--font-heading);font-size:1.1rem">${esc(community.creator)}</strong><div class="text-muted">${esc(community.creatorRole)}</div></div></div>
    </div>`
}

// ---------- Helpers ----------
function lockBanner(msg) {
  return `
    <div class="section-card flex items-center gap-4" style="border:1.5px dashed var(--border);background:var(--muted-soft)">
      <div class="res-icon">${icon('lock', 22)}</div>
      <div style="flex:1"><strong style="font-family:var(--font-heading)">Contenido para miembros</strong><div class="text-muted" style="font-size:.88rem">${esc(msg)}</div></div>
      <button class="btn btn-primary btn-sm" data-join>${community.price ? 'Suscribirse' : 'Unirse'}</button>
    </div>`
}
function emptyState(ic, title, sub) {
  return `<div class="empty">${icon(ic, 48)}<h3>${esc(title)}</h3><p>${esc(sub)}</p></div>`
}
