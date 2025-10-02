const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const numeroSecreto = Math.floor(Math.random() * 10) + 1;
let tentativas = 3;

console.log('🎯 Tente adivinhar o número secreto entre 1 e 10. Você tem 3 tentativas.');

function perguntar() {
  if (tentativas > 0) {
    rl.question(`Tentativa ${4 - tentativas}: Qual é o seu palpite? `, (resposta) => {
      const palpite = parseInt(resposta);

      if (palpite === numeroSecreto) {
        console.log('🎉 Parabéns! Você acertou o número secreto!');
        rl.close();
      } else {
        tentativas--;

        if (tentativas === 0) {
          console.log(`😢 Fim do jogo! O número secreto era ${numeroSecreto}.`);
          rl.close();
        } else {
          const dica = palpite < numeroSecreto ? '🔼 Tente um número MAIOR.' : '🔽 Tente um número MENOR.';
          console.log(`Errado! ${dica} Você ainda tem ${tentativas} tentativa(s).`);
          perguntar();
        }
      }
    });
  }
}

perguntar();