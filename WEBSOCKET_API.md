# API WebSocket (Socket.io) - psi-painel

## Endpoints e Eventos

### WebRTC Sinalização
- `join-room` (roomId): entra em uma sala
- `signal` ({ roomId, data }): envia sinalização (oferta, resposta, ICE)
- `user-joined`: notifica quando outro usuário entra
- `user-left`: notifica quando outro usuário sai

### Lousa (Whiteboard)
- `whiteboard-draw` ({ roomId, draw }): envia dados de desenho
- `whiteboard-clear` (roomId): limpa a lousa

### Sala de Espera
- `lobby-request` ({ roomId, user }): solicita entrada na sala
- `lobby-approve` ({ roomId, socketId }): aprova entrada
- `lobby-approved`: notifica aprovação

## Exemplo de uso (Socket.io client)
```js
const socket = io('http://localhost:8484');

// Entrar na sala
socket.emit('join-room', 'sala123');

// Sinalização WebRTC
data = { type: 'offer', sdp: '...' };
socket.emit('signal', { roomId: 'sala123', data });

// Desenhar na lousa
socket.emit('whiteboard-draw', { roomId: 'sala123', draw: { x, y, color } });

// Limpar lousa
socket.emit('whiteboard-clear', 'sala123');
```

## Inicialização

```sh
node src/socketServer.js
```

A API REST continua disponível normalmente.
