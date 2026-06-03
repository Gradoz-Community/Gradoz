import { icon } from './icons.js'
import { avatar, esc, toast, openModal, modalHeader, closeModal, copyLink } from './ui.js'
import { toggleLike, addPost, USER, getComments, addComment, toggleCommentLike } from './data.js'

export function postCard(post, slug) {
  return `
  <article class="post" data-post="${post.id}">
    <div class="post-head">
      ${avatar(post.initials, 44)}
      <div>
        <div class="post-author">${esc(post.author)}</div>
        <div class="post-time">${post.community ? esc(post.community) + ' · ' : ''}${esc(post.time)}</div>
      </div>
      ${post.community ? `<a href="/community.html?c=${post.slug}" class="btn btn-outline btn-sm" style="margin-left:auto">Ver comunidad</a>` : ''}
    </div>
    <div class="post-body">${esc(post.text).replace(/\n/g, '<br>')}</div>
    ${post.image ? `<div class="post-media"><img src="${post.image}" alt="Imagen de la publicación" /></div>` : ''}
    <div class="post-actions">
      <button class="post-act ${post.liked ? 'liked' : ''}" data-like aria-pressed="${post.liked}">${icon('heart', 18)} <span data-likes>${post.likes}</span></button>
      <button class="post-act" data-comment>${icon('message', 18)} <span data-comments>${post.comments}</span></button>
      <button class="post-act" data-share>${icon('share', 18)} Compartir</button>
      <button class="post-act" data-save style="margin-left:auto">${icon('bookmark', 18)}</button>
    </div>
  </article>`
}

export function bindPosts(root, slug) {
  root.querySelectorAll('[data-post]').forEach(el => {
    const id = el.dataset.post
    const s = el.dataset.slug || slug
    el.querySelector('[data-like]')?.addEventListener('click', e => {
      const btn = e.currentTarget
      const p = toggleLike(s, id)
      if (!p) return
      btn.classList.toggle('liked', p.liked)
      btn.setAttribute('aria-pressed', p.liked)
      btn.querySelector('[data-likes]').textContent = p.likes
    })
    el.querySelector('[data-comment]')?.addEventListener('click', () => openComments(el, s, id))
    el.querySelector('[data-share]')?.addEventListener('click', () => { copyLink(); toast('Enlace copiado') })
    el.querySelector('[data-save]')?.addEventListener('click', e => { e.currentTarget.classList.toggle('liked'); toast('Guardado en tu colección') })
  })
}

function commentItem(c) {
  return `
  <div class="cmt" data-cmt="${c.id}">
    ${avatar(c.initials, 36)}
    <div class="cmt-main">
      <div class="cmt-bubble">
        <strong class="cmt-author">${esc(c.author)}</strong>
        <p class="cmt-text">${esc(c.text).replace(/\n/g, '<br>')}</p>
      </div>
      <div class="cmt-meta">
        <span class="text-muted">${esc(c.time)}</span>
        <button class="cmt-like ${c.liked ? 'liked' : ''}" data-cmt-like aria-pressed="${c.liked}">${icon('heart', 14)} <span data-cmt-likes>${c.likes}</span></button>
      </div>
    </div>
  </div>`
}

function openComments(el, slug, id) {
  const comments = getComments(id)
  const empty = '<p class="text-muted" id="cmt-empty" style="text-align:center;padding:24px 0">Sé el primero en comentar.</p>'
  openModal(`
    ${modalHeader('Comentarios')}
    <div class="modal-body">
      <div id="cmt-list" class="cmt-list">
        ${comments.length ? comments.map(commentItem).join('') : empty}
      </div>
      <form id="cmt-form" class="composer-row mt-4" style="align-items:flex-start">
        ${avatar(USER.initials, 36)}
        <textarea class="textarea" id="cmt-input" placeholder="Escribe un comentario..." style="min-height:48px" aria-label="Escribe un comentario"></textarea>
      </form>
      <div style="display:flex;justify-content:flex-end;margin-top:8px">
        <button form="cmt-form" class="btn btn-primary">Comentar</button>
      </div>
    </div>`)

  const list = document.getElementById('cmt-list')

  function bindCmtLike(node) {
    node.querySelector('[data-cmt-like]')?.addEventListener('click', e => {
      const btn = e.currentTarget
      const c = toggleCommentLike(id, node.dataset.cmt)
      if (!c) return
      btn.classList.toggle('liked', c.liked)
      btn.setAttribute('aria-pressed', c.liked)
      btn.querySelector('[data-cmt-likes]').textContent = c.likes
    })
  }
  list.querySelectorAll('[data-cmt]').forEach(bindCmtLike)

  document.getElementById('cmt-form').addEventListener('submit', e => {
    e.preventDefault()
    const input = document.getElementById('cmt-input')
    const val = input.value.trim()
    if (!val) return
    const c = addComment(slug, id, val)
    document.getElementById('cmt-empty')?.remove()
    const node = document.createElement('div')
    node.innerHTML = commentItem(c).trim()
    const item = node.firstChild
    list.appendChild(item)
    bindCmtLike(item)
    item.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    input.value = ''
    const cnt = el.querySelector('[data-comments]')
    if (cnt) cnt.textContent = Number(cnt.textContent) + 1
    toast('Comentario publicado')
  })
}

export function composer(slug, { compact = false } = {}) {
  return `
  <div class="composer" data-composer>
    <div class="composer-row">
      ${avatar(USER.initials, 44)}
      <textarea id="composer-text" placeholder="${compact ? 'Comparte algo con la comunidad...' : '¿Qué quieres compartir hoy?'}" aria-label="Crear publicación"></textarea>
    </div>
    <div id="composer-preview"></div>
    <div class="composer-tools">
      <div class="tool-btns">
        <button class="tool-btn" data-add-image>${icon('image', 18)} Imagen</button>
        <button class="tool-btn" data-add-video>${icon('video', 18)} Video</button>
      </div>
      <button class="btn btn-primary btn-sm" data-publish>Publicar</button>
    </div>
  </div>`
}

export function bindComposer(root, slugOrFn, onPublish) {
  const box = root.querySelector('[data-composer]')
  if (!box || box.dataset.bound) return
  box.dataset.bound = '1'
  const getSlug = typeof slugOrFn === 'function' ? slugOrFn : () => slugOrFn
  const text = box.querySelector('#composer-text')
  const preview = box.querySelector('#composer-preview')
  let image = null
  const covers = ['/cover-tech.png', '/cover-business.png', '/cover-design.png', '/cover-marketing.png']

  box.querySelector('[data-add-image]').addEventListener('click', () => {
    image = covers[Math.floor(Math.random() * covers.length)]
    preview.innerHTML = `<div class="post-media mt-4" style="position:relative"><img src="${image}" alt="Vista previa" /><button class="modal-close" data-remove-media style="position:absolute;top:8px;right:8px;background:rgba(26,26,26,.7);color:#fff">${icon('x', 18)}</button></div>`
    preview.querySelector('[data-remove-media]').addEventListener('click', () => { image = null; preview.innerHTML = '' })
  })
  box.querySelector('[data-add-video]').addEventListener('click', () => toast('Demo: subida de video disponible en el panel de creador'))

  box.querySelector('[data-publish]').addEventListener('click', () => {
    const val = text.value.trim()
    if (!val && !image) { toast('Escribe algo para publicar'); return }
    const post = addPost(getSlug(), val, image)
    text.value = ''; image = null; preview.innerHTML = ''
    onPublish(post)
    toast('¡Publicación creada!')
  })
}
