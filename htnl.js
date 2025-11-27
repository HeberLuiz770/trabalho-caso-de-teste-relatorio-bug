// Esta função é chamada quando o botão "Entrar" é clicado (veja o 'onclick' no HTML)
function fazerLogin() {
    // 1. Capturamos os valores digitados nos campos de E-mail e Senha
    let emailInput = document.getElementById('email').value;
    let senhaInput = document.getElementById('senha').value;

    // 2. Verificamos se algum dos campos está vazio
    if (emailInput === "" || senhaInput === "") {
        // Se estiver vazio, exibimos um alerta simples
        alert("Preencha todos os campos.");
    } else if(emailInput === "heber" && senhaInput == "123456"){
        // Se ambos os campos NÃO estiverem vazios
        // Redirecionamos o usuário para a página Home
        window.location.href = "home.html";
    }
    else {
        alert("E-mail ou senha incorretos ou não cadastrados")
    }
}