function verificarResposta(botaoClicado, eCorreto, mensagemFeedback) {
    const containerOpcoes = botaoClicado.parentElement;
    const botoes = containerOpcoes.querySelectorAll('.opcao-btn');
    const feedbackDiv = containerOpcoes.nextElementSibling;

    // Desabilita os botões para evitar cliques repetidos
    botoes.forEach(botao => {
        botao.disabled = true;
        botao.style.cursor = 'not-allowed';
    });

    // Aplica a cor baseada na resposta
    if (eCorreto) {
        botaoClicado.classList.add('correto');
        feedbackDiv.style.color = '#2d6a4f';
        feedbackDiv.innerHTML = `<strong>🎉 Acertou!</strong> ${mensagemFeedback}`;
    } else {
        botaoClicado.classList.add('errado');
        feedbackDiv.style.color = '#e63946';
        feedbackDiv.innerHTML = `<strong>❌ Que pena...</strong> ${mensagemFeedback}`;
        
        // Destaca sutilmente a resposta correta
        botoes.forEach(botao => {
            if (botao.getAttribute('onclick').includes('true')) {
                botao.style.border = '2px dashed #2d6a4f';
            }
        });
    }

    // Exibe o texto de feedback
    feedbackDiv.classList.add('mostrar');
}
