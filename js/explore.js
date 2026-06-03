import { mountShell } from './shell.js'
import { icon } from './icons.js'
import { CATEGORIES, getCommunities, getCategory } from './data.js'
import { avatar, esc, money } from './ui.js'

let activeCat = new URLSearchParams(location.search).get('cat') || 'all'

function card(c) {
  const cat = getCategory(c.category)
  return `
  <a href="/community.html?c=${c.slug}" class="comm-card">
    <img class="comm-cover" src="${c.cover}" alt="Portada de ${esc(c.name)}" />
    <div class="comm-body">
      <div class="comm-head">
        ${avatar(c.initials, 40)}
        <div><div class="post-author" style="font-size:1.05rem">${esc(c.name)}</div><div class="text-muted" style="font-size:.82rem">${esc(c.creator)}</div></div>
        <span class="badge" style="background:${cat.soft};color:${cat.color};margin-left:auto">${esc(cat.name)}</span>
      </div>
      <p class="text-muted" style="font-size:.9rem;min-height:40px">${esc(c.tagline)}</p>
      <div class="comm-meta">
        <span class="flex items-center gap-2">${icon('users', 15)} ${c.members.toLocaleString('es')}</span>
        <span class="flex items-center gap-2">${icon('star', 15)} ${c.rating || '—'}</span>
      </div>
      <div class="comm-foot">
        <div class="price">${money(c.price)}${c.price ? '<small>/mes</small>' : ''}</div>
        <span class="btn btn-primary btn-sm">Ver ${icon('arrowright', 15)}</span>
      </div>
    </div>
  </a>`
}

function chips() {
  const all = [{ id: 'all', name: 'Todas', color: 'var(--primary)', soft: 'var(--primary-soft)' }, ...CATEGORIES]
  return all.map(c => `<button class="btn ${c.id === activeCat ? 'btn-primary' : 'btn-outline'} btn-sm" data-cat="${c.id}">${esc(c.name)}</button>`).join('')
}

function render() {
  const list = activeCat === 'all' ? getCommunities() : getCommunities().filter(c => c.category === activeCat)
  const content = `
    <h1 class="page-title">Explorar comunidades</h1>
    <p class="page-sub">Descubre dónde aprender tu próxima habilidad.</p>
    <div class="flex gap-2 mb-6" style="flex-wrap:wrap" id="chips">${chips()}</div>
    <div class="comm-grid">${list.length ? list.map(card).join('') : '<p class="text-muted">No hay comunidades en esta categoría todavía.</p>'}</div>`
  mountShell('explore', content)
  document.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { activeCat = b.dataset.cat; render() }))
}
render()
