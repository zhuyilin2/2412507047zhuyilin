const assert = require('assert');
const Blockchain = require('./Blockchain.js');

const chain = new Blockchain();
assert.strictEqual(chain.get().length, 1, '创世块应存在');
const block = chain.mineBlock('测试区块');
assert.strictEqual(chain.get().length, 2, '挖矿后应新增区块');
assert.strictEqual(block.previousHash, chain.get()[0].hash);
assert.strictEqual(chain.isChainValid(), true, '链条应有效');

chain.get()[1].data = '被篡改的数据';
assert.strictEqual(chain.isChainValid(), false, '篡改后链条应无效');
console.log('test-blockchain.js 通过');
