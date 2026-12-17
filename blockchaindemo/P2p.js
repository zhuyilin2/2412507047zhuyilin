const WebSocket = require('ws');

class P2p {
  constructor(blockchain) {
    this.blockchain = blockchain;
    this.sockets = [];
    this.server = null;
  }

  listen(port) {
    this.server = new WebSocket.Server({ port });
    this.server.on('connection', (ws) => {
      this.connectSocket(ws);
    });
    console.log(`P2P 节点已启动，端口：${port}`);
  }

  connectSocket(ws) {
    this.sockets.push(ws);
    this.messageHandler(ws);
    ws.on('close', () => {
      this.sockets = this.sockets.filter((s) => s !== ws);
    });
    ws.send(JSON.stringify({ type: 'QUERY_ALL' }));
  }

  connectToPeer(address) {
    const ws = new WebSocket(address);
    ws.on('open', () => {
      console.log(`已连接节点：${address}`);
      this.connectSocket(ws);
    });
    ws.on('error', (err) => {
      console.log(`节点连接失败：${err.message}`);
    });
  }

  messageHandler(ws) {
    ws.on('message', (data) => {
      try {
        const msg = JSON.parse(data.toString());
        switch (msg.type) {
          case 'NEW_BLOCK': {
            const ok = this.blockchain.addReceivedBlock(msg.block || msg.payload);
            console.log(ok ? '✅ 新区块同步成功' : '❌ 新区块校验失败');
            break;
          }
          case 'REQUEST_CHAIN':
          case 'QUERY_ALL':
            ws.send(JSON.stringify({ type: 'CHAIN_RESPONSE', chain: this.blockchain.get() }));
            break;
          case 'QUERY_LATEST':
            ws.send(JSON.stringify({ type: 'BLOCK_RESPONSE', payload: this.blockchain.getLastBlock() }));
            break;
          case 'CHAIN_RESPONSE': {
            const ok = this.blockchain.replaceChain(msg.chain);
            if (ok) console.log('✅ 已同步更长区块链');
            break;
          }
          case 'BLOCK_RESPONSE': {
            const payload = msg.payload;
            if (Array.isArray(payload)) {
              const ok = this.blockchain.replaceChain(payload);
              if (ok) console.log('✅ 已同步完整区块链');
            } else {
              const ok = this.blockchain.addReceivedBlock(payload);
              if (ok) console.log('✅ 已同步最新区块');
            }
            break;
          }
          default:
            break;
        }
      } catch (err) {
        console.log(`消息解析失败：${err.message}`);
      }
    });
  }

  broadcastLatest() {
    const latestBlock = this.blockchain.getLastBlock();
    this.broadcast({ type: 'NEW_BLOCK', block: latestBlock });
  }

  broadcastNewBlock(block) {
    this.broadcast({ type: 'NEW_BLOCK', block });
  }

  broadcast(message) {
    const text = JSON.stringify(message);
    this.sockets.forEach((ws) => {
      if (ws.readyState === WebSocket.OPEN) ws.send(text);
    });
  }

  getPeersCount() {
    return this.sockets.filter((ws) => ws.readyState === WebSocket.OPEN).length;
  }
}

module.exports = P2p;
