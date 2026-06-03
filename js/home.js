import { mountShell } from './shell.js'
import { icon } from './icons.js'
import { getAllPosts, getCommunities, getMemberships } from './data.js'
import { postCard, bindPosts, composer, bindComposer } from './posts.js'
import { avatar, esc, money } from './ui.js'

const memberships = getMemberships()
const target = memberships[0]?.slug || 'crecimiento-360'

const sugg = getCommunities().slice(0, 3)
const aside = `
  <div class="section-card">
    <h3 style="font-size:1.05rem">Comunidades sugeridas</h3>
    ${sugg.map(c => `
      <a href="/community.html?c=${c.slug}" class="flex items-center gap-3 mb-4">
        ${avatar(c.initials, 40)}
        <div style="flex:1;min-width:0">
          <div class="post-author" style="font-size:.95rem">${esc(c.name)}</div>
          <div class="text-muted" style="font-size:.8rem">${c.members.toLocaleString('es')} miembros · ${money(c.price)}</div>
        </div>
        ${icon('arrowright', 16)}
      </a>`).join('')}
    <a href="/explore.html" class="btn btn-outline btn-sm btn-block mt-2">Ver todas</a>
  </div>
  <div class="section-card">
    <h3 style="font-size:1.05rem">Tus comunidades</h3>
    ${memberships.length ? memberships.map(c => `<a href="/community.html?c=${c.slug}" class="side-link" style="padding:8px 0">${avatar(c.initials, 32)} ${esc(c.name)}</a>`).join('') : '<p class="text-muted" style="font-size:.88rem">Aún no te has unido a ninguna.</p>'}
  </div>`

function render() {
  const posts = getAllPosts()
  const content = `
    <h1 class="page-title">Tu feed</h1>
    <p class="page-sub">Lo último de las comunidades que sigues.</p>
    <div class="field" style="margin-bottom:12px">
      <label for="post-target" style="font-size:.82rem">Publicar en</label>
      <select class="select" id="post-target">
        ${getCommunities().map(c => `<option value="${c.slug}" ${c.slug === target ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
      </select>
    </div>
    ${composer(target, { compact: true })}
    <div id="feed">${posts.map(p => postCard(p)).join('')}</div>`
  mountShell('home', content, aside)

  const feed = document.getElementById('feed')
  bindPosts(feed)
  const getTarget = () => document.getElementById('post-target').value
  bindComposer(document.querySelector('.app-main'), getTarget, post => {
    const slug = getTarget()
    post.community = getCommunities().find(c => c.slug === slug)?.name
    post.slug = slug
    feed.insertAdjacentHTML('afterbegin', postCard(post))
    bindPosts(feed)
  })
}
render()
