document.addEventListener('DOMContentLoaded', () => {

    // 1. БАЗА ДАНИХ (Масив об'єктів)
     const questions = [
           // 1 — легке
    {
        question: "Яка країна відома піцою та пастою?",
        answers: ["Іспанія", "Італія", "Греція", "Франція"],
        correct: 1
    },

    // 2
    {
        question: "Який напій традиційно асоціюється з Англією?",
        answers: ["Кава", "Чай", "Сік", "Какао"],
        correct: 1
    },

    // 3
    {
        question: "Яка тварина символізує мудрість?",
        answers: ["Лев", "Сова", "Вовк", "Орел"],
        correct: 1
    },

    // 4
    {
        question: "Який континент є батьківщиною кенгуру?",
        answers: ["Африка", "Європа", "Австралія", "Азія"],
        correct: 2
    },

    // 5
    {
        question: "Яка країна першою відправила людину в космос?",
        answers: ["США", "СРСР", "Китай", "Німеччина"],
        correct: 1
    },

    // 6
    {
        question: "Яке море є найсолонішим у світі?",
        answers: ["Чорне море", "Середземне море", "Мертве море", "Балтійське море"],
        correct: 2
    },

    // 7
    {
        question: "Яке місто відоме як 'місто кохання'?",
        answers: ["Рим", "Париж", "Відень", "Прага"],
        correct: 1
    },

    // 8
    {
        question: "Яка країна має найбільше населення у світі?",
        answers: ["Індія", "Китай", "США", "Індонезія"],
        correct: 0
    },

    // 9
    {
        question: "Яка мова має найбільшу кількість носіїв у світі?",
        answers: ["Англійська", "Іспанська", "Китайська (мандарин)", "Хінді"],
        correct: 2
    },

    // 10 — складніше, але реально за 15 сек
    {
        question: "Яка країна НЕ входить до Скандинавії?",
        answers: ["Норвегія", "Швеція", "Фінляндія", "Данія"],
        correct: 2
    },

        
        {
            question: "Який тег використовується для створення списку, де замість цифр — маркери (крапки)?",
            answers: ["<ol>", "<ul>", "<li>", "<list>"],
            correct: 1
        },

        {
            question: "Як звернутися до властивості 'name' у об'єкті 'user'?",
            answers: ["user(name)", "user->name", "user['name']", "user.getName"],
            correct: 2
        },

        {
            question: "Що повертає функція, якщо всередині не вказано оператор 'return'?",
            answers: ["0", "null", "undefined", "false"],
            correct: 2
        },

        {
            question: "Яка конструкція дозволяє перевірити кілька різних значень для однієї змінної (заміна багатократним if...else)?",
            answers: ["switch", "while", "for", "array"],
            correct: 0
        },

        {
            question: "Який цикл найкраще підходить для перебору всіх елементів масиву?",
            answers: ["while", "for...of", "if...else", "do...while"],
            correct: 1
        },

        {
            question: "Який метод викликається автоматично при створенні нового об'єкта класу (new MyClass())?",
            answers: ["start()", "init()", "constructor()", "build()"],
            correct: 2
        },
  
        {
            question: "Який об'єкт BOM дозволяє дізнатися ширину та висоту вікна браузера?",
            answers: ["document", "window", "location", "screen"],
            correct: 1
        },

        {
            question: "Який метод рядка перетворює всі літери у великі?",
            answers: ["toUpperCase()", "toLowerCase()", "upperCase()", "toBig()"],
            correct: 0
        },
   
        {
            question: "Де зберігаються дані Cookie-файлів?",
            answers: ["На сервері", "У браузері користувача", "В окремому CSS файлі", "У базі даних SQL"],
            correct: 1
        },
  
        {
            question: "Яка команда додає створений елемент усередину іншого елемента в самий кінець?",
            answers: ["createElement()", "appendChild()", "remove()", "innerHTML"],
            correct: 1
        }
    
        
        //   Додай свої запитання
    ];
    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('#result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');
    
    let questionIndex = 0;
    let score = 0;
    let timer = 15;
    const timerDisplay = document.querySelector('#timer');
    let interval;
    
    function showQuestion(question) {
        clearInterval(interval);
        startTimer();
        
        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answers-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);
        }
    }
    showQuestion(questions[questionIndex]);
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
        showQuestion(questions[questionIndex]);
    } else {
        showResult();
    }
  }
  function checkAnswer(button, i) {
      if (i == questions[questionIndex].correct) {
          score++;
          button.classList.add('correct');
          const scoreDisplay = document.querySelector('#score-display');
scoreDisplay.innerText = `Бали: ${score}`;
      } else {
          button.classList.add('wrong');
      }
     document.querySelectorAll('.answers-btn').forEach(btn => {
          btn.disabled = true;
      });
      setTimeout(nextQuestion, 1000);
  }
  function showResult() {
      const accuracy = Math.round((score / questions.length) * 100);
      resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
      quizScreen.classList.add('hide');
      resultScreen.classList.remove('hide');
      const finalScore = document.querySelector('#final-score');
      finalScore.innerText = score;
  }
  
  function startGame() {
      startScreen.classList.add('hide');
      resultScreen.classList.add('hide');
      quizScreen.classList.remove('hide');
      questionIndex = 0;
      showQuestion(questions[questionIndex]);
  }
   startBtn.addEventListener('click', startGame);
    
    function startTimer() {
        timer = 15;
        timerDisplay.innerText = `час: ${timer}`;
        interval = setInterval(() => {
    timer--;
    timerDisplay.innerText = `час: ${timer}`;

    if (timer <= 0) {
        clearInterval(interval);
        nextQuestion();
            }
        }, 1000);
    }
    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide');
    });
    const themeToggle = document.querySelector('#theme-toggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerText = '☀️';
    } else {
        themeToggle.innerText = '🌙';
    }
});
    
});

