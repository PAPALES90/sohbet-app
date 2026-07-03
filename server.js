const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http, {
    cors: { origin: "*" } // Arkadaşların bağlanabilsin diye
});

// index.html dosyasını ana sayfa olarak gönder
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
  socket.on('mesaj', (veri) => {
    io.emit('mesaj', veri);
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log('Sunucu hazır.'));
