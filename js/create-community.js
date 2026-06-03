import { mountShell } from './shell.js'
import { icon } from './icons.js'
import { PROFESSIONS, createCommunity } from './data.js'
import { esc, toast } from './ui.js'

const COVERS = [
  { id: '/gradoz/public/cover-tech.png', label: 'Tecnología' },
  { id: '/gradoz/public/cover-business.png', label: 'Negocios' },
  { id: '/gradoz/public/cover-design.png', label: 'Diseño' },
  { id: '/gradoz/public/cover-marketing.png', label: 'Marketing' },
]

const PERK_SUGGESTIONS = [
  'Mentoría en vivo cada semana', 'Comunidad privada', 'Recursos descargables',
  'Retos y proyectos guiados', 'Sesiones de preguntas y respuestas', 'Plantillas exclusivas',
  'Certificado al finalizar', 'Acceso a grabaciones',
]

let coverValue = '/cover-tech.png'   // puede ser una ruta o un dataURL subido
let perks = ['Comunidad privada', 'Recursos descargables']

function render() {
  const content = `
    <h1 class="page-title">Crear una comunidad</h1>
    <p class="page-sub">Comparte tu conocimiento y monetiza tu audiencia.</p>

    <form id="create-form" class="create-grid">
      <div class="section-card">
        <h3 class="form-section-title">1. Información básica</h3>
        <div class="field">
          <label for="f-name">Nombre de la comunidad *</label>
          <input class="input" id="f-name" maxlength="40" placeholder="Ej: Código Pro" required />
        </div>
        <div class="field">
          <label for="f-tagline">Frase corta *</label>
          <input class="input" id="f-tagline" maxlength="90" placeholder="Lo que tus miembros lograrán" required />
        </div>
        <div class="field">
          <label for="f-about">Descripción</label>
          <textarea class="textarea" id="f-about" rows="4" placeholder="Cuenta de qué trata tu comunidad..."></textarea>
        </div>
      </div>

      <div class="section-card">
        <h3 class="form-section-title">2. Categoría (profesión)</h3>
        <p class="text-muted" style="font-size:.85rem;margin-top:-8px;margin-bottom:14px">Elige la profesión que mejor describe tu comunidad.</p>
        <div class="cat-pick prof-pick">
          ${PROFESSIONS.map((c, i) => `
            <label class="cat-option">
              <input type="radio" name="category" value="${c.id}" ${i === 0 ? 'checked' : ''} />
              <span class="cat-option-box">
                <span class="cat-option-icon" style="background:${c.soft};color:${c.color}">${icon(c.icon, 18)}</span>
                ${esc(c.name)}
              </span>
            </label>`).join('')}
        </div>

        <h3 class="form-section-title mt-6">Portada</h3>
        <p class="text-muted" style="font-size:.85rem;margin-top:-8px;margin-bottom:14px">Sube una imagen desde tu dispositivo o elige una predeterminada.</p>

        <label class="upload-drop" id="cover-drop">
          <input type="file" id="cover-file" accept="image/*" hidden />
          <div id="cover-prompt" class="upload-prompt">
            ${icon('image', 26)}
            <strong>Subir portada</strong>
            <span class="text-muted">JPG o PNG · arrastra o toca aquí</span>
          </div>
          <img id="cover-preview" class="upload-preview hidden" alt="Vista previa de la portada" />
        </label>
        <div class="flex items-center gap-2 mt-2" id="cover-actions" hidden>
          <button type="button" class="btn btn-outline btn-sm" id="cover-remove">${icon('x', 15)} Quitar imagen</button>
        </div>

        <p class="text-muted" style="font-size:.82rem;margin:14px 0 8px">O usa una predeterminada:</p>
        <div class="cover-pick">
          ${COVERS.map((c, i) => `
            <label class="cover-option">
              <input type="radio" name="cover-preset" value="${c.id}" ${i === 0 ? 'checked' : ''} />
              <img src="${c.id}" alt="${c.label}" />
            </label>`).join('')}
        </div>
      </div>

      <div class="section-card">
        <h3 class="form-section-title">3. Qué incluye</h3>
        <p class="text-muted" style="font-size:.85rem;margin-top:-8px;margin-bottom:14px">Lista los beneficios que recibirán tus miembros. Aparecerán en tu comunidad.</p>
        <div class="perk-chips" id="perk-chips"></div>
        <div class="flex gap-2 mt-2">
          <input class="input" id="perk-input" placeholder="Ej: Mentoría en vivo cada semana" maxlength="60" />
          <button type="button" class="btn btn-outline" id="perk-add">${icon('plus', 16)} Añadir</button>
        </div>
        <p class="text-muted" style="font-size:.8rem;margin:12px 0 6px">Sugerencias:</p>
        <div class="perk-suggestions" id="perk-suggestions">
          ${PERK_SUGGESTIONS.map(p => `<button type="button" class="perk-suggestion" data-perk="${esc(p)}">${icon('plus', 13)} ${esc(p)}</button>`).join('')}
        </div>
      </div>

      <div class="section-card">
        <h3 class="form-section-title">4. Precio</h3>
        <div class="price-pick">
          <label class="price-option">
            <input type="radio" name="ptype" value="free" checked />
            <span class="price-option-box"><strong>Gratis</strong><small>Acceso abierto para todos</small></span>
          </label>
          <label class="price-option">
            <input type="radio" name="ptype" value="paid" />
            <span class="price-option-box"><strong>De pago</strong><small>Suscripción mensual vía Stripe</small></span>
          </label>
        </div>
        <div class="field mt-4" id="price-field" hidden>
          <label for="f-price">Precio mensual (USD)</label>
          <div class="input-icon"><span class="prefix">$</span><input class="input" id="f-price" type="number" min="1" value="19" style="padding-left:28px" /></div>
        </div>
        <label class="checkbox-row mt-4" style="cursor:pointer">
          <input type="checkbox" id="f-seed" checked />
          <span>Añadir contenido de bienvenida gratis (1 publicación, 1 lección y 1 recurso) para que tu comunidad no se vea vacía.</span>
        </label>
      </div>

      <div class="section-card create-summary">
        <h3 class="form-section-title">Resumen</h3>
        <div id="summary" class="text-muted" style="font-size:.9rem"></div>
        <button type="submit" class="btn btn-primary btn-lg btn-block mt-4">${icon('plus', 18)} Crear comunidad</button>
        <p class="text-muted" style="font-size:.78rem;margin-top:8px;text-align:center">Podrás editar todo más tarde.</p>
      </div>
    </form>`

  mountShell('create', content)
  bind()
}

function renderPerks() {
  const wrap = document.getElementById('perk-chips')
  wrap.innerHTML = perks.length
    ? perks.map((p, i) => `<span class="perk-chip">${icon('check', 13)} ${esc(p)}<button type="button" data-rm-perk="${i}" aria-label="Quitar">${icon('x', 13)}</button></span>`).join('')
    : '<span class="text-muted" style="font-size:.85rem">Aún no has añadido beneficios.</span>'
  wrap.querySelectorAll('[data-rm-perk]').forEach(b => b.addEventListener('click', () => {
    perks.splice(Number(b.dataset.rmPerk), 1); renderPerks(); updateSummary()
  }))
  // ocultar sugerencias ya añadidas
  document.querySelectorAll('[data-perk]').forEach(s => {
    s.style.display = perks.includes(s.dataset.perk) ? 'none' : ''
  })
}

let updateSummary = () => {}

function bind() {
  const form = document.getElementById('create-form')
  const priceField = document.getElementById('price-field')
  const summary = document.getElementById('summary')

  // ----- Portada: subir desde dispositivo -----
  const fileInput = document.getElementById('cover-file')
  const preview = document.getElementById('cover-preview')
  const prompt = document.getElementById('cover-prompt')
  const coverActions = document.getElementById('cover-actions')

  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { toast('Selecciona una imagen válida'); return }
    if (file.size > 4 * 1024 * 1024) { toast('La imagen supera 4 MB'); return }
    const reader = new FileReader()
    reader.onload = e => {
      coverValue = e.target.result
      preview.src = coverValue
      preview.classList.remove('hidden')
      prompt.classList.add('hidden')
      coverActions.hidden = false
      // desmarcar predeterminadas
      form.querySelectorAll('input[name="cover-preset"]').forEach(r => r.checked = false)
      updateSummary()
    }
    reader.readAsDataURL(file)
  })

  document.getElementById('cover-remove').addEventListener('click', () => {
    fileInput.value = ''
    preview.classList.add('hidden')
    prompt.classList.remove('hidden')
    coverActions.hidden = true
    const first = form.querySelector('input[name="cover-preset"]')
    if (first) { first.checked = true; coverValue = first.value }
    updateSummary()
  })

  form.querySelectorAll('input[name="cover-preset"]').forEach(r => r.addEventListener('change', () => {
    coverValue = r.value
    preview.classList.add('hidden')
    prompt.classList.remove('hidden')
    coverActions.hidden = true
    fileInput.value = ''
    updateSummary()
  }))

  // ----- Qué incluye -----
  const perkInput = document.getElementById('perk-input')
  function addPerk(value) {
    const v = (value || '').trim()
    if (!v) return
    if (perks.includes(v)) { toast('Ya añadiste ese beneficio'); return }
    if (perks.length >= 8) { toast('Máximo 8 beneficios'); return }
    perks.push(v); renderPerks(); updateSummary()
  }
  document.getElementById('perk-add').addEventListener('click', () => { addPerk(perkInput.value); perkInput.value = '' })
  perkInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addPerk(perkInput.value); perkInput.value = '' } })
  document.querySelectorAll('[data-perk]').forEach(s => s.addEventListener('click', () => addPerk(s.dataset.perk)))
  renderPerks()

  // ----- Resumen -----
  updateSummary = function () {
    const name = document.getElementById('f-name').value.trim() || 'Tu comunidad'
    const cat = PROFESSIONS.find(c => c.id === form.category.value)?.name || '—'
    const paid = form.ptype.value === 'paid'
    const price = paid ? '$' + (document.getElementById('f-price').value || 0) + '/mes' : 'Gratis'
    summary.innerHTML = `<strong>${esc(name)}</strong><br>Categoría: ${esc(cat)}<br>Precio: ${price}<br>Beneficios: ${perks.length}`
  }

  form.addEventListener('input', updateSummary)
  form.querySelectorAll('input[name="ptype"]').forEach(r => r.addEventListener('change', () => {
    priceField.hidden = form.ptype.value !== 'paid'
    updateSummary()
  }))
  updateSummary()

  form.addEventListener('submit', e => {
    e.preventDefault()
    const name = document.getElementById('f-name').value.trim()
    const tagline = document.getElementById('f-tagline').value.trim()
    if (!name || !tagline) { toast('Completa nombre y frase'); return }
    const paid = form.ptype.value === 'paid'
    const community = createCommunity({
      name, tagline,
      about: document.getElementById('f-about').value.trim(),
      category: form.category.value,
      cover: coverValue,
      price: paid ? Number(document.getElementById('f-price').value) : 0,
      perks: perks.slice(),
      seedFree: document.getElementById('f-seed').checked,
    })
    toast('¡Comunidad creada!')
    setTimeout(() => { location.href = '/community.html?c=' + community.slug }, 700)
  })
}

render()
