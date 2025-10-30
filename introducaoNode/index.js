// function somar(n1,n2) {

//     return n1 + n2;

// }

// console.log(somar(2,3))

const os = require('os')
import fs from 'fs';
import chalk from 'chalk'

console.log('Sistema operacional', os.platform())
console.log('Usuario', os.userInfo())
console.log('Arquitetura', os.arch())

console.log(chalk.blue("Texto Azul"))

fs.writeFileSync('mensagem.txt', 'olá mundo!')