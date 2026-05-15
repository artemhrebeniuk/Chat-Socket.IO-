var express = require("express"); 
var app = express();
var http = require('http').Server(app);
var io = require('socket.io')(http);

app.use(express.static('public'));

// Маршрут для головної сторінки
app.get('/', function(req, res) {
  res.sendFile(__dirname + '/public/index.html');
});

// Обробка підключень через Socket.IO
io.on('connection', function(socket){
  console.log('Користувач підключився до чату');
  
  // Коли сервер отримує повідомлення від клієнта
  socket.on('send message', function(msg) {
    socket.broadcast.emit('receive message', msg);
  });

  socket.on('disconnect', function(){
    console.log('Користувач відключився');
  });
});

http.listen(3000, function() {
  console.log('Сервер запущено! Відкрийте http://localhost:3000');
});