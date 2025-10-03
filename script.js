const perguntas= [
    {
        pergunta: "O que é o mercado de trabalho?",
        opcoes: ["Um local físico para empregos", "O conjunto de oportunidades de emprego e relações de trabalho", "Apenas empregos temporários", "Um curso profissionalizante"],
        resposta: "O conjunto de oportunidades de emprego e relações de trabalho"
    },
    {
        pergunta: "Qual habilidade é importante para todos os empregos?",
        opcoes: ["Trabalho em equipe", "Pintura", "Correr rápido", "cozinhar"],
        resposta: "Trabalho em equipe"
    },
    {
        pergunta: "O que significa contrato de trabalho?",
        opcoes: ["Um acordo entre empregador e empregado", "Um tipo de curso", "Uma promoção", "Um estágio de férias"],
        resposta: "Um acordo entre empregador e empregado"
    },
    {
        pergunta: "O que é salário",
        opcoes: ["UM prêmio por concurso", "Remuneração pelo trabalho realizado", "Um empréstimo no banco", "Um bônus opcional"],
        resposta: "Remuneração pelo trabalho realizado"
    },
    {
        pergunta: "O que é estágio?",
        opcoes: ["Trabalho voluntário sem aprendizado", "Experiência prática para estudantes", "Curso Online", "Viagem de estudos"],
        resposta: "Experiência prática para estudantes"
    },
    {
        pergunta: "Qual destas atitudes ajuda a conseguir emprego?",
        opcoes: ["Pontualidade", "Chegar atrasado", "Reclamar", "Ignorar tarefas"],
        resposta: "Pontualidade"
    },
    {
        pergunta: "O que é currículo",
        opcoes: ["Documento com informações pessoais e profissionais", "Carta de despedida", "Contrato de aluguel", "Relátorio escolar"],
        resposta: "Documento com informações pessoais e profissionais"
    },
    {
        pergunta: "O que significa experiência profissional?",
        opcoes: ["Ter estudado na escola", "Ter trabalhado antes e adquirido habilidades", "Ter amigos no trabalho", "Assistir vídeos sobre trabalho"],
        resposta: "Ter trabalhado antes e adquirido habilidades"
    },
    {
        pergunta: "Qual destes é um exemplo de trabalho informal?",
        opcoes: ["Emprego registrado com carteira assinada", "vender produtos de forma autonôma sem registro", "Estágio remunerado", "Trabalho voluntário escolar"],
        resposta: "vender produtos de forma autonôma sem registro"
    },
    {
        pergunta: "O que é ética no trabalho",
        opcoes: ["Cumprir regras e agir corretamente", "Ajudar apenas amigos", "Ignorar colegas", "Trabalhar menos horas"],
        resposta: "Cumprir regras e agir corretamente"
    },
    {
        pergunta: "Porque a comunicação é importante no trabalho?",
        opcoes: ["Para trocar mensagens pessoais", "Para se entender com colegas e clientes", "Para jogar online", "Não é importante"],
        resposta: "Para se entender com colegas e clientes"
    },
    {
        pergunta: "O que significa horário de trabalho?",
        opcoes: ["Horário de aulas", "Período em que o empregado deve trabalhar", "Horário de lazer", "Horário de compras"],
        resposta: "Período em que o empregado deve trabalhar"
    },
    {
        pergunta: "Qual destes é um benefício oferecido por algumas empresas?",
        opcoes: ["Plano de saúde", "Viagem escolar", "Tarefa escolar", "Experiência acadêmica"],
        resposta: "Plano de saúde"
    },
    {
        pergunta: "Porque é importante se atualizar profissionalmente?",
        opcoes: ["Para aprender novas habilidades e se manter competitivo", "Para descansar", "Para viajar", "Para assistir TV"],
        resposta: "Para aprender novas habilidades e se manter competitivo"
    }
];

let indiceAtual = 0; 
let acertos = 0; 
let erros = 0; 
let nomeUsuario = ""; 
let respostasDadas = []; 
 
// Referências aos elementos de áudio 
const somAcertou = document.getElementById('som-acertou'); 
const somErrou = document.getElementById('som-errou'); 
const somSucesso = document.getElementById('som-sucesso'); 
 
function tocarSom(elementoAudio, duracao = 2) { 
    elementoAudio.currentTime = 0; 
    elementoAudio.play(); 
    setTimeout(() => elementoAudio.pause(), duracao * 1000); 
} 
 
function atualizarBarraProgresso() { 
    const porcentagem = (indiceAtual / perguntas.length) * 100; 
    document.getElementById("barra-progresso").style.width = `${porcentagem}%`; 
} 
 
function iniciarQuiz() { 
    const nomeInput = document.getElementById("entrada-nome"); 
    const errorMessage = document.getElementById("mensagem-erro"); 
     
    nomeUsuario = nomeInput.value; 
 
    if (!nomeUsuario.trim()) { 
        errorMessage.textContent = "Por favor, digite um nome para começar!"; 
        errorMessage.classList.remove("oculto"); 
        nomeInput.classList.add("entrada-erro"); 
        return; 
    } 
     
    // Reseta as variáveis para um novo jogo 
    acertos = 0; 
    erros = 0; 
    indiceAtual = 0; 
    respostasDadas = new Array(perguntas.length).fill(false); 
 
    document.getElementById("container-inicio").classList.add("oculto"); 
    document.getElementById("resultado").classList.add("oculto"); 
    document.getElementById("quiz").classList.remove("oculto"); 
    document.getElementById("quiz-principal").classList.remove("oculto"); 
     
    carregarPergunta(); 
} 
 
function carregarPergunta() { 
    // Atualiza barra de progresso 
    atualizarBarraProgresso(); 
     
    // Esconde/mostra os botões de navegação 
    document.getElementById('botao-voltar').style.display = indiceAtual === 0 ? 'none' : 
'inline-block'; 
     
    const proximoBtn = document.getElementById('botao-proximo'); 
    proximoBtn.textContent = 'Verificar'; 
    proximoBtn.onclick = verificarResposta; 
 
    // Limpa a mensagem de feedback anterior 
    const feedbackMessage = document.getElementById('mensagem-feedback'); 
    feedbackMessage.innerHTML = ""; 
    feedbackMessage.className = ''; 
 
    const perguntaAtual = perguntas[indiceAtual]; 
    document.getElementById("pergunta").textContent = perguntaAtual.pergunta; 
 
    const opcoesContainer = document.getElementById("opcoes"); 
    opcoesContainer.innerHTML = ""; 
    opcoesContainer.classList.remove("opcoes-desabilitadas"); 
 
    perguntaAtual.opcoes.forEach(opcaoTexto => { 
        const botao = document.createElement("button"); 
        botao.textContent = opcaoTexto; 
        botao.classList.add("opcao"); 
        botao.onclick = () => { 
            const todosBotoes = document.querySelectorAll(".opcao"); 
            todosBotoes.forEach(b => b.classList.remove("selecionada")); 
            botao.classList.add("selecionada"); 
        }; 
        opcoesContainer.appendChild(botao); 
    }); 
} 
 
function verificarResposta() { 
    const respostaSelecionadaEl = document.querySelector(".opcao.selecionada"); 
    if (!respostaSelecionadaEl) { 
        alert("Por favor, selecione uma resposta."); 
        return; 
    } 
 
    document.getElementById("opcoes").classList.add("opcoes-desabilitadas"); 
 
    const respostaDoUsuario = respostaSelecionadaEl.textContent; 
    const perguntaAtual = perguntas[indiceAtual]; 
    const feedbackMessage = document.getElementById('mensagem-feedback'); 
 
    // Pontua apenas na primeira vez que a pergunta é respondida 
    if (!respostasDadas[indiceAtual]) { 
        if (respostaDoUsuario === perguntaAtual.resposta) { 
            acertos++; 
            feedbackMessage.textContent = "Resposta Correta!"; 
            feedbackMessage.className = 'feedback-correto'; 
            respostaSelecionadaEl.style.backgroundColor = "#2ecc71"; 
            tocarSom(somAcertou); // Som de acerto 
        } else { 
            erros++; 
            feedbackMessage.innerHTML = `Incorreto. A resposta certa é: 
<strong>${perguntaAtual.resposta}</strong>`; 
            feedbackMessage.className = 'feedback-incorreto'; 
            respostaSelecionadaEl.style.backgroundColor = "#e74c3c"; 
            tocarSom(somErrou); // Som de erro 
             
            // Destaca a resposta correta 
            const opcoes = document.querySelectorAll(".opcao"); 
            opcoes.forEach(opcao => { 
                if (opcao.textContent === perguntaAtual.resposta) { 
                    opcao.style.backgroundColor = "#2ecc71"; 
                } 
            }); 
        } 
        respostasDadas[indiceAtual] = true; // Marca a pergunta como respondida 
    } else { 
        feedbackMessage.textContent = "Você já respondeu esta pergunta."; 
        feedbackMessage.className = ''; 
    } 
 
    const proximoBtn = document.getElementById('botao-proximo'); 
    proximoBtn.textContent = (indiceAtual === perguntas.length - 1) ? 'Finalizar' : 
'Próxima'; 
    proximoBtn.onclick = proximaPergunta; 
} 
 
function perguntaAnterior() { 
    if (indiceAtual > 0) { 
        indiceAtual--; 
        carregarPergunta(); 
    } 
} 
 
function proximaPergunta() { 
    indiceAtual++; 
    if (indiceAtual < perguntas.length) { 
        carregarPergunta(); 
    } else { 
        mostrarResultado(); 
    } 
} 
 
function mostrarResultado() { 
    document.getElementById("quiz").classList.add("oculto"); 
    document.getElementById("resultado").classList.remove("oculto"); 
     
    // Atualiza a barra de progresso para 100% 
    document.getElementById("barra-progresso").style.width = "100%"; 
 
    document.getElementById("mensagem").innerHTML = ` 
        <h2>Resultado Final, <strong>${nomeUsuario}</strong>!</h2> 
        <p>Você completou o quiz de tecnologia!</p> 
    `; 
     
    // Atualiza os contadores 
    document.getElementById("contador-acertos").textContent = acertos; 
    document.getElementById("contador-erros").textContent = erros; 
     
    // Toca o som de sucesso 
    tocarSom(somSucesso,60); 
} 
 
function reiniciarQuiz() { 
    // Pára todos os sons que possam estar tocando 
    somAcertou.pause(); 
    somErrou.pause(); 
    somSucesso.pause(); 
     
    // Esconde o resultado e mostra a tela inicial 
document.getElementById("quiz-principal").classList.add("oculto"); 
document.getElementById("container-inicio").classList.remove("oculto"); 
// Reseta o formulário 
document.getElementById("entrada-nome").value = ""; 
document.getElementById("mensagem-erro").classList.add("oculto"); 
document.getElementById("entrada-nome").classList.remove("entrada-erro"); 
// Reseta a barra de progresso 
document.getElementById("barra-progresso").style.width = "0%"; 
}