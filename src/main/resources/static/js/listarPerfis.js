async function carregarPerfis() {
  const container = document.getElementById('lista-perfis');
  const status = document.getElementById('status-lista');
  container.innerHTML = '';
  status.textContent = 'Carregando perfis...';

  try {
    const resposta = await fetch('/api/perfis');
    const texto = await resposta.text();

    if (!resposta.ok) {
      status.textContent = texto || 'sem conexao com banco';
      return;
    }

    if (!texto || texto === 'Nenhum perfil encontrado, crie um para começar') {
      status.textContent = 'Nenhum perfil encontrado, crie um para começar';
      return;
    }

    const perfis = JSON.parse(texto);

    if (!Array.isArray(perfis) || perfis.length === 0) {
      status.textContent = 'Nenhum perfil encontrado, crie um para começar';
      return;
    }

    status.textContent = '';
    container.innerHTML = perfis.map(perfil => `
      <div class="col-12 col-md-6 col-lg-4 d-flex">
        <div class="card-demanda perfil-card h-100 w-100">
          <div class="perfil-header">
            <div class="perfil-texto">
              <h5 class="fw-semibold mb-0">${perfil.nome || 'Sem nome'}</h5>
            </div>
            <div class="perfil-acoes">
              <span class="perfil-status">${perfil.status || 'Sem status'}</span>
              <button
                type="button"
                class="btn btn-sm delete-perfil fw-semibold"
                data-id="${perfil.id}"
                aria-label="Excluir perfil"
                title="Excluir perfil"
              >
                Excluir
              </button>
            </div>
          </div>

          <div class="perfil-local">
            <i class="bi bi-geo-alt"></i>
            <span>${perfil.local || 'Local não informado'}</span>
          </div>

          <div class="perfil-footer">
            <small>ID: ${perfil.id || 'N/A'}</small>
          </div>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.delete-perfil').forEach(botao => {
      botao.addEventListener('click', async () => {
        const perfilId = botao.dataset.id;
        const confirmar = window.confirm('Deseja excluir este perfil?');

        if (!confirmar) {
          return;
        }

        try {
          const resposta = await fetch(`/api/perfis/${perfilId}`, { method: 'DELETE' });
          const texto = await resposta.text();

          if (!resposta.ok) {
            status.textContent = texto || 'Não foi possível excluir o perfil';
            return;
          }

          status.textContent = texto || 'Perfil removido com sucesso';
          await carregarPerfis();
        } catch (error) {
          status.textContent = 'sem conexao com banco';
        }
      });
    });
  } catch (error) {
    status.textContent = 'sem conexao com banco';
  }
}

carregarPerfis();