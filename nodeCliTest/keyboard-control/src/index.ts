import readline from 'node:readline';

// emitKeypressEvents 可以让输入流处理键盘事件
readline.emitKeypressEvents(process.stdin);
 
// stdin.setRawMode(true) 是禁用掉内置的一些键盘事件处理，比如 ctrl + c 退出进程
process.stdin.setRawMode(true);
let pressList: string = '';
process.stdin.on('keypress', (str, key) => {
 
    if (str && str !== '\r') {
        process.stdout.write(str)
        pressList += str;
    }
    // console.log('aaaaa', `str:${str}`, key, pressList.endsWith('clear'));

    if (key.sequence === '\r') {
        console.log(`pressList: ---${JSON.stringify(pressList)}---23`);
        if (pressList.endsWith('clear')) {
            console.clear()
            process.exit(0);
        }
        pressList = '';
    }

    if (key.sequence === '\x03') {
        process.exit(0);
    }
});