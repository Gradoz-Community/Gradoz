import { mountShell } from './shell.js'
import { icon } from './icons.js'
import { USER, getMemberships, getMyCommunities } from './data.js'
import { avatar, esc, money, stars, toast, openModal, closeModal, modalHeader } from './ui.js'

function render() {
  const memberships = getMemberships()
  const created = getMyCommunities()

  const content = `
    <div class="profile-head section-card">
      ${avatar(USER.initials, 80)}
      <div style="flex:1">
        <h1 style="font-size:1.6rem">${esc(USER.name)}</h1>
        <p class="text-muted">Miembro desde 2026 · ${memberships.length} comunidades · ${created.length} creadas</p>
        <div class="flex gap-2 mt-2">
          <button class="btn btn-outline btn-sm" id="edit-profile">${icon('edit', 16)} Editar perfil</button>
          <a href="/dashboard.html" class="btn btn-outline btn-sm">${icon('chart', 16)} Panel</a>
        </div>
      </div>
    </div>

    <div class="section-card">
      <h3 style="font-size:1.1rem" class="mb-4">Comunidades a las que perteneces</h3>
      ${memberships.length ? `<div class="profile-list">${memberships.map(row).join('')}</div>` : empty('Aún no te has unido a ninguna comunidad.')}
    </div>

    <div class="section-card">
      <h3 style="font-size:1.1rem" class="mb-4">Comunidades que creaste</h3>
      ${created.length ? `<div class="profile-list">${created.map(row).join('')}</div>` : empty('Aún no has creado comunidades.')}
    </div>

    <div class="section-card">
      <h3 style="font-size:1.1rem" class="mb-4">Ajustes</h3>
      <button class="settings-row" data-setting="account">${icon('user', 20)}<span>Cuenta y seguridad</span>${icon('arrowright', 18)}</button>
      <button class="settings-row" data-setting="billing">${icon('dollar', 20)}<span>Facturación y pagos</span>${icon('arrowright', 18)}</button>
      <button class="settings-row" data-setting="notif">${icon('bell', 20)}<span>Notificaciones</span>${icon('arrowright', 18)}</button>
      <a class="settings-row" href="/index.html">${icon('logout', 20)}<span>Cerrar sesión</span>${icon('arrowright', 18)}</a>
    </div>`

  mountShell('profile', content)
  bind()
}

function row(c) {
  return `
    <a href="/community.html?c=${c.slug}" class="profile-row">
      ${avatar(c.initials, 44)}
      <div style="flex:1;min-width:0">
        <div class="post-author">${esc(c.name)}</div>
        <div class="text-muted" style="font-size:.82rem">${c.members.toLocaleString('es')} miembros · ${money(c.price)}${c.price ? '/mes' : ''}</div>
      </div>
      ${stars(c.rating, 14)}
    </a>`
}

function empty(msg) {
  return `<p class="text-muted">${msg} <a href="/explore.html" class="link">Explorar comunidades</a></p>`
}

function bind() {
  document.getElementById('edit-profile').addEventListener('click', () => {
    openModal(`
      ${modalHeader('Editar perfil')}
      <div class="modal-body">
        <div class="field"><label>Nombre</label><input class="input" id="ep-name" value="${esc(USER.name)}" /></div>
        <div class="field"><label>Bio</label><textarea class="textarea" placeholder="Cuéntanos sobre ti..."></textarea></div>
        <button class="btn btn-primary btn-lg btn-block mt-2" id="ep-save">Guardar cambios</button>
      </div>`)
    document.getElementById('ep-save').addEventListener('click', () => { closeModal(); toast('Perfil actualizado') })
  })

  const labels = { account: 'Cuenta y seguridad', billing: 'Facturación y pagos', notif: 'Notificaciones' }
  document.querySelectorAll('[data-setting]').forEach(b => {
    b.addEventListener('click', () => toast(labels[b.dataset.setting] + ' — próximamente'))
  })
}

render()
