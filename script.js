document.addEventListener('DOMContentLoaded', () => {

    // 1. Mudar fundo do Header ao rolar a página (Scroll Effect)
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');  
        }
    });
    
    // 2. Menu Mobile Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Troca o ícone de hambúrguer para 'X'
        const icon = mobileToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    });
        
    // Fechar menu mobile ao clicar em um link
    const navLinks = document.querySelectorAll('#nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
               icon.classList.add('fa-bars');
               icon.classList.remove('fa-xmark'); 
            }
        });
    });

    // 3. Filtro Dinâmico do Cardápio
    const filtroBotoes = document.querySelectorAll('.filtro-btn');
    const pratos = document.querySelectorAll('.card-prato');

    filtroBotoes.forEach(botao => {
        botao.addEventListener('click', () => {
            // Remove classe 'active' de todos os botões e adiciona no clicado
            filtroBotoes.forEach(b => b.classList.remove('active'));
            botao.classList.add('active');

            const categoria = botao.getAttribute('data-categoria');

            pratos.forEach(prato => {
                if (categoria === 'todos' || prato.getAttribute('data-categoria') === categoria) {
                    prato.style.display = 'block';
                } else {
                    prato.style.display = 'none';
                }
            });
    });
    });

    // 4. Manipulação de Reserva
     const formReserva = document.getElementById('form-reserva');
     const mensagemSucesso = document.getElementById('mensagem-sucesso');

     formReserva.addEventListener('submit', (e) => {
        e.preventDefault(); //Evita recarregar a página

        // Capturando dados do formulário
        const nome = document.getElementById('nome').value;
        const data = document.getElementById('data').value;
        const hora = document.getElementById('hora').value;

        // Exibe mensagem de confirmação
        mensagemSucesso.style.display = 'block';
        formReserva.requestFullscreen();

        //Esconde a mensagem após 6 segundos
        setTimeout(() => {
            MensagemSucesso.style.display = 'none';
        }, 6000);
        });
     });
