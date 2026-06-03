// ===== Datos de demostración + persistencia en localStorage =====
const STORE_KEY = 'gradoz_state_v1'

export const CATEGORIES = [
  { id: 'tech', name: 'Tecnología', desc: 'Código, IA y producto', color: '#446df6', soft: '#e8eefe', icon: 'rocket' },
  { id: 'business', name: 'Negocios', desc: 'Finanzas y emprendimiento', color: '#0f8a6f', soft: '#d7f6ee', icon: 'trending' },
  { id: 'design', name: 'Diseño', desc: 'UI/UX y creatividad', color: '#e6a700', soft: '#fdf3bf', icon: 'edit' },
  { id: 'marketing', name: 'Marketing', desc: 'Crecimiento y ventas', color: '#e5484d', soft: '#fde0e0', icon: 'megaphone' },
]

// Paleta acotada (se reutiliza para no romper el sistema de color)
const PAL = [
  { color: '#446df6', soft: '#e8eefe' },
  { color: '#0f8a6f', soft: '#d7f6ee' },
  { color: '#e6a700', soft: '#fdf3bf' },
  { color: '#e5484d', soft: '#fde0e0' },
  { color: '#22c1a0', soft: '#d7f6ee' },
]
function prof(id, name, icon, i) {
  return { id, name, icon, color: PAL[i % PAL.length].color, soft: PAL[i % PAL.length].soft }
}

// Todas las profesiones disponibles al crear una comunidad
export const PROFESSIONS = [
  prof('tech', 'Tecnología y Programación', 'rocket', 0),
  prof('business', 'Negocios y Finanzas', 'trending', 1),
  prof('design', 'Diseño y Creatividad', 'edit', 2),
  prof('marketing', 'Marketing y Ventas', 'megaphone', 3),
  prof('health', 'Salud y Bienestar', 'heart', 4),
  prof('fitness', 'Fitness y Deporte', 'trending', 0),
  prof('education', 'Educación y Enseñanza', 'file', 1),
  prof('languages', 'Idiomas', 'message', 2),
  prof('art', 'Arte y Música', 'star', 3),
  prof('photo', 'Fotografía y Video', 'video', 4),
  prof('writing', 'Escritura y Contenido', 'edit', 0),
  prof('cooking', 'Cocina y Gastronomía', 'star', 1),
  prof('coaching', 'Psicología y Coaching', 'users', 2),
  prof('law', 'Derecho y Legal', 'file', 3),
  prof('engineering', 'Ingeniería', 'settings', 4),
  prof('science', 'Ciencia e Investigación', 'chart', 0),
  prof('realestate', 'Inmobiliaria', 'layout', 1),
  prof('fashion', 'Moda y Belleza', 'star', 2),
  prof('personal', 'Desarrollo personal', 'heart', 3),
  prof('crafts', 'Oficios y Manualidades', 'settings', 4),
  prof('gaming', 'Gaming y eSports', 'play', 0),
  prof('other', 'Otra profesión', 'star', 1),
]

const COMMUNITIES = [
  {
    slug: 'codigo-pro', name: 'Código Pro', category: 'tech', cover: '/cover-tech.png',
    creator: 'Ana Restrepo', creatorRole: 'Ingeniera de Software', initials: 'AR',
    price: 19, members: 3240, rating: 4.9, reviewsCount: 412,
    tagline: 'Conviértete en desarrollador full-stack con proyectos reales y mentoría semanal.',
    about: 'Una comunidad para programadores que quieren subir de nivel. Cada semana publicamos retos, revisiones de código en vivo y recursos exclusivos. Aprende JavaScript, React, Node y arquitectura moderna directamente de quienes lo aplican a diario.',
    perks: ['Mentoría en vivo cada semana', 'Revisión de tu código', 'Proyectos guiados', 'Bolsa de empleo exclusiva'],
  },
  {
    slug: 'finanzas-claras', name: 'Finanzas Claras', category: 'business', cover: '/cover-business.png',
    creator: 'Mateo Gil', creatorRole: 'Asesor financiero', initials: 'MG',
    price: 15, members: 5120, rating: 4.8, reviewsCount: 690,
    tagline: 'Aprende a invertir, ahorrar y hacer crecer tu dinero sin tecnicismos.',
    about: 'Educación financiera práctica para personas reales. Análisis de mercado, estrategias de inversión y plantillas listas para usar.',
    perks: ['Análisis semanal de mercado', 'Plantillas de presupuesto', 'Sesiones de preguntas', 'Comunidad privada'],
  },
  {
    slug: 'diseno-vivo', name: 'Diseño Vivo', category: 'design', cover: '/cover-design.png',
    creator: 'Lucía Fernández', creatorRole: 'Product Designer', initials: 'LF',
    price: 12, members: 2180, rating: 4.9, reviewsCount: 305,
    tagline: 'Diseña productos digitales que la gente ama usar.',
    about: 'De wireframe a producto final. Aprende UI, UX e investigación con casos reales y críticas de portafolio.',
    perks: ['Críticas de portafolio', 'Archivos de Figma', 'Plantillas premium', 'Retos mensuales'],
  },
  {
    slug: 'crecimiento-360', name: 'Crecimiento 360', category: 'marketing', cover: '/cover-marketing.png',
    creator: 'Diego Soto', creatorRole: 'Growth Marketer', initials: 'DS',
    price: 0, members: 8400, rating: 4.7, reviewsCount: 540,
    tagline: 'Estrategias de marketing digital que sí convierten.',
    about: 'Comunidad gratuita para aprender marketing de contenidos, SEO, ads y embudos de venta.',
    perks: ['Plantillas de campañas', 'Casos de estudio', 'Comunidad activa', 'Webinars mensuales'],
  },
]

const SEED = {
  // Posts por comunidad (feed)
  posts: {
    'codigo-pro': [
      { id: 'p1', author: 'Ana Restrepo', initials: 'AR', time: 'hace 2 h', text: '🚀 Nuevo reto semanal: construye un clon de Spotify con React y la API de tu elección. Comparte tu repo en los comentarios y reviso el código de los 5 primeros.', likes: 86, liked: false, comments: 23, image: null },
      { id: 'p2', author: 'Ana Restrepo', initials: 'AR', time: 'hace 1 d', text: 'Subí la grabación de la mentoría sobre arquitectura limpia en Node. La encuentras en la pestaña de Lecciones. ¿Qué tema quieren para la próxima sesión?', likes: 142, liked: false, comments: 41, image: null },
    ],
    'finanzas-claras': [
      { id: 'p3', author: 'Mateo Gil', initials: 'MG', time: 'hace 5 h', text: 'Análisis de la semana: por qué la diversificación sigue siendo tu mejor defensa. Dejé la plantilla actualizada en Recursos. 📊', likes: 64, liked: false, comments: 12, image: null },
    ],
    'diseno-vivo': [
      { id: 'p4', author: 'Lucía Fernández', initials: 'LF', time: 'hace 3 h', text: 'Crítica de portafolio en vivo este jueves. Manden sus enlaces y elijo 8 para revisar en pantalla. ✏️', likes: 51, liked: false, comments: 18, image: null },
    ],
    'crecimiento-360': [
      { id: 'p5', author: 'Diego Soto', initials: 'DS', time: 'hace 1 h', text: 'El embudo de 3 pasos que usé para 10x mis conversiones. Hilo completo en Recursos 👇', likes: 98, liked: false, comments: 30, image: null },
    ],
  },
  // Comentarios por id de publicación
  comments: {
    p1: [
      { id: 'c1', author: 'Valentina R.', initials: 'VR', time: 'hace 1 h', text: '¡Justo lo que necesitaba! Ya estoy trabajando en el reto.', likes: 4, liked: false },
      { id: 'c2', author: 'Carlos M.', initials: 'CM', time: 'hace 40 min', text: 'Dejo mi repo: github.com/carlosm/spotify-clone 🎧', likes: 2, liked: false },
    ],
    p2: [
      { id: 'c3', author: 'Jorge P.', initials: 'JP', time: 'hace 20 h', text: 'Para la próxima me encantaría ver testing en Node 🙌', likes: 6, liked: false },
    ],
    p5: [
      { id: 'c4', author: 'Daniela F.', initials: 'DF', time: 'hace 50 min', text: 'Apliqué el embudo y ya veo más conversiones. Gracias Diego.', likes: 3, liked: false },
    ],
  },
  // Lecciones (videos) por comunidad
  lessons: {
    'codigo-pro': [
      { id: 'l1', title: 'Introducción al curso y configuración', dur: '08:24', free: true, thumb: '/cover-tech.png', desc: 'Bienvenida y cómo aprovechar la comunidad al máximo.' },
      { id: 'l2', title: 'Fundamentos de React: componentes y props', dur: '24:10', free: true, thumb: '/cover-tech.png', desc: 'Aprende los bloques básicos de cualquier app en React.' },
      { id: 'l3', title: 'Manejo de estado avanzado', dur: '31:45', free: false, thumb: '/cover-tech.png', desc: 'Patrones de estado escalables para apps reales.' },
      { id: 'l4', title: 'Arquitectura limpia en Node.js', dur: '42:08', free: false, thumb: '/cover-tech.png', desc: 'Estructura tu backend para crecer sin dolor.' },
      { id: 'l5', title: 'Despliegue y CI/CD', dur: '28:30', free: false, thumb: '/cover-tech.png', desc: 'Lleva tu proyecto a producción con confianza.' },
    ],
    'finanzas-claras': [
      { id: 'l6', title: 'Tu primer presupuesto en 20 minutos', dur: '19:50', free: true, thumb: '/cover-business.png', desc: 'Base para tomar el control de tu dinero.' },
      { id: 'l7', title: 'Cómo empezar a invertir desde cero', dur: '33:12', free: false, thumb: '/cover-business.png', desc: 'Instrumentos, riesgo y primeros pasos.' },
    ],
    'diseno-vivo': [
      { id: 'l8', title: 'Principios de jerarquía visual', dur: '17:40', free: true, thumb: '/cover-design.png', desc: 'Haz que tus diseños guíen la mirada.' },
      { id: 'l9', title: 'Sistemas de diseño en Figma', dur: '38:05', free: false, thumb: '/cover-design.png', desc: 'Crea componentes reutilizables y consistentes.' },
    ],
    'crecimiento-360': [
      { id: 'l10', title: 'Embudo de ventas explicado', dur: '21:00', free: true, thumb: '/cover-marketing.png', desc: 'Del clic a la conversión, paso a paso.' },
      { id: 'l11', title: 'SEO práctico para 2026', dur: '29:15', free: true, thumb: '/cover-marketing.png', desc: 'Posiciona tu contenido sin trucos.' },
    ],
  },
  // Recursos por comunidad
  resources: {
    'codigo-pro': [
      { id: 'r1', name: 'Plantilla de proyecto React + Vite', type: 'ZIP', size: '2.4 MB', free: true },
      { id: 'r2', name: 'Guía de arquitectura limpia (PDF)', type: 'PDF', size: '1.1 MB', free: false },
      { id: 'r3', name: 'Checklist de revisión de código', type: 'PDF', size: '320 KB', free: false },
    ],
    'finanzas-claras': [
      { id: 'r4', name: 'Plantilla de presupuesto mensual', type: 'XLSX', size: '180 KB', free: true },
      { id: 'r5', name: 'Calculadora de interés compuesto', type: 'XLSX', size: '210 KB', free: false },
    ],
    'diseno-vivo': [
      { id: 'r6', name: 'Kit de UI en Figma', type: 'FIG', size: '8.2 MB', free: false },
      { id: 'r7', name: 'Guía de tipografía', type: 'PDF', size: '640 KB', free: true },
    ],
    'crecimiento-360': [
      { id: 'r8', name: 'Plantilla de campaña en redes', type: 'PDF', size: '420 KB', free: true },
      { id: 'r9', name: 'Swipe file de copys que convierten', type: 'PDF', size: '900 KB', free: true },
    ],
  },
  // Reseñas por comunidad
  reviews: {
    'codigo-pro': [
      { id: 'rv1', author: 'Carlos M.', initials: 'CM', rating: 5, time: 'hace 1 semana', text: 'La mejor inversión en mi carrera. Conseguí trabajo en 3 meses gracias a los proyectos.' },
      { id: 'rv2', author: 'Valentina R.', initials: 'VR', rating: 5, time: 'hace 2 semanas', text: 'Las revisiones de código de Ana valen oro. Aprendí más aquí que en un año por mi cuenta.' },
      { id: 'rv3', author: 'Jorge P.', initials: 'JP', rating: 4, time: 'hace 1 mes', text: 'Muy buen contenido, me gustaría aún más profundidad en backend. Aun así, la recomiendo.' },
    ],
    'finanzas-claras': [
      { id: 'rv4', author: 'Sofía L.', initials: 'SL', rating: 5, time: 'hace 4 días', text: 'Por fin entiendo en qué invierto. Explicaciones clarísimas.' },
    ],
    'diseno-vivo': [
      { id: 'rv5', author: 'Andrés T.', initials: 'AT', rating: 5, time: 'hace 1 semana', text: 'Las críticas de portafolio cambiaron mi forma de diseñar.' },
    ],
    'crecimiento-360': [
      { id: 'rv6', author: 'Daniela F.', initials: 'DF', rating: 4, time: 'hace 6 días', text: 'Comunidad gratuita con contenido de pago. Increíble valor.' },
    ],
  },
  // Membresías del usuario
  memberships: ['crecimiento-360'],
  // Comunidades creadas por el usuario (dashboard)
  myCommunities: ['codigo-pro'],
}

// ----- Persistencia -----
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {}
  return JSON.parse(JSON.stringify(SEED))
}
let state = load()
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)) }

// ----- API -----
export const USER = { name: 'Tú', initials: 'TÚ' }

export function getCommunities() { return COMMUNITIES }
export function getCommunity(slug) { return COMMUNITIES.find(c => c.slug === slug) }
export function getCategory(id) {
  return CATEGORIES.find(c => c.id === id)
    || PROFESSIONS.find(c => c.id === id)
    || { id: 'other', name: 'General', color: '#446df6', soft: '#e8eefe', icon: 'star' }
}
export function getProfession(id) { return PROFESSIONS.find(c => c.id === id) }

export function getPosts(slug) { return state.posts[slug] || [] }
export function getAllPosts() {
  // feed de inicio: posts de comunidades a las que pertenece + gratuitas
  const out = []
  COMMUNITIES.forEach(c => {
    ;(state.posts[c.slug] || []).forEach(p => out.push({ ...p, community: c.name, slug: c.slug }))
  })
  return out
}
export function addPost(slug, text, image) {
  const post = { id: 'p' + Date.now(), author: USER.name, initials: USER.initials, time: 'ahora', text, likes: 0, liked: false, comments: 0, image: image || null }
  if (!state.posts[slug]) state.posts[slug] = []
  state.posts[slug].unshift(post)
  save()
  return post
}
export function toggleLike(slug, id) {
  const p = (state.posts[slug] || []).find(x => x.id === id)
  if (p) { p.liked = !p.liked; p.likes += p.liked ? 1 : -1; save() }
  return p
}

// ----- Comentarios -----
export function getComments(postId) {
  if (!state.comments) state.comments = {}
  return state.comments[postId] || []
}
export function addComment(slug, postId, text) {
  if (!state.comments) state.comments = {}
  const c = { id: 'c' + Date.now(), author: USER.name, initials: USER.initials, time: 'ahora', text, likes: 0, liked: false }
  if (!state.comments[postId]) state.comments[postId] = []
  state.comments[postId].push(c)
  // mantener sincronizado el contador del post
  const p = (state.posts[slug] || []).find(x => x.id === postId)
  if (p) p.comments = (p.comments || 0) + 1
  save()
  return c
}
export function toggleCommentLike(postId, commentId) {
  const c = (state.comments?.[postId] || []).find(x => x.id === commentId)
  if (c) { c.liked = !c.liked; c.likes += c.liked ? 1 : -1; save() }
  return c
}

export function getLessons(slug) { return state.lessons[slug] || [] }
export function addLesson(slug, { title, desc, dur, free, thumb }) {
  const l = { id: 'l' + Date.now(), title, desc: desc || '', dur: dur || '00:00', free: !!free, thumb: thumb || '/cover-tech.png' }
  if (!state.lessons[slug]) state.lessons[slug] = []
  state.lessons[slug].push(l)
  save()
  return l
}
export function getResources(slug) { return state.resources[slug] || [] }
export function addResource(slug, { name, type, size, free }) {
  const r = { id: 'r' + Date.now(), name, type: type || 'PDF', size: size || '—', free: !!free }
  if (!state.resources[slug]) state.resources[slug] = []
  state.resources[slug].push(r)
  save()
  return r
}

export function getReviews(slug) { return state.reviews[slug] || [] }
export function addReview(slug, rating, text) {
  const r = { id: 'rv' + Date.now(), author: USER.name, initials: USER.initials, rating, text, time: 'ahora' }
  if (!state.reviews[slug]) state.reviews[slug] = []
  state.reviews[slug].unshift(r)
  save()
  return r
}
export function avgRating(slug) {
  const r = getReviews(slug)
  if (!r.length) return 0
  return r.reduce((a, b) => a + b.rating, 0) / r.length
}

export function isMember(slug) { return state.memberships.includes(slug) }
export function joinCommunity(slug) {
  if (!state.memberships.includes(slug)) state.memberships.push(slug)
  save()
}
export function getMemberships() { return state.memberships.map(getCommunity).filter(Boolean) }

export function getMyCommunities() { return state.myCommunities.map(getCommunity).filter(Boolean) }
export function createCommunity(data) {
  const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString(36)
  const community = {
    slug, name: data.name, category: data.category, cover: data.cover || '/cover-tech.png',
    creator: USER.name, creatorRole: 'Creador', initials: USER.initials,
    price: Number(data.price) || 0, members: 0, rating: 0, reviewsCount: 0,
    tagline: data.tagline, about: data.about, perks: data.perks || [],
  }
  COMMUNITIES.unshift(community)
  state.myCommunities.push(slug)
  state.posts[slug] = []; state.lessons[slug] = []; state.resources[slug] = []; state.reviews[slug] = []

  // Contenido de bienvenida gratis para que la comunidad no se sienta vacía
  if (data.seedFree) {
    state.posts[slug].push({
      id: 'p' + Date.now(), author: USER.name, initials: USER.initials, time: 'ahora',
      text: `¡Bienvenido a ${data.name}! 🎉 Este es el inicio de nuestra comunidad. Preséntate en los comentarios y cuéntanos qué quieres aprender.`,
      likes: 0, liked: false, comments: 0, image: community.cover,
    })
    state.lessons[slug].push({
      id: 'l' + Date.now(), title: 'Lección de bienvenida (gratis)', dur: '03:00', free: true,
      thumb: community.cover, desc: 'Cómo aprovechar al máximo esta comunidad. Acceso gratuito para todos.',
    })
    state.resources[slug].push({
      id: 'r' + Date.now(), name: 'Guía de inicio rápido (PDF)', type: 'PDF', size: '120 KB', free: true,
    })
  }
  save()
  return community
}
