import { mountShell } from './shell.js'
import { icon } from './icons.js'
import { avatar, esc, toast } from './ui.js'

const NOTIFS = [
  { id: 'n1', who: 'Ana Restrepo', initials: 'AR', type: 'comment', text: 'comentó tu publicación en Código Pro', time: 'hace 5 min', unread: true },
  { id: 'n2', who: 'Código Pro', initials: 'CP', type: 'lesson', text: 'publicó una nueva lección: «Despliegue y CI/CD»', time: 'hace 1 h', unread: true },
  { id: 'n3', who: 'Mateo Gil', initials: 'MG', type: 'like', text: 'le gustó tu comentario en Finanzas Claras', time: 'hace 3 h', unread: true },
  { id: 'n4', who: 'Crecimiento 360', initials: 'C3', type: 'broadcast', text: 'envió un anuncio: webinar este viernes a las 6 PM', time: 'hace 1 d', unread: false },
  { id: 'n5', who: 'Lucía Fernández', initials: 'LF', type: 'review', text: 'respondió a tu reseña en Diseño Vivo', time: 'hace 2 d', unread: false },
]

const TYPE_ICON = { comment: 'message', lesson: 'play', like: 'heart', broadcast: 'megaphone', review: 'star' }
const TYPE_COLOR = { comment: '#446df6', lesson: '#e6a700', like: '#e5484d', broadcast: '#0f8a6f', review: '#e6a700' }

function render() {
  const content = `
    <div class="flex items-center justify-between">
      <div>
        <h1 class="page-title">Avisos</h1>
        <p class="page-sub">Toda tu actividad reciente.</p>
      </div>
      <button class="btn btn-outline btn-sm" id="mark-all">Marcar todo como leído</button>
    </div>
    <div class="section-card" style="padding:8px">
      <div id="notif-list">
        ${NOTIFS.map(n => `
          <div class="notif-row ${n.unread ? 'unread' : ''}" data-id="${n.id}">
            <div style="position:relative">
              ${avatar(n.initials, 44)}
              <span class="notif-badge" style="background:${TYPE_COLOR[n.type]}">${icon(TYPE_ICON[n.type], 12)}</span>
            </div>
            <div style="flex:1;min-width:0">
              <p style="font-size:.92rem"><strong>${esc(n.who)}</strong> ${esc(n.text)}</p>
              <span class="text-muted" style="font-size:.78rem">${n.time}</span>
            </div>
            ${n.unread ? '<span class="dot"></span>' : ''}
          </div>`).join('')}
      </div>
    </div>`

  mountShell('notifications', content)

  document.querySelectorAll('.notif-row').forEach(row => {
    row.addEventListener('click', () => {
      row.classList.remove('unread')
      row.querySelector('.dot')?.remove()
    })
  })
  document.getElementById('mark-all').addEventListener('click', () => {
    document.querySelectorAll('.notif-row').forEach(r => { r.classList.remove('unread'); r.querySelector('.dot')?.remove() })
    toast('Todo marcado como leído')
  })
}

render()
