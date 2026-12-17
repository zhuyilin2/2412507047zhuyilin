const express = require('express');
const cors = require('cors');
const Blockchain = require('./Blockchain.js');
const P2p = require('./P2p.js');

const blockchain = new Blockchain();
const p2p = new P2p(blockchain);
const app = express();

app.use(cors());
app.use(express.json());

app.get('/chain', (req, res) => {
  res.json(blockchain.get());
});

app.get('/peers', (req, res) => {
  res.json({ count: p2p.getPeersCount() });
});

app.post('/mine', (req, res) => {
  const data = req.body && req.body.data ? req.body.data : '演示区块';
  const block = blockchain.mineBlock(data);
  p2p.broadcastLatest();
  res.json(block);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API 服务已启动：http://127.0.0.1:${PORT}`);
});

module.exports = { app, blockchain, p2p };
