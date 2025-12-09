// configuração e estado do quiz
let estado_jogo = {
   perguntas: [
   {// 0
      pergunta: "Qual modelo da Porsche é considerado o primeiro carro esportivo de produção em série da marca?",
      alternativas: ["Porsche 356", "Porsche 550 Spyder", "Porsche 911", "Porsche 914", "Porsche 924"],
      correta: 0

   },
   {// 1
      pergunta: "Em que ano o lendário Porsche 911 foi apresentado ao público pela primeira vez?",
      alternativas: ["1962", "1963", "1965", "1959", "1970"],
      correta: 1
   },
   {// 2
      pergunta: "Qual é a principal característica do motor “flat-six” usado no Porsche 911?",
      alternativas: ["Motor em linha com seis cilindros", "Motor em V com seis cilindros", "Cilindros dispostos horizontalmente opostos", "Motor rotativo", "Motor elétrico de seis rotores"],
      correta: 2
   },
   {// 3
      pergunta: "O modelo Porsche Taycan se destaca principalmente por qual característica?",
      alternativas: ["Ser o Porsche com maior capacidade off-road", "Ser o primeiro Porsche totalmente elétrico", "Ser o Porsche mais leve já produzido", "Ser o Porsche com motor W16", "Ser o Porsche com o menor coeficiente aerodinâmico da história"],
      correta: 1
   },
   {// 4
      pergunta: "O que significa o modo “Overboost” presente no Porsche Taycan Turbo S?",
      alternativas: ["Aumenta temporariamente o torque do motor elétrico", "Reduz o consumo de bateria", "Aumenta o freio regenerativo", "Ativa o modo econômico", "Limita a velocidade máxima"],
      correta: 0
   },
   {// 5
      pergunta: "Qual modelo ficou mundialmente famoso por sua participação no filme Le Mans com Steve McQueen?",
      alternativas: ["Porsche 959", "Porsche 911 Carrera RS", "Porsche 924", "Porsche 917K", "Porsche 935"],
      correta: 3
   },
   {// 6
      pergunta: "O que caracteriza a plataforma Porsche Active Suspension Management (PASM)?",
      alternativas: ["Tração integral sob demanda", "Redução de peso no chassi", "Sistema automático de direção traseira", "Sistema de freios de cerâmica", "Controle automático da rigidez dos amortecedores"],
      correta: 4
   },
   {// 7
      pergunta: "O Porsche 959 foi pioneiro em qual tecnologia automotiva?",
      alternativas: ["Turbina elétrica integrada", "Tração integral controlada eletronicamente", "Direção autônoma de nível 4", "Suspensão pneumática digital", "Frenagem automática emergencial"],
      correta: 1
   },
   {// 8
      pergunta: "Em qual categoria de corrida a Porsche obteve grande destaque com o modelo 919 Hybrid?",
      alternativas: ["Fórmula 1", "WEC - World Endurance Championship", "Dakar Rally", "IndyCar", "Nascar"],
      correta: 1
   },
   {// 9
      pergunta: "O que diferencia o sistema PDK da Porsche?",
      alternativas: ["É o primeiro câmbio automático CVT da marca", "É uma transmissão manual automatizada com embreagem única", "É uma transmissão de dupla embreagem para trocas rápidas", "É um câmbio feito exclusivamente para veículos elétricos", "É um câmbio com 12 velocidades"],
      correta: 2
   },
   {// 10
      pergunta: "O Porsche Cayman pertence a qual categoria de esportivos da marca?",
      alternativas: ["Esportivos de motor dianteiro", "Esportivos de motor central", "SUVs compactos", "Sedãs executivos", "Híbridos plug-in exclusivos"],
      correta: 1
   },
   {// 11
      pergunta: "Qual desses modelos é um SUV da Porsche?",
      alternativas: ["911 Carrera", "718 Spyder", "918 RSR", "Cayenne", "959 Evolution"],
      correta: 3
   },
   {// 12
      pergunta: "Qual é a sigla usada pela Porsche para seus freios de cerâmica?",
      alternativas: ["PCCB", "PCAB", "PCCM", "PSRM", "POCB"],
      correta: 0
   },
   {// 13
      pergunta: "Em relação ao design, qual característica se mantém desde o primeiro Porsche 911?",
      alternativas: ["Faróis quadrados e verticais", "Motor dianteiro longitudinal", "Quatro portas e teto alto", "Porta-malas dianteiro alongado", "Silhueta inclinada com motor traseiro"],
      correta: 4
   },
   {// 14
      pergunta: "O Porsche 918 Spyder é conhecido por qual característica marcante?",
      alternativas: ["Ser o primeiro Porsche com célula de hidrogênio", "Ser um híbrido plug-in de altíssimo desempenho", "Ser o SUV mais vendido da Porsche", "Ser o modelo de entrada da marca", "Ser o primeiro Porsche com tração dianteira"],
      correta: 1
   },
   {// 15
      pergunta: "Qual foi o primeiro produto lançado pela Porsche antes mesmo de fabricar carros?",
      alternativas: ["Uma bicicleta esportiva","Um trator agrícola","Um motor elétrico para carroças","Um design de rodas leves","Um carro de corrida experimental"],
      correta: 2
   },
   {// 16
      pergunta: "A Porsche já fabricou veículos militares. Qual deles foi produzido durante a Segunda Guerra Mundial?",
      alternativas: ["Submarino de pequeno porte","Tanque Tiger (projeto)","Avião de reconhecimento","Moto side-car","Jeep leve anfíbio"],
      correta: 1
   },
   {// 17
      pergunta: "A Porsche quase lançou um supercarro em parceria com uma marca japonesa. Qual era a marca?",
      alternativas: ["Toyota","Mitsubishi","Honda","Mazda","Nissan"],
      correta: 4
   },
   {// 18
      pergunta: "Em que país existe um trem oficial decorado com temas da Porsche?",
      alternativas: ["Japão","Alemanha","Áustria","China","Emirados Árabes Unidos"],
      correta: 0
   },
   {// 19
      pergunta: "Quem faleceu em um triste acidente de carro dirigindo um Porsche Carrera GT vermelho? :(",
      alternativas: [" ", " ", " ", " ", "Paul Walker"],
      correta: 4
   }],
   iniciado: false,
   current: 0,
   pontos: 0,
   respondeu: false,
   temporizador: 0,
   cronometroTempo: 0,
   tempoPorPergunta: 15,
};

// inicializa jogo
function inicializar() {
   estado_jogo.current = 0; // índice da pergunta atual
   estado_jogo.pontos = 0; // pontuação inicia
   estado_jogo.temporizador = 0; // tempo total inicia
   estado_jogo.respondeu = false; // não respondeu ainda
   estado_jogo.iniciado = true; // marca jogo como iniciado
   document.getElementById("resultado").style.display = "none";
   document.getElementById("start").textContent = "Reiniciar"; // muda texto do botão reiniciar para "Reiniciar"
   mostrarOpcoes();
   atualizarProgresso();
}

function mostrarOpcoes() {
   const Q = estado_jogo.perguntas[estado_jogo.current]; // pega a atual pergunta não respondida
   document.getElementById("pergunta").textContent = Q ? Q.pergunta : "Fim das perguntas"; // se tiver pergunta, mostra, se não, fim das perguntas :)
   const opts = document.getElementById("opcoes"); // container de opções
   opts.innerHTML = ""; // limpa opções anteriores

   // se não tiver mais perguntas, mostra resultado
   if (!Q) {
      showResult(); // função para mostrar resultado final
      return;
   }
   // criar botões de opções
   Q.alternativas.forEach((text, i) => { // para cada opção
      const btn = document.createElement("button"); // cria botão
      btn.className = "opcao"; // adiciona classe opcao no botão
      btn.type = "button"; // define tipo botão
      btn.setAttribute("data-i", i); // adiciona atributo data-i com o índice da opção (vai ser usado para comparar com a correta)
      btn.innerHTML = `<span>${i + 1 + ". " + text}</span>`; // conteúdo do botão (ex: "1. Opção A")
      btn.addEventListener("click", () => select(i)); // em cada botão, adiciona evento de clique que chama a função select com o índice da opção
      opts.appendChild(btn); // adiciona o botão no container de opções
   });
   // atualizar controles
   document.getElementById("next").disabled = true; // desabilita botão próximo até responder
   document.getElementById("qnum").textContent = `${estado_jogo.current + 1}/${estado_jogo.perguntas.length}`; // atualiza número atual da pergunta
   document.getElementById("background").style.backgroundImage = `url(./imagens/${estado_jogo.current}.jpg)` ?? `url(./imagens/default.jpg)`; // atualiza imagem de fundo
   reiniciarCronometroTempo(); // reinicia cronômetro de tempo para a pergunta
   atualizarProgresso(); // atualiza barra de progresso
}

// função chamada ao selecionar uma opção
function select(i) {
   if (estado_jogo.respondeu) return; // se já respondeu, não faz nada
   estado_jogo.respondeu = true; // marca como respondeu
   const Q = estado_jogo.perguntas[estado_jogo.current]; // pega a pergunta atual
   const altEscolhida = i; // alternativa escolhida
   const altCorreta = Q.correta; // alternativa correta

   // marcar opções
   const buttons = [...document.querySelectorAll(".opcao")]; // pega todos os botões de opções
   buttons.forEach((b) => { // para cada botão
      b.disabled = true; // desabilita o botão para não poder clicar mais
      const idx = Number(b.getAttribute("data-i")); // pega o índice da opção do atributo data-i e converte para número
      if (idx === altEscolhida) b.classList.add("escolhida"); // marca a alternativa escolhida
   });
   // pontuar (fixo 10 pontos por acerto. não quis adicionar diferentes pontuações por pergunta para manter simples)
   if (altEscolhida === altCorreta) { // compara se acertou
      estado_jogo.pontos += 10; // soma pontos
      Q.acertou = true; // marca que acertou essa pergunta
   } else { // errou
      estado_jogo.pontos += 0; // não soma pontos
      Q.acertou = false; // marca que errou essa pergunta
   }
   document.getElementById("next").disabled = false; // habilita botão próximo
}

// função para atualizar barra de progresso
function atualizarProgresso() {
   if(estado_jogo.iniciado === false) return; // se o jogo não iniciou, não faz nada
   const pct = Math.round((estado_jogo.current / estado_jogo.perguntas.length) * 100); // calcula porcentagem
   document.getElementById("progresso").style.width = pct + "%"; // atualiza largura da barra de progresso
}

// função para atualizar tempos
function atualizarTempos() {
   if(estado_jogo.iniciado === false) return; // se o jogo não iniciou, não faz nada
   if(estado_jogo.current >= estado_jogo.perguntas.length) return; // se acabou as perguntas, não faz nada
   estado_jogo.cronometroTempo--; // decrementa tempo no cronômetro da pergunta
   estado_jogo.temporizador++; // incrementa tempo total do jogo
   if (!estado_jogo.respondeu) { // se não respondeu a pergunta ainda, soma o tempo
      document.getElementById("cronometro").textContent = estado_jogo.cronometroTempo + "s"; // atualiza o cronômetro na tela
      if (estado_jogo.cronometroTempo < 1) { // se o tempo acabou, passa para a próxima pergunta
         // estado_jogo.cronometroTempo = 0;
         estado_jogo.current++;
         estado_jogo.respondeu = false;
         mostrarOpcoes(); // mostra próxima pergunta
      }
   }
   document.getElementById("temporizador").textContent = estado_jogo.temporizador ? estado_jogo.temporizador + "s" : "—"; // atualiza o temporizador na tela
}

// evento clique no botão próximo
document.getElementById("next").addEventListener("click", () => {
   estado_jogo.current++; // incrementa índice da pergunta atual
   estado_jogo.respondeu = false; // marca como não respondeu ainda
   document.getElementById("resultado").style.display = "none"; // esconde container de resultado
   mostrarOpcoes(); // mostra próximas opções (é onde verifica se acabou as perguntas)

});

// evento clique no botão iniciar/reiniciar
document.getElementById("start").addEventListener("click", () => inicializar()); // executa a função inicializar

// função para mostrar resultado final
function showResult() {
   const res = document.getElementById("resultado"); // container de resultado
   res.style.display = "block"; // mostra container de resultado
   estado_jogo.respondeu = true; // marca como respondeu a última pergunta
   estado_jogo.current = estado_jogo.perguntas.length + 1; // marca como fim das perguntas (para evitar bugs com o cronômetro, progresso, etc)
   document.getElementById("next").disabled = true; // desabilita botão próximo
   res.innerHTML = `
   <div class="pontuacao">Fim do quiz — Pontuação: ${estado_jogo.pontos} / ${estado_jogo.perguntas.length * 10}</div>
   <div class="small" style="margin-top:8px">Tempo: ${estado_jogo.temporizador}s | Acertos: ${estado_jogo.perguntas.filter(p => p.acertou).length} | Erros: ${estado_jogo.perguntas.filter(p => !p.acertou).length} </div>`;

   // filtra perguntas erradas e mostra revisão das mesmas com o index original do array
   estado_jogo.perguntas.forEach((Q, idx) => {
      if(!Q.acertou){
         // mostra pergunta e resposta correta
         // usando += para adicionar cada pergunta na revisão
         res.innerHTML += `
           <div class="revisao">
              <div class="pergunta"><strong>Pergunta ${idx+1}:</strong> ${Q.pergunta}</div>
              <div class="small">Resposta correta: <strong>${Q.correta + 1}. ${Q.alternativas[Q.correta]}</strong></div>
           </div>`;
      }
  });
   // força atualização da barra de progresso para 100%
   document.getElementById("progresso").style.width = "100%";
}

// função para reiniciar cronômetro de tempo para a pergunta
function reiniciarCronometroTempo() {
   estado_jogo.cronometroTempo = estado_jogo.tempoPorPergunta; // seta tempo inicial do cronômetro para o valor padrão 
   document.getElementById("cronometro").textContent = estado_jogo.cronometroTempo + "s"; // atualiza o cronômetro na tela
}

// atualizar cronômetro a cada 1s
setInterval(atualizarProgresso, 1000);
setInterval(atualizarTempos, 1000);
reiniciarCronometroTempo();