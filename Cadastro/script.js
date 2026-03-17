
function cadastrar() {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("emailCadastro").value;
  const senha = document.getElementById("senhaCadastro").value;
  const tipo = document.getElementById("tipo").value;

  if (nome === "" || email === "" || senha === "") {
    alert("Preencha todos os campos!");
    return;
  }

  const usuario = {
    nome,
    email,
    senha,
    tipo
  };

  localStorage.setItem("usuarioCadastrado", JSON.stringify(usuario));

  alert("Cadastro realizado com sucesso!");
  window.location.href = "index.html";
}

function login() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  const usuarioSalvo = JSON.parse(localStorage.getItem("usuarioCadastrado"));

  if (!usuarioSalvo) {
    alert("Nenhum usuário cadastrado!");
    return;
  }

  if (email === "" || senha === "") {
    alert("Preencha todos os campos!");
    return;
  }

  if (email !== usuarioSalvo.email || senha !== usuarioSalvo.senha) {
    alert("E-mail ou senha incorretos!");
    return;
  }

  localStorage.setItem("usuario", JSON.stringify(usuarioSalvo));
  window.location.href = "dashboard.html";
}

function carregarDashboard() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    window.location.href = "index.html";
    return;
  }

  document.getElementById("nomeUsuario").innerText = usuario.nome;
  document.getElementById("tipoUsuario").innerText = usuario.tipo;
  document.getElementById("nomePainel").innerText = usuario.nome;

  if (document.getElementById("tipoPainel")) {
    document.getElementById("tipoPainel").innerText = usuario.tipo;
  }

  document.getElementById("iniciais").innerText = usuario.nome.charAt(0);
}

function logout() {
  localStorage.removeItem("usuario");
  window.location.href = "index.html";
}

if (window.location.pathname.includes("dashboard.html")) {
  carregarDashboard();
}