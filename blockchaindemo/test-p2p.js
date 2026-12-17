const assert = require('assert');
const Blockchain = require('./Blockchain.js');
const P2p = require('./P2p.js');

const blockchain = new Blockchain();
const p2p = new P2p(blockchain);
assert.strictEqual(p2p.getPeersCount(), 0);

let received = null;
p2p.sockets.push({
  readyState: 1,
  send(text) { received = JSON.parse(text); }
});
p2p.broadcastLatest();
assert.strictEqual(received.type, 'NEW_BLOCK');
assert.strictEqual(received.block.hash, blockchain.getLastBlock().hash);
console.log('test-p2p.js 通过');
