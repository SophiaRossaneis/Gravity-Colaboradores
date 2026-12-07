/* ====================================== */
/* ELEMENTOS DO FORMULÁRIO */
/* ====================================== */

const email = document.getElementById("email");

const senha = document.getElementById("senha");

const mostrarSenha = document.getElementById("mostrar-senha");

const formulario = document.getElementById("form-login");

const lembrar = document.getElementById("lembrar");


/* ====================================== */
/* VERIFICAR SESSÃO EXISTENTE */
/* ====================================== */

const usuarioConectado = GravityAuth.usuarioAtual();

if (usuarioConectado) {

    GravityAuth.redirecionar(usuarioConectado);

}


/* ====================================== */
/* MOSTRAR E OCULTAR SENHA */
/* ====================================== */

mostrarSenha.addEventListener("click", function () {

    const oculta = senha.type === "password";

    senha.type = oculta ? "text" : "password";


    mostrarSenha.innerHTML = oculta

        ? '<i class="bi bi-eye"></i>'

        : '<i class="bi bi-eye-slash"></i>';


    mostrarSenha.setAttribute(

        "aria-label",

        oculta ? "Ocultar senha" : "Mostrar senha"

    );

});


/* ====================================== */
/* REALIZAR LOGIN */
/* ====================================== */

formulario.addEventListener("submit", function (event) {

    event.preventDefault();


    const emailDigitado = email.value.trim().toLowerCase();

    const senhaDigitada = senha.value;


    const acessoPermitido = GravityAuth.entrar(

        emailDigitado,

        senhaDigitada,

        lembrar.checked

    );


    if (!acessoPermitido) {

        alert("E-mail ou senha incorretos.");

        senha.focus();

    }

});