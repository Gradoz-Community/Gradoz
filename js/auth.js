import { icon } from './icons.js'
import { toast } from './ui.js'

function field(id, label, type, placeholder, ic) {
  const isPwd = type === 'password'
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      <div class="input-icon">
        ${icon(ic, 18)}
        <input class="input" id="${id}" type="${type}" placeholder="${placeholder}" ${isPwd ? 'data-pwd' : ''} required />
        ${isPwd ? `<button type="button" class="modal-close" data-toggle="${id}" style="position:absolute;right:6px;top:50%;transform:translateY(-50%)" aria-label="Mostrar contraseña">${icon('eye', 18)}</button>` : ''}
      </div>
    </div>`
}

const socials = `
  <div class="social-row">
    <button type="button" class="btn btn-outline btn-block" data-social>${icon('google', 18)} Continuar con Google</button>
    <button type="button" class="btn btn-outline btn-block" data-social>${icon('apple', 18)} Continuar con Apple</button>
  </div>`

const SIDE = {
  signup: { h: 'Empieza a aprender hoy', p: 'Crea tu cuenta gratis y accede a comunidades de expertos en tecnología, negocios, diseño y más.' },
  login: { h: 'Bienvenido de vuelta', p: 'Inicia sesión para continuar aprendiendo con tus comunidades.' },
  forgot: { h: 'Recupera tu acceso', p: 'Te enviaremos un enlace para restablecer tu contraseña.' },
}

function forms(mode) {
  if (mode === 'signup') {
    return {
      title: 'Crea tu cuenta', sub: 'Únete a Gradoz en menos de un minuto.',
      body: `
        ${socials}
        <div class="divider">o con tu correo</div>
        <form id="auth-form">
          ${field('name', 'Nombre completo', 'text', 'Ana Restrepo', 'user')}
          ${field('email', 'Correo electrónico', 'email', 'tu@correo.com', 'mail')}
          ${field('password', 'Contraseña', 'password', 'Mínimo 8 caracteres', 'lock')}
          <div class="checkbox-row mb-4"><input type="checkbox" id="terms" required /><label for="terms" style="margin:0;font-weight:500">Acepto los términos y la política de privacidad</label></div>
          <button type="submit" class="btn btn-primary btn-block btn-lg">Crear cuenta</button>
        </form>
        <p class="text-center text-muted mt-6" style="font-size:.9rem">¿Ya tienes cuenta? <a href="/login.html" class="text-primary" style="font-weight:600">Inicia sesión</a></p>`,
    }
  }
  if (mode === 'login') {
    return {
      title: 'Inicia sesión', sub: 'Accede a tus comunidades.',
      body: `
        ${socials}
        <div class="divider">o con tu correo</div>
        <form id="auth-form">
          ${field('email', 'Correo electrónico', 'email', 'tu@correo.com', 'mail')}
          ${field('password', 'Contraseña', 'password', 'Tu contraseña', 'lock')}
          <div class="flex justify-between items-center mb-4">
            <div class="checkbox-row"><input type="checkbox" id="remember" /><label for="remember" style="margin:0;font-weight:500">Recordarme</label></div>
            <a href="/forgot-password.html" class="text-primary" style="font-weight:600;font-size:.9rem">¿Olvidaste tu contraseña?</a>
          </div>
          <button type="submit" class="btn btn-primary btn-block btn-lg">Iniciar sesión</button>
        </form>
        <p class="text-center text-muted mt-6" style="font-size:.9rem">¿No tienes cuenta? <a href="/signup.html" class="text-primary" style="font-weight:600">Crear cuenta</a></p>`,
    }
  }
  return {
    title: 'Restablecer contraseña', sub: 'Ingresa tu correo y te enviaremos las instrucciones.',
    body: `
      <form id="auth-form">
        ${field('email', 'Correo electrónico', 'email', 'tu@correo.com', 'mail')}
        <button type="submit" class="btn btn-primary btn-block btn-lg">Enviar enlace</button>
      </form>
      <p class="text-center text-muted mt-6" style="font-size:.9rem"><a href="/login.html" class="text-primary" style="font-weight:600">← Volver a iniciar sesión</a></p>`,
  }
}

export function renderAuth(mode) {
  const f = forms(mode)
  const side = SIDE[mode]
  document.getElementById('app').innerHTML = `
    <div class="auth-wrap">
      <div class="auth-side">
        <a href="/index.html" class="logo" style="color:#fff"><span class="logo-mark" style="background:#fff;color:var(--primary);box-shadow:3px 3px 0 var(--secondary)">G</span><span>Gradoz</span></a>
        <div>
          <h2>${side.h}</h2>
          <p>${side.p}</p>
          <div class="auth-quote">
            <p style="margin-bottom:10px">"La mejor inversión en mi carrera. Conseguí trabajo en 3 meses."</p>
            <div class="flex items-center gap-3"><div class="avatar-ph" style="width:36px;height:36px;background:rgba(255,255,255,.2);color:#fff">CM</div><div><strong style="font-family:var(--font-heading)">Carlos M.</strong><div style="opacity:.8;font-size:.82rem">Miembro de Código Pro</div></div></div>
          </div>
        </div>
        <div style="opacity:.7;font-size:.85rem">© 2026 Gradoz</div>
      </div>
      <div class="auth-main">
        <div class="auth-card">
          <a href="/index.html" class="logo mb-6" style="display:none"></a>
          <h1>${f.title}</h1>
          <p class="auth-sub">${f.sub}</p>
          ${f.body}
        </div>
      </div>
    </div>`

  // toggle password
  document.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = document.getElementById(btn.dataset.toggle)
      const show = inp.type === 'password'
      inp.type = show ? 'text' : 'password'
      btn.innerHTML = icon(show ? 'eyeoff' : 'eye', 18)
    })
  })
  document.querySelectorAll('[data-social]').forEach(b => b.addEventListener('click', () => toast('Demo: autenticación social no conectada')))

  document.getElementById('auth-form').addEventListener('submit', e => {
    e.preventDefault()
    if (mode === 'forgot') {
      document.querySelector('.auth-card').innerHTML = `
        <div class="text-center">
          <div class="cat-icon" style="background:var(--primary-soft);color:var(--primary);width:64px;height:64px;margin:0 auto 18px">${icon('check', 30)}</div>
          <h1>Revisa tu correo</h1>
          <p class="auth-sub">Te enviamos un enlace para restablecer tu contraseña.</p>
          <a href="/login.html" class="btn btn-primary btn-block btn-lg">Volver a iniciar sesión</a>
        </div>`
      return
    }
    toast(mode === 'signup' ? '¡Cuenta creada! Bienvenido a Gradoz' : 'Sesión iniciada')
    setTimeout(() => location.href = '/home.html', 700)
  })
}
