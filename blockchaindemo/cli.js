const readline = require('readline');
const Blockchain = require('./Blockchain.js');
const P2p = require('./P2p.js');

const blockchain = new Blockchain();
const p2p = new P2p(blockchain);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: 'blockchain>>> '
});

console.log('欢迎使用区块链命令行演示');
console.log('命令：open 端口 | connect ws地址 | mine 内容 | chain | peers | exit');
rl.prompt();

rl.on('line', (line) => {
  const parts = line.trim().split(/\s+/);
  const cmd = parts[0];
  switch (cmd) {
    case 'open':
      p2p.listen(parseInt(parts[1], 10));
      break;
    case 'connect':
      p2p.connectToPeer(parts[1]);
      break;
    case 'mine': {
      const block = blockchain.mineBlock(parts.slice(1).join(' '));
      p2p.broadcastLatest();
      console.log('挖矿成功：', block);
      break;
    }
    case 'chain':
      console.log(JSON.stringify(blockchain.get(), null, 2));
      break;
    case 'peers':
      console.log('当前连接节点数量：', p2p.getPeersCount());
      break;
    case 'exit':
      rl.close();
      process.exit(0);
      break;
    default:
      console.log('未知命令，请输入 help 查看命令。');
  }
  rl.prompt();
});
