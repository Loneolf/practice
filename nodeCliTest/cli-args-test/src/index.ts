
// const minimist = require('minimist');
import minimist from 'minimist';
console.log(process.argv);

// const argv = minimist(process.argv.slice(2));

const args = minimist(process.argv.slice(2), {
  string: ['host'],    // 指定字段永远是字符串（防止数字自动转）
  boolean: ['verbose'],// 指定字段是布尔flag
  alias: { v: 'verbose', p: 'port' }, // 别名映射
  default: { port: 3000 }, // 默认值
  '--': true, // 单独捕获--后面参数
  stopEarly: false // 遇到第一个非选项就停止解析
});
console.log(args);