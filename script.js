document.addEventListener("DOMContentLoaded", function () {
  // 1. Controle do Dropdown de Cuidados
  const btn = document.getElementById("dropdownCuidados");
  const menu = document.getElementById("menuSuspensoCuidados");

  if (btn && menu) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const aberto = menu.classList.contains("show");
      if (aberto) {
        menu.classList.remove("show");
        btn.setAttribute("aria-expanded", "false");
      } else {
        menu.classList.add("show");
        btn.setAttribute("aria-expanded", "true");
      }
    });

    document.addEventListener("click", function (e) {
      if (!btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove("show");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. Sistema de Busca Front-End em JavaScript
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const searchFeedbackBar = document.getElementById("searchFeedbackBar");
  const searchFeedbackText = document.getElementById("searchFeedbackText");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const cardWrappers = document.querySelectorAll(".card-item-wrapper");

  function normalizar(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function executarBusca() {
    const queryOriginal = searchInput.value.trim();
    const termo = normalizar(queryOriginal);

    if (termo === "") {
      limparBusca();
      return;
    }

    let encontrados = 0;
    let primeiroEncontrado = null;

    cardWrappers.forEach((wrapper) => {
      const card = wrapper.querySelector(".search-highlight-card");
      const titulo = card.getAttribute("data-card-title") || "";
      const desc = card.getAttribute("data-card-desc") || "";
      const conteudoCard = normalizar(titulo + " " + desc);

      if (conteudoCard.includes(termo)) {
        wrapper.style.display = "block";
        card.classList.add("highlighted");
        encontrados++;
        if (!primeiroEncontrado) {
          primeiroEncontrado = card;
        }
      } else {
        wrapper.style.display = "none";
        card.classList.remove("highlighted");
      }
    });

    searchFeedbackBar.classList.remove("d-none");
    if (encontrados > 0) {
      searchFeedbackText.innerHTML = `🐾 Encontramos <strong>${encontrados}</strong> resultado(s) para "<em>${queryOriginal}</em>".`;
      if (primeiroEncontrado) {
        primeiroEncontrado.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else {
      searchFeedbackText.innerHTML = `Nenhum resultado encontrado para "<em>${queryOriginal}</em>". Tente buscar por <em>alimentação</em>, <em>sonho</em> ou <em>focinho</em>.`;
    }
  }

  function limparBusca() {
    searchInput.value = "";
    cardWrappers.forEach((wrapper) => {
      wrapper.style.display = "block";
      const card = wrapper.querySelector(".search-highlight-card");
      if (card) card.classList.remove("highlighted");
    });
    searchFeedbackBar.classList.add("d-none");
  }

  searchBtn.addEventListener("click", executarBusca);
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      executarBusca();
    }
  });
  searchInput.addEventListener("input", function () {
    if (this.value.trim() === "") {
      limparBusca();
    }
  });
  clearSearchBtn.addEventListener("click", limparBusca);
});

// 3. Validação do Formulário de Contato no Rodapé
  const formContato = document.getElementById("formContatoFooter");
  const contatoFeedback = document.getElementById("contatoFeedback");

  if (formContato && contatoFeedback) {
    formContato.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("contatoNome").value.trim();
      const telefone = document.getElementById("contatoTelefone").value.trim();
      const email = document.getElementById("contatoEmail").value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nome || !telefone || !email) {
        contatoFeedback.className = "alert alert-danger py-2 px-3 small mb-3";
        contatoFeedback.textContent = "Preencha Nome Completo, Telefone e E-mail.";
        return;
      }

      if (!emailRegex.test(email)) {
        contatoFeedback.className = "alert alert-danger py-2 px-3 small mb-3";
        contatoFeedback.textContent = "Informe um endereço de e-mail válido.";
        return;
      }

      contatoFeedback.className = "alert alert-success py-2 px-3 small mb-3";
      contatoFeedback.textContent = `Obrigado! Seus dados foram registrados com sucesso. Em breve retornaremos o contato!`;
      formContato.reset();
    });
  }