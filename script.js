/* =========================================================
   VOLTMAX — SCRIPT.JS
   Power Bank 20.000mAh
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. ELEMENTOS PRINCIPAIS
       ===================================================== */

    const header = document.querySelector("header");
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    const navLinks = document.querySelectorAll(".nav-link");
    const botaoTopo = document.querySelector(".botao-topo");


    /* =====================================================
       2. HEADER AO ROLAR A PÁGINA
       ===================================================== */

    function atualizarHeader() {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", atualizarHeader);

    atualizarHeader();


    /* =====================================================
       3. MENU MOBILE
       ===================================================== */

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", () => {

            const menuAberto =
                nav.classList.toggle("active");

            menuToggle.classList.toggle(
                "active",
                menuAberto
            );

            document.body.classList.toggle(
                "menu-open",
                menuAberto
            );

            menuToggle.setAttribute(
                "aria-expanded",
                menuAberto
            );

        });


        /* Fechar menu ao clicar em um link */

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("active");

                menuToggle.classList.remove("active");

                document.body.classList.remove(
                    "menu-open"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });


        /* Fechar menu clicando fora */

        document.addEventListener("click", event => {

            const clicouNoMenu =
                nav.contains(event.target);

            const clicouNoBotao =
                menuToggle.contains(event.target);

            if (
                !clicouNoMenu &&
                !clicouNoBotao &&
                nav.classList.contains("active")
            ) {

                nav.classList.remove("active");

                menuToggle.classList.remove("active");

                document.body.classList.remove(
                    "menu-open"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    /* =====================================================
       4. NAVEGAÇÃO SUAVE
       ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener("click", function (event) {

                const destino =
                    this.getAttribute("href");

                if (
                    !destino ||
                    destino === "#"
                ) {
                    return;
                }

                const elemento =
                    document.querySelector(destino);

                if (!elemento) {
                    return;
                }

                event.preventDefault();

                elemento.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });


    /* =====================================================
       5. BOTÃO VOLTAR AO TOPO
       ===================================================== */

    if (botaoTopo) {

        function verificarBotaoTopo() {

            if (window.scrollY > 500) {

                botaoTopo.classList.add("show");

            } else {

                botaoTopo.classList.remove("show");

            }

        }

        window.addEventListener(
            "scroll",
            verificarBotaoTopo
        );

        verificarBotaoTopo();


        botaoTopo.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       6. ANIMAÇÕES DE ENTRADA
       ===================================================== */

    const elementosReveal =
        document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target
                                .classList
                                .add("active");

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );


        elementosReveal.forEach(elemento => {

            observer.observe(elemento);

        });

    } else {

        elementosReveal.forEach(elemento => {

            elemento.classList.add("active");

        });

    }


    /* =====================================================
       7. ANIMAÇÃO DOS NÚMEROS
       ===================================================== */

    const numeros =
        document.querySelectorAll(
            "[data-count]"
        );


    function animarNumero(elemento) {

        const valorFinal =
            Number(
                elemento.dataset.count
            );

        if (
            Number.isNaN(valorFinal)
        ) {
            return;
        }

        const duracao = 1500;

        const inicio = performance.now();


        function atualizarNumero(tempoAtual) {

            const progresso =
                Math.min(
                    (tempoAtual - inicio) /
                    duracao,
                    1
                );

            /*
             * Ease-out:
             * começa rápido e termina suavemente.
             */

            const suavizado =
                1 -
                Math.pow(
                    1 - progresso,
                    3
                );

            const valorAtual =
                Math.floor(
                    valorFinal *
                    suavizado
                );

            elemento.textContent =
                valorAtual.toLocaleString(
                    "pt-BR"
                );


            if (progresso < 1) {

                requestAnimationFrame(
                    atualizarNumero
                );

            } else {

                elemento.textContent =
                    valorFinal.toLocaleString(
                        "pt-BR"
                    );

            }

        }

        requestAnimationFrame(
            atualizarNumero
        );

    }


    if (
        numeros.length > 0 &&
        "IntersectionObserver" in window
    ) {

        const numeroObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            animarNumero(
                                entry.target
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.7
                }
            );


        numeros.forEach(numero => {

            numeroObserver.observe(numero);

        });

    }


    /* =====================================================
       8. GRÁFICO FINANCEIRO
       ===================================================== */

    const canvas =
        document.getElementById(
            "graficoLucro"
        );


    function criarGrafico() {

        if (!canvas) {
            return;
        }

        /*
         * Verifica se o Chart.js foi carregado.
         */

        if (
            typeof Chart ===
            "undefined"
        ) {

            console.warn(
                "Chart.js não foi carregado."
            );

            return;

        }


        /*
         * Evita criar o gráfico duas vezes.
         */

        if (
            canvas.chartInstance
        ) {

            canvas.chartInstance.destroy();

        }


        canvas.chartInstance =
            new Chart(
                canvas,
                {
                    type: "doughnut",

                    data: {

                        labels: [
                            "Custo de Produção",
                            "Custos Invisíveis",
                            "Margem Líquida"
                        ],

                        datasets: [

                            {

                                data: [
                                    130,
                                    45,
                                    75
                                ],

                                backgroundColor: [
                                    "#1687ff",
                                    "#555555",
                                    "#ffffff"
                                ],

                                borderColor: "#080808",

                                borderWidth: 4,

                                hoverOffset: 12

                            }

                        ]

                    },

                    options: {

                        responsive: true,

                        maintainAspectRatio: false,

                        cutout: "68%",

                        plugins: {

                            legend: {

                                position: "bottom",

                                labels: {

                                    color: "#ffffff",

                                    font: {
                                        family:
                                            "Poppins",
                                        size: 12
                                    },

                                    padding: 20,

                                    usePointStyle: true,

                                    pointStyle:
                                        "circle"

                                }

                            },

                            tooltip: {

                                backgroundColor:
                                    "#111111",

                                titleColor:
                                    "#ffffff",

                                bodyColor:
                                    "#bbbbbb",

                                borderColor:
                                    "rgba(22, 135, 255, 0.4)",

                                borderWidth: 1,

                                padding: 12,

                                callbacks: {

                                    label:
                                        function (
                                            context
                                        ) {

                                            const valor =
                                                context
                                                    .raw;

                                            return (
                                                " R$ " +
                                                valor
                                                    .toFixed(2)
                                                    .replace(
                                                        ".",
                                                        ","
                                                    )
                                            );

                                        }

                                }

                            }

                        },

                        animation: {

                            duration: 1500,

                            easing:
                                "easeOutQuart"

                        }

                    }

                }
            );

    }


    /*
     * O script pode ser executado antes
     * do Chart.js dependendo do HTML.
     *
     * Por isso esperamos o carregamento.
     */

    if (
        typeof Chart !==
        "undefined"
    ) {

        criarGrafico();

    } else {

        window.addEventListener(
            "load",
            criarGrafico
        );

    }


    /* =====================================================
       9. EFEITO PARALLAX NO PRODUTO
       ===================================================== */

    const produto =
        document.querySelector(
            ".product-image"
        );


    if (
        produto &&
        window.innerWidth > 800
    ) {

        window.addEventListener(
            "mousemove",
            event => {

                const x =
                    (
                        event.clientX /
                        window.innerWidth
                    ) - 0.5;

                const y =
                    (
                        event.clientY /
                        window.innerHeight
                    ) - 0.5;


                produto.style.transform =
                    `
                    translate(
                        ${x * 8}px,
                        ${y * 8}px
                    )
                    `;
            }
        );


        window.addEventListener(
            "mouseleave",
            () => {

                produto.style.transform =
                    "translate(0, 0)";

            }
        );

    }


    /* =====================================================
       10. FEEDBACK VISUAL NOS CARDS
       ===================================================== */

    const cards =
        document.querySelectorAll(
            ".product-card, .advantage, .production-step, .financial-card"
        );


    cards.forEach(card => {

        card.addEventListener(
            "mouseenter",
            () => {

                card.style.zIndex = "2";

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.zIndex = "";

            }
        );

    });


    /* =====================================================
       11. ANO AUTOMÁTICO DO FOOTER
       ===================================================== */

    const ano =
        document.querySelector(
            "[data-current-year]"
        );


    if (ano) {

        ano.textContent =
            new Date()
                .getFullYear();

    }


    /* =====================================================
       12. INDICADOR DE PÁGINA
       ===================================================== */

    const secoes =
        document.querySelectorAll(
            "section[id]"
        );


    const linksNavegacao =
        document.querySelectorAll(
            ".nav-link"
        );


    if (
        secoes.length > 0 &&
        linksNavegacao.length > 0
    ) {

        function atualizarLinkAtivo() {

            let secaoAtual = "";

            secoes.forEach(secao => {

                const distancia =
                    secao.offsetTop -
                    150;

                if (
                    window.scrollY >=
                    distancia
                ) {

                    secaoAtual =
                        secao.id;

                }

            });


            linksNavegacao.forEach(link => {

                link.classList.remove(
                    "active"
                );


                const href =
                    link.getAttribute(
                        "href"
                    );


                if (
                    href ===
                    "#" + secaoAtual
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });

        }


        window.addEventListener(
            "scroll",
            atualizarLinkAtivo
        );

        atualizarLinkAtivo();

    }


    /* =====================================================
       13. FORMULÁRIO — PROTEÇÃO CONTRA ENVIO VAZIO
       ===================================================== */

    const formulario =
        document.querySelector(
            "form"
        );


    if (formulario) {

        formulario.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const campos =
                    formulario.querySelectorAll(
                        "input, textarea"
                    );

                let valido = true;


                campos.forEach(campo => {

                    if (
                        campo.hasAttribute(
                            "required"
                        ) &&
                        !campo.value.trim()
                    ) {

                        valido = false;

                        campo.classList.add(
                            "erro"
                        );

                    } else {

                        campo.classList.remove(
                            "erro"
                        );

                    }

                });


                if (!valido) {

                    alert(
                        "Preencha todos os campos obrigatórios."
                    );

                    return;

                }


                alert(
                    "Mensagem enviada com sucesso! Este é um formulário fictício para o projeto escolar."
                );


                formulario.reset();

            }
        );

    }


    /* =====================================================
       14. CONSOLE
       ===================================================== */

    console.log(
        "%cVoltMax carregado com sucesso!",
        "color: #1687ff; font-size: 16px; font-weight: bold;"
    );

    console.log(
        "Projeto acadêmico — Power Bank 20.000mAh"
    );

});