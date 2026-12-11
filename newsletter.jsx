const { useState, useEffect } = React;

// Lista estática base com dados dinâmicos sobre benefícios e tópicos
const BENEFICIOS_MOCK = [
  {
    id: 1,
    icone: "bi-shield-check",
    titulo: "Prevenção & Saúde",
    descricao: "Alertas sobre calendário vacinal, vermifugação e parasitas.",
    tag: "Cuidados"
  },
  {
    id: 2,
    icone: "bi-heart-pulse",
    titulo: "Nutrição Balanceada",
    descricao: "Receitas caseiras seguras e alimentos proibidos para cães.",
    tag: "Nutrição"
  },
  {
    id: 3,
    icone: "bi-emoji-smile",
    titulo: "Comportamento & Bem-estar",
    descricao: "Dicas de adestramento positivo e redução de ansiedade.",
    tag: "Psicologia Canina"
  },
  {
    id: 4,
    icone: "bi-gift",
    titulo: "Descontos & Parcerias",
    descricao: "Condições especiais em pet shops, consultas e rações.",
    tag: "Benefícios"
  }
];

function NewsletterHealthDog() {
  // Estados para os inputs do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [carregando, setCarregando] = useState(false);

  // Estados para dados dinâmicos renderizados com .map()
  const [beneficios, setBeneficios] = useState([]);
  const [carregandoBeneficios, setCarregandoBeneficios] = useState(true);

  // Estado dinâmico com contador de inscritos gerenciado por useEffect
  const [totalInscritos, setTotalInscritos] = useState(1280);
  const [ultimoInscrito, setUltimoInscrito] = useState(null);

  /* =========================================================
     1. USO DO HOOK useEffect: Carregamento inicial assíncrono
     Simula a busca de tópicos da newsletter em uma API externa
     ========================================================= */
  useEffect(() => {
    const timerCarregamento = setTimeout(() => {
      setBeneficios(BENEFICIOS_MOCK);
      setCarregandoBeneficios(false);
    }, 700);

    // Recupera o último inscrito salvo localmente no navegador (localStorage)
    try {
      const salvo = localStorage.getItem('healthdog_ultimo_inscrito');
      if (salvo) {
        setUltimoInscrito(JSON.parse(salvo));
      }
    } catch (err) {
      console.warn("Acesso ao localStorage restrito no iframe:", err);
    }

    // Função de limpeza (cleanup) para evitar vazamento de memória
    return () => clearTimeout(timerCarregamento);
  }, []);

  /* =========================================================
     2. USO DO HOOK useEffect: Persistência no localStorage
     Atualiza o localStorage sempre que um novo usuário for registrado
     ========================================================= */
  useEffect(() => {
    if (ultimoInscrito) {
      try {
        localStorage.setItem('healthdog_ultimo_inscrito', JSON.stringify(ultimoInscrito));
      } catch (err) {
        console.warn("Não foi possível salvar no localStorage:", err);
      }
    }
  }, [ultimoInscrito]);

  // Submissão do formulário
  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback(null);

    // Validação front-end: campos vazios
    if (!nome.trim() || !email.trim()) {
      setFeedback({
        type: 'error',
        message: 'Por favor, preencha todos os campos obrigatórios (Nome e E-mail).'
      });
      return;
    }

    // Validação front-end: formato de e-mail com Expressão Regular
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFeedback({
        type: 'error',
        message: 'Por favor, insira um endereço de e-mail válido (exemplo: usuario@email.com).'
      });
      return;
    }

    // Simulação de processamento Front-end
    setCarregando(true);
    setTimeout(() => {
      const novoCadastro = {
        nome: nome.trim(),
        email: email.trim(),
        data: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setCarregando(false);
      setTotalInscritos((prev) => prev + 1);
      setUltimoInscrito(novoCadastro);

      setFeedback({
        type: 'success',
        message: `Tudo pronto, ${novoCadastro.nome}! Um e-mail de boas-vindas foi simulado para ${novoCadastro.email}.`
      });

      // Limpa os campos após o cadastro
      setNome('');
      setEmail('');
    }, 600);
  };

  const handleResetFeedback = () => {
    setFeedback(null);
  };

  return (
    <section className="newsletter-section p-4 p-md-5 shadow-sm">
      {/* Topo da seção com Logotipo, Contador Dinâmico e Apresentação */}
      <div className="row align-items-center mb-4 pb-3 border-bottom g-3">
        <div className="col-12 col-md-6 d-flex align-items-center gap-3">
          <img 
            src="LOGOTIPO.JPG" 
            alt="Logo Health Dog" 
            style={{ height: '58px', width: 'auto', objectFit: 'contain' }}
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/150x58/5c3d2e/ffffff?text=Health+Dog';
            }}
          />
          <div>
            <h3 className="fw-bold mb-0 fs-4" style={{ color: '#3E2723' }}>
              Newsletter Health Dog
            </h3>
            <small className="text-muted">Conhecimento veterinário direto no seu e-mail</small>
          </div>
        </div>

        <div className="col-12 col-md-6 text-md-end">
          <span className="subscribers-badge shadow-sm">
            <i className="bi bi-people-fill"></i>
            <span>+{totalInscritos.toLocaleString('pt-BR')} tutores inscritos</span>
          </span>
        </div>
      </div>

      <div className="row g-4">
        
        {/* Lado Esquerdo: Renderização de Lista Dinâmica com .map() */}
        <div className="col-12 col-lg-6">
          <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: '#3E2723' }}>
            <i className="bi bi-stars text-warning"></i>
            O que você recebe toda semana:
          </h5>

          {carregandoBeneficios ? (
            <div className="d-flex flex-column gap-2 py-3 text-center text-muted">
              <div className="spinner-border spinner-border-sm text-secondary mx-auto mb-2" role="status"></div>
              <small>Carregando temas e benefícios...</small>
            </div>
          ) : (
            <div className="row g-3">
              {beneficios.map((item) => (
                <div className="col-12 col-sm-6" key={item.id}>
                  <div className="benefit-item-card h-100 d-flex flex-column justify-content-between">
                    <div className="d-flex align-items-start gap-2 mb-2">
                      <div className="benefit-icon-badge">
                        <i className={`bi ${item.icone}`}></i>
                      </div>
                      <div>
                        <span className="badge bg-light text-dark border px-2 py-1 mb-1 small" style={{ fontSize: '0.7rem' }}>
                          {item.tag}
                        </span>
                        <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '0.9rem' }}>
                          {item.titulo}
                        </h6>
                      </div>
                    </div>
                    <p className="text-muted small mb-0" style={{ fontSize: '0.8rem', lineHeight: '1.3' }}>
                      {item.descricao}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Informação sobre último tutor inscrito */}
          {ultimoInscrito && (
            <div className="mt-3 p-2 px-3 rounded-3 bg-white border small text-muted d-flex align-items-center gap-2">
              <i className="bi bi-person-check-fill text-success"></i>
              <span>
                Último tutor inscrito: <strong>{ultimoInscrito.nome}</strong> às {ultimoInscrito.data}
              </span>
            </div>
          )}
        </div>

        {/* Lado Direito: Formulário de Inscrição em React */}
        <div className="col-12 col-lg-6">
          <div className="bg-white p-4 rounded-4 border shadow-sm h-100 d-flex flex-column justify-content-center">
            
            <h5 className="fw-bold mb-1" style={{ color: '#3E2723' }}>
              Cadastre-se gratuitamente
            </h5>
            <p className="text-muted small mb-3">
              Sem spam, apenas conteúdos selecionados para a longevidade do seu cão.
            </p>

            {feedback && feedback.type === 'success' ? (
              <div className="alert alert-success d-flex align-items-start justify-content-between p-3 rounded-3 shadow-sm border-0 mb-0" role="alert" style={{ backgroundColor: '#E2EBD8', color: '#275216' }}>
                <div className="d-flex align-items-center gap-3">
                  <i className="bi bi-check-circle-fill fs-2 text-success"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Inscrição Confirmada!</h6>
                    <p className="mb-0 small">{feedback.message}</p>
                  </div>
                </div>
                <button 
                  type="button" 
                  className="btn btn-sm btn-outline-success border-0"
                  onClick={handleResetFeedback}
                  title="Cadastrar outro e-mail"
                >
                  <i className="bi bi-arrow-repeat fs-5"></i>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {feedback && feedback.type === 'error' && (
                  <div className="alert alert-danger d-flex align-items-center gap-2 py-2 px-3 mb-3 rounded-3 border-0 small" role="alert">
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    <span>{feedback.message}</span>
                  </div>
                )}

                {/* Campo: Nome Completo */}
                <div className="mb-3">
                  <label htmlFor="inputNome" className="form-label small fw-semibold text-dark mb-1">
                    Nome Completo <span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0 text-muted">
                      <i className="bi bi-person"></i>
                    </span>
                    <input
                      id="inputNome"
                      type="text"
                      className="form-control border-start-0 ps-0 shadow-none"
                      placeholder="Digite seu nome completo aqui"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      disabled={carregando}
                      required
                    />
                  </div>
                </div>

                {/* Campo: E-mail */}
                <div className="mb-3">
                  <label htmlFor="inputEmail" className="form-label small fw-semibold text-dark mb-1">
                    E-mail <span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0 text-muted">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      id="inputEmail"
                      type="email"
                      className="form-control border-start-0 ps-0 shadow-none"
                      placeholder="nome@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={carregando}
                      required
                    />
                  </div>
                </div>

                {/* Botão Cadastrar */}
                <div className="d-grid pt-2">
                  <button
                    type="submit"
                    className="btn btn-brand-primary py-2 px-4 rounded-3 shadow-sm"
                    disabled={carregando}
                  >
                    {carregando ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Processando...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-envelope-paper-heart me-2"></i>
                        Cadastrar
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}

// Montagem do componente na raiz HTML
const rootElement = document.getElementById('react-newsletter-root');
const root = ReactDOM.createRoot(rootElement);
root.render(<NewsletterHealthDog />);