const loginForm = document.getElementById("loginForm");
const cadastroForm = document.getElementById("cadastroForm");
const mensagem = document.getElementById("mensagem");

const areaLogin = document.getElementById("areaLogin");
const areaCadastro = document.getElementById("areaCadastro");

const mostrarCadastro = document.getElementById("mostrarCadastro");
const voltarLogin = document.getElementById("voltarLogin");


// Mostrar cadastro
mostrarCadastro.addEventListener("click", (e) => {
    e.preventDefault();

    areaLogin.style.display = "none";
    areaCadastro.style.display = "block";
    mensagem.textContent = "";
});


// Voltar para login
voltarLogin.addEventListener("click", () => {

    areaCadastro.style.display = "none";
    areaLogin.style.display = "block";
    mensagem.textContent = "";

});


// LOGIN
loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;


    const resposta = await fetch("/login", {

        method: "POST",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify({
            usuario,
            senha
        })

    });


    const dados = await resposta.json();

    mensagem.textContent = dados.mensagem;

    mensagem.style.color = dados.sucesso ? "green" : "red";

});


// CADASTRO
cadastroForm.addEventListener("submit", async (e) => {

    e.preventDefault();


    const usuario = document.getElementById("novoUsuario").value;
    const senha = document.getElementById("novaSenha").value;


    const resposta = await fetch("/cadastro", {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify({
            usuario,
            senha
        })

    });


    const dados = await resposta.json();


    mensagem.textContent = dados.mensagem;

    mensagem.style.color = dados.sucesso ? "green" : "red";


    if(dados.sucesso){

        setTimeout(() => {

            areaCadastro.style.display = "none";
            areaLogin.style.display = "block";

        }, 1500);

    }

});
