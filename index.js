// comando para enviar ao bot.
const prompt = require('prompt-sync')();
let comando = prompt("Digite o comando desejado: horario, telefone ou servicos: ");
// TODO: estruturas condicionais para imprimir a resposta correta
switch (comando) {
    case "horario":
        console.log("Atendemos das 8h as 18h");    
        break;
    case "telefone":
        console.log("Nosso telefone e 4002-8922");
        break;
    case "servicos":
        console.log("Oferecemos suporte, vendas e consultoria");
        break;
    case "sair":
        console.log("Encerrar a conversa");
        break;
    default:
        console.log("unknown command");
}