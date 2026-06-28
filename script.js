const btnDarkMode = document.getElementById('btn-dark-mode');

if (btnDarkMode) {
  btnDarkMode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    const isDark = document.body.classList.contains('dark-mode');
    btnDarkMode.textContent = isDark ? '☀️ Modo Claro' : '🌿 Modo Sustentável';
    btnDarkMode.setAttribute('aria-pressed', isDark);
  });
}

const formCalc   = document.getElementById('form-calculadora');
const inputConta = document.getElementById('input-conta');
const resultadoEl = document.getElementById('resultado-calc');

if (formCalc) {
  formCalc.addEventListener('submit', (e) => {
    e.preventDefault();

    const valorConta = parseFloat(inputConta.value.replace(',', '.'));

    if (isNaN(valorConta) || valorConta <= 0) {
      mostrarErroCalc('Por favor, insira um valor válido para a conta.');
      return;
    }

    const percentualEconomia = 0.70;
    const economiaMensal     = valorConta * percentualEconomia;
    const economiaAnual      = economiaMensal * 12;
    const economia10Anos     = economiaAnual * 10;

    resultadoEl.innerHTML = `
      <div class="calc-resultado-grid">
        <div class="calc-resultado-item">
          <span class="calc-resultado-label">Economia mensal</span>
          <span class="calc-resultado-valor">R$ ${formatarMoeda(economiaMensal)}</span>
        </div>
        <div class="calc-resultado-item">
          <span class="calc-resultado-label">Economia anual</span>
          <span class="calc-resultado-valor">R$ ${formatarMoeda(economiaAnual)}</span>
        </div>
        <div class="calc-resultado-item destaque">
          <span class="calc-resultado-label">Economia em 10 anos</span>
          <span class="calc-resultado-valor">R$ ${formatarMoeda(economia10Anos)}</span>
        </div>
      </div>
    `;
    resultadoEl.classList.add('visivel');
  });
}

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function mostrarErroCalc(msg) {
  resultadoEl.innerHTML = `<p class="calc-erro">${msg}</p>`;
  resultadoEl.classList.add('visivel');
}

const formContato = document.getElementById('form-contato');

const inputTelefone = document.getElementById('contato-telefone');
if (inputTelefone) {
  inputTelefone.addEventListener('input', () => {
    let v = inputTelefone.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) {
      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
      v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    } else if (v.length > 0) {
      v = `(${v}`;
    }
    inputTelefone.value = v;
  });
}

if (formContato) {
  formContato.addEventListener('submit', (e) => {
    e.preventDefault();

    limparErros();

    const nome     = document.getElementById('contato-nome');
    const email    = document.getElementById('contato-email');
    const telefone = document.getElementById('contato-telefone');
    const mensagem = document.getElementById('contato-mensagem');

    let valido = true;

    if (!nome.value.trim()) {
      mostrarErro(nome, 'O nome é obrigatório.');
      valido = false;
    }

    if (!email.value.trim()) {
      mostrarErro(email, 'O e-mail é obrigatório.');
      valido = false;
    } else if (!validarEmail(email.value)) {
      mostrarErro(email, 'Insira um e-mail válido.');
      valido = false;
    }

    const telefoneLimpo = telefone.value.replace(/\D/g, '');
    if (!telefone.value.trim()) {
      mostrarErro(telefone, 'O telefone é obrigatório.');
      valido = false;
    } else if (telefoneLimpo.length < 10) {
      mostrarErro(telefone, 'Insira um telefone válido com DDD.');
      valido = false;
    }

    if (!mensagem.value.trim()) {
      mostrarErro(mensagem, 'A mensagem é obrigatória.');
      valido = false;
    }

    if (valido) {
      mostrarSucessoFormulario();
    }
  });
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function mostrarErro(campo, msg) {
  campo.classList.add('campo-invalido');
  const erro = document.createElement('span');
  erro.className = 'campo-erro-msg';
  erro.textContent = msg;
  campo.parentNode.appendChild(erro);
}

function limparErros() {
  document.querySelectorAll('.campo-invalido').forEach(el => el.classList.remove('campo-invalido'));
  document.querySelectorAll('.campo-erro-msg').forEach(el => el.remove());
}

function mostrarSucessoFormulario() {
  const formContato = document.getElementById('form-contato');
  formContato.innerHTML = `
    <div class="form-sucesso">
      <div class="form-sucesso-icone">✓</div>
      <h3>Mensagem enviada!</h3>
      <p>Obrigado! Em breve nossa equipe entrará em contato.</p>
    </div>
  `;
}

const itensAcordeao = document.querySelectorAll('.acordeao-item');

itensAcordeao.forEach(item => {
  const btn     = item.querySelector('.acordeao-btn');
  const conteudo = item.querySelector('.acordeao-conteudo');

  if (!btn || !conteudo) return;

  btn.addEventListener('click', () => {
    const estaAberto = item.classList.contains('aberto');

    itensAcordeao.forEach(i => {
      i.classList.remove('aberto');
      i.querySelector('.acordeao-conteudo').style.maxHeight = null;
      i.querySelector('.acordeao-btn').setAttribute('aria-expanded', 'false');
    });

    if (!estaAberto) {
      item.classList.add('aberto');
      conteudo.style.maxHeight = conteudo.scrollHeight + 'px';
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});
