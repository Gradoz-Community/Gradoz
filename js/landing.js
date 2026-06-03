import { icon } from './icons.js'
import { CATEGORIES, getCommunities, getCategory } from './data.js'
import { avatar, stars, money, esc } from './ui.js'

function communityCard(c) {
  const cat = getCategory(c.category)
  return `
  <a href="/community.html?c=${c.slug}" class="comm-card">
    <img class="comm-cover" src="${c.cover}" alt="Portada de ${esc(c.name)}" />
    <div class="comm-body">
      <div class="comm-head">
        ${avatar(c.initials, 40)}
        <div>
          <div class="post-author" style="font-size:1.05rem">${esc(c.name)}</div>
          <div class="text-muted" style="font-size:.82rem">${esc(c.creator)}</div>
        </div>
        <span class="badge" style="background:${cat.soft};color:${cat.color};margin-left:auto">${esc(cat.name)}</span>
      </div>
      <p class="text-muted" style="font-size:.9rem;min-height:40px">${esc(c.tagline)}</p>
      <div class="comm-meta">
        <span class="flex items-center gap-2">${icon('users', 15)} ${c.members.toLocaleString('es')}</span>
        <span class="flex items-center gap-2">${icon('star', 15)} ${c.rating} (${c.reviewsCount})</span>
      </div>
      <div class="comm-foot">
        <div class="price">${money(c.price)}${c.price ? '<small>/mes</small>' : ''}</div>
        <span class="btn btn-primary btn-sm">Ver comunidad ${icon('arrowright', 15)}</span>
      </div>
    </div>
  </a>`
}

const app = document.getElementById('app')
app.innerHTML = `
  <header class="lh">
    <div class="container lh-inner">
      <a href="/index.html" class="logo"><span class="logo-mark">G</span><span>Gradoz</span></a>
      <nav class="lh-nav">
        <a href="#categorias">Categorías</a>
        <a href="#comunidades">Comunidades</a>
        <a href="#como-funciona">Cómo funciona</a>
      </nav>
      <div class="flex items-center gap-3">
        <a href="/login.html" class="btn btn-ghost">Iniciar sesión</a>
        <a href="/signup.html" class="btn btn-primary">Crear cuenta</a>
      </div>
    </div>
  </header>

  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow">Comunidades de aprendizaje</span>
        <h1 class="text-balance">Aprende directamente de los <span class="text-primary">expertos</span> que admiras</h1>
        <p class="lead">Únete a comunidades privadas con contenido exclusivo, videos, recursos y mentoría real. O crea la tuya y monetiza tu conocimiento.</p>
        <div class="hero-actions">
          <a href="/signup.html" class="btn btn-primary btn-lg">Empezar gratis ${icon('arrowright', 18)}</a>
          <a href="#comunidades" class="btn btn-outline btn-lg">Explorar comunidades</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><strong>+12 mil</strong><span>Miembros activos</span></div>
          <div class="hero-stat"><strong>+250</strong><span>Comunidades</span></div>
          <div class="hero-stat"><strong>4.9</strong><span>Valoración media</span></div>
        </div>
      </div>
      <div class="hero-art">
        <img src="/hero-learning.png" alt="Personas aprendiendo juntas en línea" />
        <div class="float-card" style="top:20px;left:-12px">${icon('users', 18)} 3.240 miembros nuevos</div>
        <div class="float-card" style="bottom:24px;right:-12px">${stars(5, 14)} 4.9 valoración</div>
      </div>
    </div>
  </section>

  <section class="section" id="categorias">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Explora por interés</span>
        <h2>Encuentra tu categoría</h2>
        <p>Comunidades organizadas por temas para que encuentres exactamente lo que quieres aprender.</p>
      </div>
      <div class="cat-grid">
        ${CATEGORIES.map(c => `
          <a href="/explore.html?cat=${c.id}" class="cat-card">
            <div class="cat-icon" style="background:${c.soft};color:${c.color}">${icon(c.icon, 24)}</div>
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.desc)}</p>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="comunidades" style="background:var(--card)">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Destacadas</span>
        <h2>Comunidades populares</h2>
        <p>Las comunidades con más actividad y mejores valoraciones esta semana.</p>
      </div>
      <div class="comm-grid">
        ${getCommunities().map(communityCard).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="como-funciona">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Sencillo</span>
        <h2>Cómo funciona</h2>
        <p>Empieza a aprender o a enseñar en tres pasos.</p>
      </div>
      <div class="steps">
        <div class="step"><div class="step-num">1</div><h3>Crea tu cuenta</h3><p class="text-muted mt-2">Regístrate gratis en menos de un minuto y personaliza tu perfil.</p></div>
        <div class="step"><div class="step-num">2</div><h3>Únete o crea</h3><p class="text-muted mt-2">Suscríbete a comunidades que te interesen o lanza la tuya propia.</p></div>
        <div class="step"><div class="step-num">3</div><h3>Aprende y crece</h3><p class="text-muted mt-2">Accede a videos, recursos y mentoría. Interactúa con la comunidad.</p></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta">
        <h2 class="text-balance">¿Tienes conocimiento que compartir?</h2>
        <p>Crea tu comunidad, publica contenido exclusivo y genera ingresos con tu audiencia.</p>
        <a href="/create-community.html" class="btn btn-secondary btn-lg">Crear mi comunidad ${icon('rocket', 18)}</a>
      </div>
    </div>
  </section>

  <footer class="lf">
    <div class="container lf-grid">
      <div style="max-width:280px">
        <a href="/index.html" class="logo mb-4"><span class="logo-mark">G</span><span>Gradoz</span></a>
        <p class="text-muted" style="font-size:.9rem">La plataforma para aprender de expertos y construir comunidades de conocimiento.</p>
      </div>
      <div class="lf-links">
        <div class="lf-col"><h4>Producto</h4><a href="/explore.html">Explorar</a><a href="/create-community.html">Crear comunidad</a><a href="/dashboard.html">Panel</a></div>
        <div class="lf-col"><h4>Categorías</h4>${CATEGORIES.map(c => `<a href="/explore.html?cat=${c.id}">${esc(c.name)}</a>`).join('')}</div>
        <div class="lf-col"><h4>Cuenta</h4><a href="/login.html">Iniciar sesión</a><a href="/signup.html">Registrarse</a></div>
      </div>
    </div>
    <div class="container text-muted mt-8" style="font-size:.82rem">© 2026 Gradoz. Todos los derechos reservados.</div>
  </footer>`
