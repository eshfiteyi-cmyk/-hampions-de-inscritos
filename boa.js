const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve a pasta public (onde está o index.html)
app.use(express.static('public'));

let inscritosFila = [];

// Função simulando a leitura do chat do YouTube
function lerChatYouTube(mensagem, usuario, fotoPerfil) {
    if (mensagem.toLowerCase() === 'eu') {
        // Verifica se já está na fila
        const jaEstaNaFila = inscritosFila.find(p => p.nome === usuario);
        
        // Verifica se já é VIP lendo o arquivo vip_list.json
        const vips = JSON.parse(fs.readFileSync('vip_list.json'));
        const jaEVip = vips.includes(usuario);

        if (!jaEstaNaFila && !jaEVip) {
            inscritosFila.push({ nome: usuario, foto: fotoPerfil });
            console.log(`${usuario} entrou na fila!`);
        }
    }
}

// Inicia a partida e divide os times
function comecarPartida() {
    // Embaralha a lista
    inscritosFila.sort(() => Math.random() - 0.5);

    const metade = Math.floor(inscritosFila.length / 2);
    const timeA = inscritosFila.slice(0, metade);
    const timeB = inscritosFila.slice(metade);

    // Manda para o game.js (Frontend)
    io.emit('iniciarPartida', { timeA, timeB });
    inscritosFila = []; // Limpa a fila para a próxima
}

server.listen(3000, () => {
    console.log('Servidor rodando na porta 3000. Abra http://localhost:3000');
});