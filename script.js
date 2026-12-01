// Lógica do Modo Claro / Escuro
const btnTema = document.getElementById("btn-tema");

btnTema.addEventListener("click", function() {
    document.body.classList.toggle("modo-claro");

    if (document.body.classList.contains("modo-claro")) {
        btnTema.textContent = "🌙 Modo Escuro";
    } else {
        btnTema.textContent = "☀️ Modo Claro";
    }
});

// Lógica dos botões de curtir
const botoesCurtir = document.querySelectorAll(".btn-curtir");

botoesCurtir.forEach(function(botao) {
    let curtiu = false;

    botao.addEventListener("click", function() {
        let texto = botao.querySelector("span");

        if (!curtiu) {
            texto.textContent = Number(texto.textContent) + 1;
            curtiu = true;
        } else {
            texto.textContent = Number(texto.textContent) - 1;
            curtiu = false;
        }
    });
});