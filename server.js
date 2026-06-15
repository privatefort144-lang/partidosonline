const express = require('express');
const { ExpressPeerServer } = require('peer');
const app = express();
const path = require('path');

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => console.log(`Servidor activo en puerto ${PORT}`));

const peerServer = ExpressPeerServer(server, { debug: true });
app.use('/peerjs', peerServer);
app.use(express.static('public'));