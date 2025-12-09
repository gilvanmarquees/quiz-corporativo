# Quiz — Projeto Frontend

Versão: 1.0.0
Data: 09/12/2025

Descrição
- Pequeno quiz front-end em HTML/CSS/JS contendo perguntas e alternativas.
- Arquivos principais:
  - `index.html`: estrutura da página do quiz (título, pergunta, opções, botões e barra de progresso).
  - `js/script.js`: controla o fluxo do quiz (carrega perguntas, pontuação, cronômetro, navegação e resultado final).
  - `css/style.css`: define estilos, cores, espaçamentos, grid das opções e ajustes para telas menores.
  - `imagens/`: fundos por pergunta, usando `imagens/{index}.jpg`; se não houver, o quiz continua funcionando.

Pré-requisitos
- Navegador moderno (Chrome, Edge, Firefox).

Execução (opções)
1) Abrir diretamente no navegador
- Abra o arquivo `index.html` no navegador.

2) Usar VS Code Live Server
- Instale a extensão Live Server e clique em "Go Live" a partir da raiz do projeto.

#### OBS: ambas opções foram testadas no navegador Chrome — funcionando perfeitamente.

Formato das perguntas (para manutenção)
- As perguntas ficam no arquivo `js/script.js` no objeto `estado_jogo.perguntas`.
- Cada pergunta deve ser um objeto com as chaves:
  - `pergunta` (string) — texto da pergunta.
  - `alternativas` (array de strings) — opções de resposta.
  - `correta` (número inteiro) — índice da alternativa correta.

Notas importantes
- A UI espera as chaves `pergunta`, `alternativas` e `correta`.
- Se adicionar/remover perguntas, o quiz exibirá o novo total automaticamente.
- Recursos visuais (imagens de fundo) são carregados de `./imagens/{index}.jpg` caso existam — se não houver, ignore ou remova a linha que define `background` no `script.js`.

Como testar rapidamente
- Abra o console do navegador (F12) e verifique se há erros ao carregar `index.html`.
- Percorra até o final das perguntas e verifique se pontuação e contadores atualizam de forma correta.

Originalidade e documentação
- Código e perguntas produzidos pelo grupo; não há bibliotecas externas nem templates prontos.
- Comentários no `js/script.js` explicam o fluxo: carregar perguntas, controlar tempo, pontuar, avançar e reiniciar.
- Este README registra como executar, manter o banco de perguntas e onde ficam os principais arquivos.
- Créditos e funções da equipe estão detalhados em `identificacao.txt`.

[Link do repositório](https://github.com/gilvanmarquees/quiz-corporativo.git)


Recado para o professor
> não fizemos tudo que queríamos fazer, temos outros projetos em andamento e o tempo ficou apertado. queriamos adicionar alguns atributos de acessibilidade ARIA no projeto para deixar mais profissional, mas isso ia custar um tempo de estudo extra e podia até parecer que foi código copiado por IA. mas é isso... terminamos os últimos detalhes importantes no último dia de entrega do projeto e espero que tenhamos feito um bom trabalho. tamo junto proffff
