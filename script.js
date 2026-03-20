// Confirma que o JS está rodando
console.log("JS funcionando!");

// Seleciona o botão e os agentes
const botao = document.querySelector(".botao");
const agentes = document.querySelectorAll(".item");
const titulo = document.querySelector(".titulo-secao");

// Detalhes para cada agente
const detalhes = {
  Deadlock: "Deadlock é um agente com habilidades de controle de área.",
  Mics: "Mics é especialista em suporte e utilitários.",
  Omen: "Omen usa habilidades de sombra para confundir inimigos.",
  Clove: "Clove é ágil e precisa em combates de curta distância."
};

// Função para remover destaque dos agentes
function limparSelecao() {
  agentes.forEach(a => a.classList.remove("selecionado"));
}

// Adiciona clique em cada agente para mostrar detalhes e destacar
agentes.forEach((agente) => {
  agente.addEventListener("click", () => {
    limparSelecao();
    agente.classList.add("selecionado");
    alert(detalhes[agente.textContent] || "Sem detalhes disponíveis.");
  });
});

// Efeito hover no botão (muda cor)
botao.addEventListener("mouseenter", () => {
  botao.style.backgroundColor = "#ff4500"; // laranja forte
});

botao.addEventListener("mouseleave", () => {
  botao.style.backgroundColor = ""; // volta para original
});

// Função para simular carregamento no botão ao clicar
botao.addEventListener("click", () => {
  botao.textContent = "Carregando agentes...";
  botao.disabled = true; // desativa o botão temporariamente
  botao.style.cursor = "wait";

  setTimeout(() => {
    botao.textContent = "Explorar Mais";
    botao.disabled = false;
    botao.style.cursor = "pointer";

    // Muda o título para mostrar que novos agentes foram "carregados"
    titulo.textContent = "Mais agentes adicionados em breve!";

    alert("Novos agentes estarão disponíveis em breve!");
  }, 2000);
});