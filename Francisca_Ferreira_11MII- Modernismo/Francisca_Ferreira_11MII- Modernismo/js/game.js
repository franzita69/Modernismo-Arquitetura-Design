const questions = [
  {
    question: 'Que acontecimento deu um impulso urbanístico e industrial decisivo a Chicago?',
    options: ['O terramoto de 1906', 'O grande incêndio de 1871', 'A Exposição Universal de 1889', 'A Primeira Guerra Mundial'],
    answer: 1,
    explanation: 'Após o incêndio de 1871, Chicago reconstruiu-se com novas tecnologias e tipologias arquitetónicas.'
  },
  {
    question: 'Na Escola de Chicago, qual inovação estrutural foi central?',
    options: ['Paredes portantes de barro', 'Esqueletos metálicos', 'Tetos de palha', 'Fachadas sem janelas'],
    answer: 1,
    explanation: 'A estrutura metálica permitiu maior altura, plantas livres e mais funcionalidade.'
  },
  {
    question: 'Quem foi o discípulo de Louis Sullivan que formulou uma primeira doutrina da arquitetura moderna?',
    options: ['Le Corbusier', 'Mies van der Rohe', 'Frank Lloyd Wright', 'Antoni Gaudí'],
    answer: 2,
    explanation: 'Frank Lloyd Wright desenvolveu os fundamentos do Organicismo a partir dessas influências.'
  },
  {
    question: 'Qual conjunto de casas define a linguagem inicial de Wright nos arredores de Chicago?',
    options: ['Casas Vitorianas', 'Casas da Pradaria', 'Casas Brutalistas', 'Casas Neoclássicas'],
    answer: 1,
    explanation: 'As Casas da Pradaria exploram horizontalidade, planta livre e integração interior-exterior.'
  },
  {
    question: 'Qual NÃO é um fundamento do Organicismo?',
    options: [
      'Sintonia com a Natureza e com o espaço envolvente',
      'Escala humana',
      'Separação rígida entre interior e exterior',
      'Uso de materiais tradicionais e locais'
    ],
    answer: 2,
    explanation: 'No Organicismo, interior e exterior relacionam-se de forma fluida e complementar.'
  },
  {
    question: 'Que obra mostra de forma clara o espírito do Organicismo por estar integrada numa cascata?',
    options: ['Flatiron Building', 'Casa da Cascata', 'Guaranty Building', 'Rookery Building'],
    answer: 1,
    explanation: 'A Casa da Cascata é o exemplo mais emblemático da integração da arquitetura com a paisagem natural.'
  },
  {
    question: 'Que influência cultural marcou fortemente a visão espiritual de Wright?',
    options: ['Arquitetura japonesa', 'Arquitetura romana', 'Arquitetura gótica francesa', 'Arquitetura maia'],
    answer: 0,
    explanation: 'Wright assimilou a arquitetura japonesa como expressão espiritual e complementar da Natureza.'
  },
  {
    question: 'No século XIX, qual questão orientou muito debate na evolução da arquitetura?',
    options: ['Belo vs útil', 'Ficção vs documentário', 'Mar vs montanha', 'Luz vs sombra'],
    answer: 0,
    explanation: 'O confronto entre o belo e o útil foi central na discussão sobre forma, função e modernidade.'
  }
];

const state = {
  quizIndex: 0,
  answered: 0,
  score: 0,
  quizFinished: false,
  timelineSolved: false,
  matchSolved: false,
  bestMatchCount: 0
};

const scoreValue = document.getElementById('scoreValue');
const progressFill = document.getElementById('progressFill');

const questionText = document.getElementById('questionText');
const optionsGrid = document.getElementById('optionsGrid');
const quizFeedback = document.getElementById('quizFeedback');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');

const timelineList = document.getElementById('timelineSortList');
const checkTimelineBtn = document.getElementById('checkTimelineBtn');
const timelineFeedback = document.getElementById('timelineFeedback');

const checkMatchBtn = document.getElementById('checkMatchBtn');
const matchFeedback = document.getElementById('matchFeedback');

const finalResult = document.getElementById('finalResult');
const finalResultText = document.getElementById('finalResultText');

function updateScore(points) {
  state.score += points;
  scoreValue.textContent = `${state.score} pts`;
}

function updateProgress() {
  const totalUnits = questions.length + 2; // quiz + timeline + match
  const completedUnits =
    state.answered + (state.timelineSolved ? 1 : 0) + (state.matchSolved ? 1 : 0);
  const progress = (completedUnits / totalUnits) * 100;
  progressFill.style.width = `${Math.min(progress, 100)}%`;
}

function renderQuestion() {
  const current = questions[state.quizIndex];
  questionText.textContent = current.question;
  optionsGrid.innerHTML = '';
  quizFeedback.textContent = '';

  current.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.type = 'button';
    button.textContent = option;
    button.addEventListener('click', () => handleAnswer(index));
    optionsGrid.appendChild(button);
  });

  nextQuestionBtn.classList.add('hidden');
}

function handleAnswer(selectedIndex) {
  const current = questions[state.quizIndex];
  const buttons = optionsGrid.querySelectorAll('.option-btn');

  buttons.forEach((button, idx) => {
    button.disabled = true;
    if (idx === current.answer) button.classList.add('correct');
    if (idx === selectedIndex && idx !== current.answer) button.classList.add('wrong');
  });

  if (selectedIndex === current.answer) updateScore(2);

  state.answered += 1;
  quizFeedback.textContent = current.explanation;
  updateProgress();

  if (state.quizIndex < questions.length - 1) {
    nextQuestionBtn.classList.remove('hidden');
  } else {
    state.quizFinished = true;
    quizFeedback.textContent += ' Quiz completo.';
    maybeFinishGame();
  }
}

nextQuestionBtn.addEventListener('click', () => {
  state.quizIndex += 1;
  renderQuestion();
});

function setupDragAndDrop() {
  if (!timelineList) return;

  let dragged = null;

  timelineList.querySelectorAll('.sort-item').forEach((item) => {
    item.addEventListener('dragstart', () => {
      dragged = item;
      item.classList.add('dragging');
    });

    item.addEventListener('dragend', () => item.classList.remove('dragging'));
  });

  timelineList.addEventListener('dragover', (event) => {
    event.preventDefault();
    const after = getDragAfterElement(timelineList, event.clientY);
    if (!dragged) return;
    if (!after) timelineList.appendChild(dragged);
    else timelineList.insertBefore(dragged, after);
  });
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.sort-item:not(.dragging)')];

  return draggableElements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) return { offset, element: child };
      return closest;
    },
    { offset: Number.NEGATIVE_INFINITY, element: null }
  ).element;
}

checkTimelineBtn.addEventListener('click', () => {
  const years = [...timelineList.querySelectorAll('.sort-item')].map((item) => Number(item.dataset.year));
  const isSorted = years.every((year, idx) => idx === 0 || years[idx - 1] <= year);

  if (isSorted) {
    if (!state.timelineSolved) {
      state.timelineSolved = true;
      updateScore(6);
      updateProgress();
      timelineFeedback.textContent = 'Cronologia correta. Desafio 2 concluído.';
      maybeFinishGame();
    } else {
      timelineFeedback.textContent = 'Cronologia já estava validada.';
    }
  } else {
    timelineFeedback.textContent = 'Ainda há eventos fora de ordem. Reorganiza e tenta de novo.';
  }
});

checkMatchBtn.addEventListener('click', () => {
  const selects = document.querySelectorAll('[data-match-select]');
  let correct = 0;

  selects.forEach((select) => {
    if (select.value === select.dataset.correct) {
      correct += 1;
      select.style.borderColor = '#4aa565';
    } else {
      select.style.borderColor = '#ff6347';
    }
  });

  if (correct > state.bestMatchCount) {
    const delta = correct - state.bestMatchCount;
    updateScore(delta);
    state.bestMatchCount = correct;
  }

  if (correct === selects.length) {
    if (!state.matchSolved) {
      state.matchSolved = true;
      updateScore(2);
      updateProgress();
      matchFeedback.textContent = 'Associações perfeitas. Desafio 3 concluído.';
      maybeFinishGame();
    } else {
      matchFeedback.textContent = 'Tudo certo, associações já validadas.';
    }
  } else {
    matchFeedback.textContent = `Tens ${correct} de ${selects.length} corretas. Continua.`;
  }
});

function maybeFinishGame() {
  if (!state.quizFinished || !state.timelineSolved || !state.matchSolved) return;

  finalResult.classList.remove('hidden');

  let level = 'Bom trabalho';
  if (state.score >= 26) level = 'Nível Mestre do Modernismo';
  else if (state.score >= 20) level = 'Nível Curador de Arquitetura';

  finalResultText.textContent = `Pontuação final: ${state.score}/30. ${level}.`;
  launchConfetti(finalResult);
}

function launchConfetti(container) {
  const colors = ['#ff6347', '#ffd34d', '#1fd9ce', '#2f5fff', '#4aa565'];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    piece.style.transform = `translateY(0) rotate(${Math.random() * 360}deg)`;
    container.appendChild(piece);

    window.setTimeout(() => piece.remove(), 2200);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  renderQuestion();
  setupDragAndDrop();
  updateProgress();
});