const nomeInput = document.getElementById('nome');
const localInput = document.getElementById('local');

const mostrarAvisoCampo = (campo) => {
  campo.setCustomValidity('Preencha este campo');
  campo.reportValidity();
  campo.setCustomValidity('');
  campo.focus();
};

[nomeInput, localInput].forEach((campo) => {
  campo.addEventListener('input', () => campo.setCustomValidity(''));
});

document.getElementById('btnCriarPerfil').addEventListener('click', async () => {
  const nome = nomeInput.value.trim();
  const local = localInput.value.trim();
  const statusEl = document.querySelector('input[name="status"]:checked');
  const status = statusEl ? statusEl.value : null;
  const msgErro = document.getElementById('msg-erro');

  msgErro.textContent = '';

  if (!nome) {
    mostrarAvisoCampo(nomeInput);
    return;
  }

  if (!local) {
    mostrarAvisoCampo(localInput);
    return;
  }

  const perfil = { nome, local, status };

  try {
    const resposta = await fetch('/api/perfis', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(perfil)
    });

    if (resposta.status === 503) {
      msgErro.textContent = 'Sem conexão com banco';
      return;
    }

    if (!resposta.ok) {
      msgErro.textContent = 'Erro ao criar perfil';
      return;
    }

    window.location.href = 'listarPerfis.html';
  } catch (error) {
    msgErro.textContent = 'Sem conexão com banco';
  }
});