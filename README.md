# Quiz de TI

Quiz de múltipla escolha sobre tecnologia da informação, feito com React. As perguntas ficam em um arquivo JSON, então dá para adicionar ou editar conteúdo sem mexer no código.

<table>
  <tr>
    <td width="50%"><img src="docs/tela-inicial.png" alt="Tela inicial com categoria e tempo por pergunta"></td>
    <td width="50%"><img src="docs/tela-confirmar.png" alt="Alternativa marcada, aguardando o botão Confirmar resposta"></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/tela-tempo-esgotado.png" alt="Aviso de tempo esgotado, que conta como erro"></td>
    <td width="50%"><img src="docs/tela-resultado.png" alt="Tela de resultado com a pontuação e a revisão dos erros"></td>
  </tr>
</table>

## Funcionalidades

- 34 perguntas em 8 categorias: JavaScript, React, HTML e CSS, Banco de dados, Git, Redes e web, Lógica e algoritmos, Segurança
- Rodadas de 10 perguntas sorteadas, com as alternativas embaralhadas
- Perguntas com trechos de código
- **Confirmação da resposta:** clicar em uma alternativa só a marca. A resposta vale depois de clicar em "Confirmar resposta", e dá para trocar de alternativa antes disso
- **Tempo por pergunta à sua escolha:** 25 ou 60 segundos, ou sem cronômetro
- **Tempo esgotado:** quando o tempo acaba, o quiz avisa que a pergunta **conta como erro**, mesmo que uma alternativa estivesse marcada, e mostra qual era a resposta certa
- Explicação depois de cada resposta
- Contagem de acertos seguidos
- Melhor resultado de cada categoria, salvo no navegador
- Tela de resultado com a revisão das perguntas que você errou (inclusive as que acabaram por tempo)
- Atalhos de teclado: as teclas 1 a 4 (ou A a D) marcam a alternativa e Enter confirma
- Animações com Motion, que respeitam a opção "reduzir movimento" do sistema
- Layout responsivo, com foco visível no teclado e suporte a leitores de tela

## Como jogar

1. Escolha uma categoria (ou "Todas").
2. Escolha o tempo por pergunta (25 ou 60 segundos) ou desligue o cronômetro.
3. Clique em uma alternativa para marcá-la. Se mudar de ideia, clique em outra.
4. Clique em **Confirmar resposta** (ou aperte Enter). Depois de confirmar, não dá para trocar.
5. Leia a explicação e vá para a próxima pergunta.

Se o tempo acabar antes de você confirmar, a pergunta é marcada como erro e conta na sua pontuação final.

## Tecnologias

React 19, Vite, Motion e CSS puro. Fontes: Space Grotesk e JetBrains Mono.

## Estrutura

```
index.html              página principal do Vite
src/
  main.jsx              ponto de entrada
  App.jsx               controla qual tela aparece
  data/questions.json   perguntas, categorias e configurações
  hooks/
    useQuiz.js          estado do quiz (marcar, confirmar, tempo esgotado, próxima)
    useCountdown.js     cronômetro de cada pergunta
    useBestScores.js    melhor resultado por categoria (localStorage)
  utils/shuffle.js      sorteio das perguntas e das alternativas
  components/           telas e peças da interface
  styles/               CSS de cada tela
public/favicon.svg
docs/                   imagens deste README
```

## Como executar

Você precisa do [Node.js](https://nodejs.org) 20.19 ou mais recente.

1. Clone o repositório:

   ```bash
   git clone https://github.com/luizz-dev/quiz.git
   cd quiz
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra o endereço que aparece no terminal (normalmente `http://localhost:5173`).

A página recarrega sozinha quando você salva um arquivo.

## Como testar

O projeto ainda não tem testes automatizados, então a conferência é manual. Com o `npm run dev` rodando, siga este roteiro.

**Tela inicial**
- [ ] Clicar em uma categoria a destaca e mostra quantas perguntas ela tem
- [ ] "Tempo por pergunta" mostra 25 e 60 segundos, com 25 marcado
- [ ] Desligar "Contar o tempo" desativa as opções de tempo
- [ ] "Começar quiz" abre a primeira pergunta

**Marcar e confirmar a resposta**
- [ ] "Confirmar resposta" começa desativado
- [ ] Clicar em uma alternativa só a destaca: nada é revelado ainda
- [ ] Clicar em outra alternativa troca a marcação
- [ ] As teclas 1 a 4 (e A a D) também só marcam
- [ ] Clicar em "Confirmar resposta" (ou Enter) revela se acertou
- [ ] Depois de confirmar, não dá mais para trocar a resposta
- [ ] Certo fica verde e mostra a explicação; errado fica vermelho (a alternativa balança) e marca a certa em verde

**Cronômetro e tempo esgotado**
- [ ] Com 25 segundos escolhidos, a pergunta começa em 25s; com 60, em 60s
- [ ] Faltando 5 segundos, o cronômetro fica vermelho
- [ ] Deixar o tempo acabar mostra o aviso amarelo "Tempo esgotado.", dizendo que a pergunta conta como erro e qual era a resposta certa
- [ ] Se havia uma alternativa marcada sem confirmar, ela é descartada e a pergunta conta como erro
- [ ] Depois do tempo esgotado, o botão "Confirmar resposta" some e aparece "Próxima pergunta"

**Resultado**
- [ ] A pontuação bate com o número de acertos (acertos + erros = 10)
- [ ] Se alguma pergunta acabou por tempo, a tela avisa quantas contaram como erro
- [ ] "Para revisar" lista só as perguntas erradas; nas de tempo esgotado aparece "Tempo esgotado (contou como erro)"
- [ ] Com 80% ou mais de acertos, o confete aparece
- [ ] "Jogar de novo" sorteia novas perguntas na mesma categoria
- [ ] Recarregar a página e jogar a mesma categoria mostra o melhor resultado anterior

**Aparência e acessibilidade**
- [ ] No celular (F12 e modo dispositivo, ou largura de 390 px) nada fica cortado e não há rolagem horizontal
- [ ] Dá para usar tudo só com o teclado (Tab, Enter, Espaço), com foco visível
- [ ] Com "reduzir movimento" ativado no sistema, o confete e as animações param

**Antes de publicar**

```bash
npm run build     # gera a pasta dist/ e mostra erros de compilação
npm run preview   # abre a versão de produção para conferir
```

Se o `build` terminar sem erros e o `preview` abrir normalmente, está pronto para publicar.

## Como adicionar perguntas

Edite `src/data/questions.json` e inclua um objeto em `questions`:

```json
{
  "id": "js-06",
  "category": "javascript",
  "difficulty": "facil",
  "question": "Texto da pergunta?",
  "code": "console.log('opcional');",
  "options": ["A", "B", "C", "D"],
  "answer": 1,
  "explanation": "Por que essa é a resposta certa."
}
```

- `id` deve ser único
- `category` precisa ser o `id` de uma categoria que existe em `categories`
- `difficulty` aceita `facil`, `medio` ou `dificil`
- `answer` é a posição da alternativa certa, começando em 0 (no exemplo, `1` é a segunda)
- `code` é opcional
- Use 4 alternativas

Para criar uma categoria nova, adicione `{ "id": "...", "label": "...", "description": "..." }` em `categories`.

## Configurações

Em `meta`, no mesmo arquivo `src/data/questions.json`:

| Campo | O que faz | Padrão |
| --- | --- | --- |
| `timeOptions` | Tempos que o jogador pode escolher, em segundos. O primeiro é o padrão | `[25, 60]` |
| `questionsPerRound` | Quantidade de perguntas em cada rodada | `10` |

## Publicar

O comando `npm run build` gera a pasta `dist/`, que funciona em qualquer hospedagem estática (GitHub Pages, Vercel, Netlify).

## Próximas melhorias

- Testes automatizados da lógica do quiz
- Mais perguntas por categoria
- Modo de prática sem pontuação

## Autor

[Luiz Eduardo Leite Alves](https://github.com/luizz-dev)
