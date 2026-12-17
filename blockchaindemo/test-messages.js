const assert = require('assert');
const messages = require('./messages.js');
const MESSAGE_TYPE = require('./messages-type.js');

assert.deepStrictEqual(messages.queryLatest(), { type: MESSAGE_TYPE.QUERY_LATEST });
assert.deepStrictEqual(messages.queryAll(), { type: MESSAGE_TYPE.QUERY_ALL });
assert.strictEqual(messages.blockResponse('test').type, MESSAGE_TYPE.BLOCK_RESPONSE);
assert.strictEqual(messages.blockResponse('test').payload, 'test');
console.log('test-messages.js 通过');
