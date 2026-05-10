// Alternar tema claro/escuro
document.getElementById("temaBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});

// Validação do formulário
document.getElementById("contatoForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  // Regex simples para validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nome || !email || !mensagem) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Por favor, insira um e-mail válido.");
    return;
  }

  // Simulação de envio
  alert("Mensagem enviada com sucesso!");
  this.reset();
});
