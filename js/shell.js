import { icon } from './icons.js'
import { avatar } from './ui.js'
import { USER } from './data.js'

const NAV = [
  { id: 'home', label: 'Inicio', href: '/home.html', icon: 'home' },
  { id: 'explore', label: 'Explorar', href: '/explore.html', icon: 'compass' },
  { id: 'create', label: 'Crear', href: '/create-community.html', icon: 'plus' },
  { id: 'notifications', label: 'Avisos', href: '/notifications.html', icon: 'bell' },
  { id: 'profile', label: 'Perfil', href: '/profile.html', icon: 'user' },
]

export function mountShell(active, contentHTML, asideHTML = '') {
  const topbar = `
    <header class="app-topbar">
      <div class="app-topbar-inner">
        <a href="/index.html" class="logo"><span class="logo-mark sm">G</span><span>Gradoz</span></a>
        <div class="topbar-search input-icon" style="margin-left:8px">
          ${icon('search', 18)}
          <input class="input" id="global-search" placeholder="Buscar comunidades, temas..." aria-label="Buscar" />
        </div>
        <div class="flex items-center gap-2" style="margin-left:auto">
          <a href="/dashboard.html" class="btn btn-outline btn-sm">${icon('layout', 16)} Panel</a>
          <a href="/notifications.html" class="btn-icon btn-ghost" aria-label="Notificaciones">${icon('bell', 20)}</a>
          <a href="/profile.html" aria-label="Perfil">${avatar(USER.initials, 38)}</a>
        </div>
      </div>
    </header>`

  const sidebar = `
    <nav class="app-sidebar" aria-label="Navegación principal">
      ${NAV.map(n => `<a href="${n.href}" class="side-link ${n.id === active ? 'active' : ''}">${icon(n.icon, 20)} ${n.label}</a>`).join('')}
      <div class="side-sep"></div>
      <a href="/dashboard.html" class="side-link ${active === 'dashboard' ? 'active' : ''}">${icon('chart', 20)} Panel de creador</a>
      <div class="side-sep"></div>
      <div class="side-label">Tus comunidades</div>
      <a href="/community.html?c=crecimiento-360" class="side-link">${icon('users', 20)} Crecimiento 360</a>
      <a href="/explore.html" class="side-link">${icon('plus', 20)} Unirte a más</a>
    </nav>`

  const bottom = `
    <nav class="bottom-nav" aria-label="Navegación móvil">
      <div class="bottom-nav-inner">
        <a href="/home.html" class="bn-link ${active === 'home' ? 'active' : ''}">${icon('home', 22)} Inicio</a>
        <a href="/explore.html" class="bn-link ${active === 'explore' ? 'active' : ''}">${icon('compass', 22)} Explorar</a>
        <a href="/create-community.html" class="bn-link"><span class="bn-fab">${icon('plus', 24)}</span></a>
        <a href="/notifications.html" class="bn-link ${active === 'notifications' ? 'active' : ''}">${icon('bell', 22)} Avisos</a>
        <a href="/profile.html" class="bn-link ${active === 'profile' ? 'active' : ''}">${icon('user', 22)} Perfil</a>
      </div>
    </nav>`

  document.getElementById('app').innerHTML = `
    <div class="app">
      ${topbar}
      <div class="app-body">
        ${sidebar}
        <main class="app-main">${contentHTML}</main>
        ${asideHTML ? `<aside class="app-aside">${asideHTML}</aside>` : ''}
      </div>
      ${bottom}
    </div>`

  const search = document.getElementById('global-search')
  if (search) search.addEventListener('keydown', e => { if (e.key === 'Enter') location.href = '/explore.html' })
}
