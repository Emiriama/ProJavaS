// ====== Validaciones ======
const regForm = document.getElementById('regForm');
const inputs = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  comments: document.getElementById('comments'),
  accept: document.getElementById('accept')
};

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function isValidPassword(v) {
  return v.length >= 6 && /[a-z]/.test(v) && /[A-Z]/.test(v) && /\d/.test(v);
}

function validateField(el) {
  const id = el.id;
  let ok = true, msg = '';

  if (el.required && !el.value.trim() && id !== 'accept') {
    ok = false; msg = 'Campo obligatorio';
  } else if (id === 'email' && !isValidEmail(el.value.trim())) {
    ok = false; msg = 'Email inválido';
  } else if (id === 'comments' && el.value.length > 50) {
    ok = false; msg = 'Máx 50 caracteres';
  } else if (id === 'password' && !isValidPassword(el.value)) {
    ok = false; msg = 'Password inseguro';
  } else if (id === 'accept' && !el.checked) {
    ok = false; msg = 'Debes aceptar';
  }

  if (!ok) {
    el.classList.add('invalid');
  } else {
    el.classList.remove('invalid');
  }

  return { ok, msg };
}

// Validar al perder el foco
Object.values(inputs).forEach(el => {
  el.addEventListener('blur', () => {
    const r = validateField(el);
    if (!r.ok) alert(el.id + ': ' + r.msg);
  });
});

// Validar al enviar
regForm.addEventListener('submit', e => {
  e.preventDefault();
  const fields = Object.values(inputs);
  const errors = fields.map(f => ({ f, r: validateField(f) })).filter(x => !x.r.ok);
  const out = document.getElementById('submitResult');

  if (errors.length) {
    out.textContent = 'Errores: ' + errors.map(e => e.f.id + ': ' + e.r.msg).join(' | ');
    errors[0].f.focus();
    alert('Formulario inválido');
  } else {
    out.textContent = 'Formulario válido — enviado (simulación).';
    alert('Formulario válido');
  }
});

// Resetear
document.getElementById('resetBtn').addEventListener('click', () => {
  regForm.reset();
  Object.values(inputs).forEach(i => i.classList.remove('invalid'));
  document.getElementById('submitResult').textContent = 'Sin intento de envío aún.';
});
