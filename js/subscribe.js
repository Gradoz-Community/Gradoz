import { icon } from './icons.js'
import { openModal, closeModal, toast, esc, money } from './ui.js'
import { joinCommunity } from './data.js'

// Flujo de suscripción de varios pasos. onDone() se llama al unirse.
export function startSubscribe(community, onDone) {
  if (community.price === 0) {
    // Gratuita: unión directa con confirmación
    openModal(stepConfirmFree(community))
    wireFree(community, onDone)
    return
  }
  let step = 1
  const overlay = openModal(stepPlan(community))
  wirePlan()

  function go(n) {
    step = n
    const modal = overlay.querySelector('.modal')
    if (n === 1) { modal.innerHTML = stepPlan(community); wirePlan() }
    if (n === 2) { modal.innerHTML = stepPayment(community); wirePayment() }
    if (n === 3) { modal.innerHTML = stepReview(community); wireReview() }
    if (n === 4) { modal.innerHTML = stepDone(community); wireDone() }
  }

  function wirePlan() {
    overlay.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal))
    overlay.querySelectorAll('[data-plan]').forEach(c => c.addEventListener('click', () => {
      overlay.querySelectorAll('[data-plan]').forEach(x => x.style.borderColor = 'var(--border)')
      c.style.borderColor = 'var(--primary)'
      c.querySelector('input').checked = true
    }))
    overlay.querySelector('[data-next]').addEventListener('click', () => go(2))
  }
  function wirePayment() {
    overlay.querySelector('[data-back]').addEventListener('click', () => go(1))
    overlay.querySelector('[data-close]')?.addEventListener('click', closeModal)
    const form = overlay.querySelector('#pay-form')
    overlay.querySelector('#card-num').addEventListener('input', e => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
    })
    form.addEventListener('submit', e => { e.preventDefault(); go(3) })
  }
  function wireReview() {
    overlay.querySelector('[data-back]').addEventListener('click', () => go(2))
    overlay.querySelector('[data-pay]').addEventListener('click', () => {
      const btn = overlay.querySelector('[data-pay]')
      btn.disabled = true; btn.textContent = 'Procesando...'
      setTimeout(() => go(4), 900)
    })
  }
  function wireDone() {
    joinCommunity(community.slug)
    overlay.querySelector('[data-finish]').addEventListener('click', () => { closeModal(); onDone && onDone() })
  }
}

function wireFree(community, onDone) {
  const overlay = document.getElementById('modal-overlay')
  overlay.querySelector('[data-close]')?.addEventListener('click', closeModal)
  overlay.querySelector('[data-join]').addEventListener('click', () => {
    joinCommunity(community.slug)
    toast('¡Te uniste a ' + community.name + '!')
    closeModal(); onDone && onDone()
  })
}

// ---- Pasos ----
function stepHead(community, n, total) {
  const dots = Array.from({ length: total }, (_, i) => `<span style="width:24px;height:4px;border-radius:2px;background:${i < n ? 'var(--primary)' : 'var(--border)'}"></span>`).join('')
  return `<div class="modal-head"><div><div class="flex gap-2 mb-2">${dots}</div><h3 style="font-size:1.2rem">Suscríbete a ${esc(community.name)}</h3></div><button class="modal-close" data-close aria-label="Cerrar">${icon('x', 22)}</button></div>`
}

function stepPlan(c) {
  const yearly = Math.round(c.price * 12 * 0.8)
  return `${stepHead(c, 1, 3)}
    <div class="modal-body">
      <p class="text-muted mb-4">Elige tu plan. Cancela cuando quieras.</p>
      <label class="qa" data-plan style="border-color:var(--primary);cursor:pointer;margin-bottom:12px">
        <input type="radio" name="plan" checked style="accent-color:var(--primary);width:18px;height:18px" />
        <div style="flex:1"><strong style="font-family:var(--font-heading);font-size:1.05rem">Mensual</strong><div class="text-muted" style="font-size:.85rem">Facturación cada mes</div></div>
        <div class="price">$${c.price}<small>/mes</small></div>
      </label>
      <label class="qa" data-plan style="cursor:pointer">
        <input type="radio" name="plan" style="accent-color:var(--primary);width:18px;height:18px" />
        <div style="flex:1"><strong style="font-family:var(--font-heading);font-size:1.05rem">Anual <span class="badge badge-green">Ahorra 20%</span></strong><div class="text-muted" style="font-size:.85rem">Facturación anual</div></div>
        <div class="price">$${yearly}<small>/año</small></div>
      </label>
      <button class="btn btn-primary btn-block btn-lg mt-6" data-next>Continuar ${icon('arrowright', 18)}</button>
    </div>`
}

function stepPayment(c) {
  return `${stepHead(c, 2, 3)}
    <div class="modal-body">
      <p class="text-muted mb-4">Datos de pago seguros.</p>
      <form id="pay-form">
        <div class="field"><label for="card-name">Nombre en la tarjeta</label><input class="input" id="card-name" placeholder="Ana Restrepo" required /></div>
        <div class="field"><label for="card-num">Número de tarjeta</label><div class="input-icon">${icon('dollar', 18)}<input class="input" id="card-num" inputmode="numeric" placeholder="4242 4242 4242 4242" required /></div></div>
        <div class="flex gap-3">
          <div class="field" style="flex:1"><label for="card-exp">Vence</label><input class="input" id="card-exp" placeholder="MM/AA" required /></div>
          <div class="field" style="flex:1"><label for="card-cvc">CVC</label><input class="input" id="card-cvc" inputmode="numeric" placeholder="123" maxlength="4" required /></div>
        </div>
        <div class="flex gap-3 mt-2">
          <button type="button" class="btn btn-outline" data-back>${icon('arrowleft', 18)} Atrás</button>
          <button type="submit" class="btn btn-primary" style="flex:1">Revisar pedido</button>
        </div>
      </form>
    </div>`
}

function stepReview(c) {
  return `${stepHead(c, 3, 3)}
    <div class="modal-body">
      <div class="card-pad" style="background:var(--muted-soft);border-radius:12px;margin-bottom:16px">
        <div class="flex justify-between mb-2"><span>Suscripción ${esc(c.name)}</span><strong>$${c.price}/mes</strong></div>
        <div class="flex justify-between text-muted" style="font-size:.88rem"><span>Impuestos estimados</span><span>$0</span></div>
        <div class="side-sep"></div>
        <div class="flex justify-between"><strong style="font-family:var(--font-heading)">Total hoy</strong><strong class="price" style="font-size:1.2rem">$${c.price}</strong></div>
      </div>
      <p class="text-muted mb-4" style="font-size:.85rem">Al confirmar aceptas la renovación automática mensual. Puedes cancelar en cualquier momento desde tu perfil.</p>
      <div class="flex gap-3">
        <button class="btn btn-outline" data-back>${icon('arrowleft', 18)} Atrás</button>
        <button class="btn btn-primary" style="flex:1" data-pay>Pagar $${c.price} y unirme</button>
      </div>
    </div>`
}

function stepDone(c) {
  return `
    <div class="modal-body text-center" style="padding:36px 24px">
      <div class="cat-icon" style="background:var(--primary-soft);color:var(--primary);width:72px;height:72px;margin:0 auto 18px">${icon('check', 36)}</div>
      <h3 style="font-size:1.5rem;margin-bottom:8px">¡Bienvenido a ${esc(c.name)}!</h3>
      <p class="text-muted mb-6">Ya tienes acceso completo a videos, recursos y la comunidad.</p>
      <button class="btn btn-primary btn-block btn-lg" data-finish>Empezar a aprender ${icon('rocket', 18)}</button>
    </div>`
}

function stepConfirmFree(c) {
  return `${(`<div class="modal-head"><h3 style="font-size:1.2rem">Unirte a ${esc(c.name)}</h3><button class="modal-close" data-close aria-label="Cerrar">${icon('x', 22)}</button></div>`)}
    <div class="modal-body">
      <p class="text-muted mb-4">Esta comunidad es <strong>gratuita</strong>. Únete para acceder a todo el contenido.</p>
      <ul class="mb-6">${c.perks.map(p => `<li class="flex items-center gap-3 mb-2">${icon('check', 18)} ${esc(p)}</li>`).join('')}</ul>
      <button class="btn btn-primary btn-block btn-lg" data-join>Unirme gratis ${icon('arrowright', 18)}</button>
    </div>`
}
