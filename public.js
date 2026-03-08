// Conecta com o servidor local
const socket = io();

const campo = document.getElementById('campo-de-futebol');
const placar = document.getElementById('placar');
const tempoDisplay = document.getElementById('tempo');

// Quando o servidor mandar a lista de times fechada
socket.on('iniciarPartida', (dados) => {
    campo.innerHTML = ''; // Limpa o campo
    
    // Adiciona os jogadores do Time A (Esquerda)
    dados.timeA.forEach(jogador => criarJogador(jogador, 'time-a'));
    
    // Adiciona os jogadores do Time B (Direita)
    dados.timeB.forEach(jogador => criarJogador(jogador, 'time-b'));

    iniciarCronometro(60); // 1 minuto
});

function criarJogador(dadosJogador, classeTime) {
    const div = document.createElement('div');
    div.classList.add('jogador', classeTime);
    
    // Coloca a foto de perfil do YouTube
    div.style.backgroundImage = `url('${dadosJogador.foto}')`;
    div.style.backgroundSize = 'cover';
    
    // Posição inicial aleatória no campo
    div.style.left = Math.random() * 800 + 'px'; 
    div.style.top = Math.random() * 500 + 'px';
    
    campo.appendChild(div);
}

function iniciarCronometro(segundos) {
    let tempoRestante = segundos;
    const intervalo = setInterval(() => {
        tempoRestante--;
        tempoDisplay.innerText = `00:${tempoRestante < 10 ? '0' : ''}${tempoRestante}`;
        
        if (tempoRestante <= 0) {
            clearInterval(intervalo);
            alert("Fim de Jogo! O time vencedor ganha VIP!");
            // Aqui você chamaria a função para dar VIP aos vencedores
        }
    }, 1000);
}