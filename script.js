// script.js - Полностью рабочие тесты
document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const authModal = document.getElementById('authModal');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const switchTabs = document.querySelectorAll('.switch-tab');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const logoutBtn = document.getElementById('logoutBtn');
  const navUser = document.getElementById('navUser');
  const userName = document.getElementById('userName');
  const startTestsBtn = document.getElementById('startTestsBtn');
  const goToTestsBtn = document.getElementById('goToTestsBtn');
  const testsSection = document.getElementById('tests');
  const resultsSection = document.getElementById('results');
  const homeSection = document.getElementById('home');
  const testCards = document.querySelectorAll('.test-card');
  const testSessionSection = document.getElementById('testSession');
  const backToTestsBtn = document.getElementById('backToTests');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const questionContainer = document.getElementById('questionContainer');
  const questionCounter = document.getElementById('questionCounter');
  const progressFill = document.getElementById('progress');
  const resultModal = document.getElementById('resultModal');
  const closeResultModal = document.getElementById('closeResultModal');
  const closeResultBtn = document.getElementById('closeResultBtn');
  const retakeTestBtn = document.getElementById('retakeTestBtn');
  const resultTestName = document.getElementById('resultTestName');
  const resultDate = document.getElementById('resultDate');
  const resultContent = document.getElementById('resultContent');

  // User Data
  let currentUser = null;
  let currentTest = null;
  let currentQuestionIndex = 0;
  let userAnswers = [];
  let testResults = [];

  // Test Questions Database
  const testsDatabase = {
    personality: {
      name: "Тип личности",
      description: "Узнайте свой тип личности по методике Майерс-Бриггс",
      questions: [
        {
          question: "Когда вы отдыхаете, вы предпочитаете:",
          options: [
            "Быть в компании друзей и знакомых",
            "Побыть в одиночестве или с близким человеком"
          ],
          scores: { E: 10, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "При принятии решений вы больше полагаетесь на:",
          options: [
            "Логику и объективные факты",
            "Интуицию и чувства"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 10, F: 0, J: 0, P: 0 }
        },
        {
          question: "Вы предпочитаете:",
          options: [
            "Планировать дела заранее",
            "Действовать спонтанно, по обстоятельствам"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 10, P: 0 }
        },
        {
          question: "В новой ситуации вы:",
          options: [
            "Действуете быстро, полагаясь на опыт",
            "Анализируете все детали перед действием"
          ],
          scores: { E: 0, I: 0, S: 10, N: 0, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "Вы больше цените:",
          options: [
            "Практичность и конкретику",
            "Воображение и новые идеи"
          ],
          scores: { E: 0, I: 0, S: 0, N: 10, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "В конфликтной ситуации вы:",
          options: [
            "Говорите прямо, что думаете",
            "Стараетесь сохранить гармонию"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 10, J: 0, P: 0 }
        },
        {
          question: "После тяжелого дня вы:",
          options: [
            "Общаетесь с людьми, чтобы отвлечься",
            "Уединяетесь, чтобы восстановить силы"
          ],
          scores: { E: 0, I: 10, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "В работе вы предпочитаете:",
          options: [
            "Следовать четкому плану",
            "Гибко адаптироваться к изменениям"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 10 }
        },
        {
          question: "При знакомстве с новым человеком вы:",
          options: [
            "Быстро находите общий язык",
            "Сначала наблюдаете, потом общаетесь"
          ],
          scores: { E: 10, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "Вы считаете себя:",
          options: [
            "Прагматичным человеком",
            "Мечтателем и визионером"
          ],
          scores: { E: 0, I: 0, S: 0, N: 10, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "При оценке ситуации вы:",
          options: [
            "Сначала анализируете факты",
            "Сначала прислушиваетесь к чувствам"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 10, F: 0, J: 0, P: 0 }
        },
        {
          question: "Ваш рабочий стол обычно:",
          options: [
            "Аккуратно организован",
            "Творческий беспорядок"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 10, P: 0 }
        },
        {
          question: "В свободное время вы:",
          options: [
            "Предпочитаете активный отдых",
            "Предпочитаете спокойные занятия"
          ],
          scores: { E: 0, I: 10, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "При решении проблем вы:",
          options: [
            "Ищете практическое решение",
            "Ищете нестандартный подход"
          ],
          scores: { E: 0, I: 0, S: 10, N: 0, T: 0, F: 0, J: 0, P: 0 }
        },
        {
          question: "В отношениях вы цените:",
          options: [
            "Честность и прямоту",
            "Тактичность и деликатность"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 10, J: 0, P: 0 }
        },
        {
          question: "Вы предпочитаете:",
          options: [
            "Завершать начатые дела",
            "Начинать новые проекты"
          ],
          scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 10 }
        }
      ]
    },
    
    emotional: {
      name: "Эмоциональный интеллект",
      description: "Оцените свой уровень эмоционального интеллекта",
      questions: [
        {
          question: "Когда кто-то расстроен, вы:",
          options: [
            "Сразу замечаете и понимаете причину",
            "Замечаете, но не всегда понимаете почему",
            "Часто не замечаете",
            "Предпочитаю не обращать внимания"
          ],
          scores: [10, 7, 3, 0]
        },
        {
          question: "Когда вы злитесь, вы:",
          options: [
            "Контролируете свои эмоции и действуете рационально",
            "Пытаюсь контролировать, но иногда срываюсь",
            "Часто теряю контроль",
            "Всегда говорю и делаю то, что думаю"
          ],
          scores: [10, 6, 3, 0]
        },
        {
          question: "Вы умеете точно определить, какое у вас настроение?",
          options: [
            "Всегда точно знаю",
            "Чаще всего понимаю",
            "Иногда путаюсь в своих чувствах",
            "Редко понимаю свои эмоции"
          ],
          scores: [10, 7, 4, 0]
        },
        {
          question: "Когда друг расстроен, вы:",
          options: [
            "Всегда нахожу правильные слова поддержки",
            "Обычно поддерживаю, но не всегда удачно",
            "Не знаю что сказать",
            "Предпочитаю дать совет вместо поддержки"
          ],
          scores: [10, 6, 3, 1]
        },
        {
          question: "Вы замечаете изменения в настроении окружающих?",
          options: [
            "Почти всегда",
            "Часто",
            "Иногда",
            "Редко"
          ],
          scores: [10, 7, 4, 1]
        },
        {
          question: "После стрессовой ситуации вы:",
          options: [
            "Быстро восстанавливаетесь",
            "Нуждается в некотором времени",
            "Долго не можете прийти в себя",
            "Игнорирую стресс и продолжаю работать"
          ],
          scores: [10, 6, 2, 3]
        },
        {
          question: "Вы умеете мотивировать других людей?",
          options: [
            "Да, очень хорошо",
            "Довольно хорошо",
            "Не очень",
            "Почти не умею"
          ],
          scores: [10, 7, 3, 0]
        },
        {
          question: "Когда вы расстроены, вы:",
          options: [
            "Понимаете причину и знаете как справиться",
            "Понимаете причину, но не всегда знаете что делать",
            "Не всегда понимаю причину",
            "Часто не понимаю что со мной происходит"
          ],
          scores: [10, 6, 3, 0]
        },
        {
          question: "Вы умеете разрешать конфликты?",
          options: [
            "Очень хорошо",
            "Довольно хорошо",
            "Не очень",
            "Предпочитаю избегать конфликтов"
          ],
          scores: [10, 7, 3, 2]
        },
        {
          question: "Вы понимаете, как ваши действия влияют на других?",
          options: [
            "Всегда",
            "Чаще всего",
            "Иногда",
            "Редко"
          ],
          scores: [10, 7, 4, 1]
        },
        {
          question: "Вы умеете убеждать людей?",
          options: [
            "Очень хорошо",
            "Довольно хорошо",
            "Не очень",
            "Почти не умею"
          ],
          scores: [10, 7, 3, 0]
        },
        {
          question: "Вы замечаете невербальные сигналы других людей?",
          options: [
            "Почти всегда",
            "Часто",
            "Иногда",
            "Редко"
          ],
          scores: [10, 7, 4, 1]
        }
      ]
    },
    
    stress: {
      name: "Уровень стресса",
      description: "Определите свой текущий уровень стресса",
      questions: [
        {
          question: "Как часто вы чувствуете тревогу или беспокойство?",
          options: [
            "Почти никогда",
            "Редко",
            "Иногда",
            "Часто",
            "Постоянно"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Насколько хорошо вы спите ночью?",
          options: [
            "Отлично, сплю 7-9 часов",
            "Хорошо, но иногда просыпаюсь",
            "Удовлетворительно, но мало сплю",
            "Плохо, часто просыпаюсь",
            "Очень плохо, почти не сплю"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Как часто вы чувствуете усталость без физической причины?",
          options: [
            "Почти никогда",
            "Редко",
            "Иногда",
            "Часто",
            "Постоянно"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Насколько вы удовлетворены своей работой/учебой?",
          options: [
            "Очень доволен",
            "Доволен в целом",
            "Нейтрально",
            "Не очень доволен",
            "Совсем недоволен"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Как часто вы раздражаетесь по мелочам?",
          options: [
            "Почти никогда",
            "Редко",
            "Иногда",
            "Часто",
            "Постоянно"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Насколько хорошо вы концентрируетесь на задачах?",
          options: [
            "Отлично, легко концентрируюсь",
            "Хорошо, но иногда отвлекаюсь",
            "Удовлетворительно",
            "Плохо, часто отвлекаюсь",
            "Очень плохо, не могу сосредоточиться"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Как часто вы испытываете физические симптомы стресса (головная боль, боль в желудке)?",
          options: [
            "Почти никогда",
            "Редко",
            "Иногда",
            "Часто",
            "Постоянно"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Насколько хорошо вы справляетесь с неожиданными изменениями?",
          options: [
            "Отлично, легко адаптируюсь",
            "Хорошо, но нужно время",
            "Удовлетворительно",
            "Плохо, это вызывает стресс",
            "Очень плохо, полностью теряю контроль"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Как часто вы чувствуете, что не успеваете сделать всё запланированное?",
          options: [
            "Почти никогда",
            "Редко",
            "Иногда",
            "Часто",
            "Постоянно"
          ],
          scores: [0, 2, 5, 8, 10]
        },
        {
          question: "Насколько хорошо вы расслабляетесь после работы/учебы?",
          options: [
            "Отлично, легко отключаюсь",
            "Хорошо, но иногда думаю о работе",
            "Удовлетворительно",
            "Плохо, постоянно думаю о делах",
            "Очень плохо, не могу расслабиться"
          ],
          scores: [0, 2, 5, 8, 10]
        }
      ]
    },
    
    motivation: {
      name: "Мотивация",
      description: "Поймите, что вас мотивирует",
      questions: [
        {
          question: "Что для вас важнее всего в работе?",
          options: [
            "Финансовая стабильность и безопасность",
            "Возможность помогать другим людям",
            "Признание и уважение со стороны других",
            "Свобода и независимость в принятии решений"
          ],
          types: ['security', 'altruism', 'recognition', 'autonomy']
        },
        {
          question: "Что вас больше всего мотивирует достигать целей?",
          options: [
            "Желание доказать себе и другим",
            "Стремление к личностному росту",
            "Необходимость обеспечить семью",
            "Интерес к самому процессу"
          ],
          types: ['achievement', 'growth', 'responsibility', 'interest']
        },
        {
          question: "Когда вы чувствуете себя наиболее удовлетворенным?",
          options: [
            "Когда достигаю поставленных целей",
            "Когда помогаю другим людям",
            "Когда получаю признание",
            "Когда учусь чему-то новому"
          ],
          types: ['achievement', 'altruism', 'recognition', 'growth']
        },
        {
          question: "Что для вас означает успех?",
          options: [
            "Финансовая независимость",
            "Счастливая семья и близкие отношения",
            "Профессиональное признание",
            "Самореализация и развитие"
          ],
          types: ['security', 'relationships', 'recognition', 'growth']
        },
        {
          question: "Что вас разочаровывает больше всего?",
          options: [
            "Отсутствие стабильности и безопасности",
            "Одиночество и отсутствие близких",
            "Отсутствие признания заслуг",
            "Ощущение застоя и отсутствие роста"
          ],
          types: ['security', 'relationships', 'recognition', 'growth']
        },
        {
          question: "Как вы предпочитаете работать?",
          options: [
            "В стабильной и предсказуемой среде",
            "В команде с хорошими отношениями",
            "В конкурентной среде",
            "В среде, где можно учиться и развиваться"
          ],
          types: ['security', 'relationships', 'competition', 'growth']
        },
        {
          question: "Что для вас важнее в отношениях?",
          options: [
            "Надежность и стабильность",
            "Эмоциональная поддержка",
            "Взаимное уважение",
            "Возможность расти вместе"
          ],
          types: ['security', 'support', 'respect', 'growth']
        },
        {
          question: "Что вас вдохновляет больше всего?",
          options: [
            "Истории успеха и достижения",
            "Истории о помощи другим",
            "Истории о признании и славе",
            "Истории о саморазвитии и открытиях"
          ],
          types: ['achievement', 'altruism', 'recognition', 'growth']
        }
      ]
    }
  };

  // Check if user is logged in
  checkLoginStatus();

  // Tab Switching
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      tabContents.forEach(content => content.classList.remove('active'));
      document.getElementById(`${targetTab}Tab`).classList.add('active');
    });
  });

  // Switch tab links
  switchTabs.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-target');
      
      tabBtns.forEach(btn => {
        if (btn.getAttribute('data-tab') === target) {
          btn.click();
        }
      });
    });
  });

  // Login Form
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (email && password) {
      currentUser = {
        name: email.split('@')[0],
        email: email
      };
      
      localStorage.setItem('mindSpaceUser', JSON.stringify(currentUser));
      authModal.style.display = 'none';
      updateNavUser();
    }
  });

  // Register Form
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    if (password !== confirmPassword) {
      alert('Пароли не совпадают');
      return;
    }
    
    currentUser = {
      name: name,
      email: email
    };
    
    localStorage.setItem('mindSpaceUser', JSON.stringify(currentUser));
    authModal.style.display = 'none';
    updateNavUser();
  });

  // Logout
  logoutBtn.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('mindSpaceUser');
    updateNavUser();
    showSection(homeSection);
  });

  // Start Tests Button
  startTestsBtn.addEventListener('click', () => {
    if (!currentUser) {
      authModal.style.display = 'flex';
    } else {
      showSection(testsSection);
    }
  });

  // Go to Tests Button
  goToTestsBtn.addEventListener('click', () => {
    showSection(testsSection);
  });

  // Test Cards Click
  testCards.forEach(card => {
    card.addEventListener('click', () => {
      const testType = card.getAttribute('data-test');
      startTest(testType);
    });
  });

  // Back to Tests
  backToTestsBtn.addEventListener('click', () => {
    showSection(testsSection);
  });

  // Navigation Links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetId === 'tests' && !currentUser) {
        authModal.style.display = 'flex';
        return;
      }
      
      showSection(targetSection);
    });
  });

  // Close modal if clicked outside
  window.addEventListener('click', (e) => {
    if (e.target === authModal && !currentUser) {
      e.preventDefault();
    }
  });

  // Test Navigation
  let selectedOption = null;

  nextBtn.addEventListener('click', () => {
    if (selectedOption === null) {
      alert('Пожалуйста, выберите вариант ответа');
      return;
    }
    
    userAnswers[currentQuestionIndex] = selectedOption;
    currentQuestionIndex++;
    
    if (currentQuestionIndex >= currentTest.questions.length) {
      finishTest();
    } else {
      loadQuestion();
    }
  });

  prevBtn.addEventListener('click', () => {
    currentQuestionIndex--;
    selectedOption = userAnswers[currentQuestionIndex] || null;
    loadQuestion();
  });

  submitBtn.addEventListener('click', () => {
    if (selectedOption === null) {
      alert('Пожалуйста, выберите вариант ответа');
      return;
    }
    
    userAnswers[currentQuestionIndex] = selectedOption;
    finishTest();
  });

  // Close result modal
  closeResultModal.addEventListener('click', () => {
    resultModal.style.display = 'none';
  });

  closeResultBtn.addEventListener('click', () => {
    resultModal.style.display = 'none';
    showSection(resultsSection);
    loadResults();
  });

  retakeTestBtn.addEventListener('click', () => {
    resultModal.style.display = 'none';
    startTest(currentTest.type);
  });

  // Functions
  function checkLoginStatus() {
    const savedUser = localStorage.getItem('mindSpaceUser');
    if (savedUser) {
      currentUser = JSON.parse(savedUser);
      updateNavUser();
      authModal.style.display = 'none';
    } else {
      authModal.style.display = 'flex';
    }
  }

  function updateNavUser() {
    if (currentUser) {
      userName.textContent = currentUser.name;
      navUser.style.display = 'flex';
    } else {
      userName.textContent = 'Гость';
      navUser.style.display = 'none';
    }
  }

  function showSection(section) {
    document.querySelectorAll('.section').forEach(sec => {
      sec.style.display = 'none';
    });
    
    section.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startTest(testType) {
    currentTest = {
      ...testsDatabase[testType],
      type: testType
    };
    
    currentQuestionIndex = 0;
    userAnswers = [];
    selectedOption = null;
    
    showSection(testSessionSection);
    loadQuestion();
  }

  function loadQuestion() {
    const question = currentTest.questions[currentQuestionIndex];
    
    questionCounter.textContent = `Вопрос ${currentQuestionIndex + 1} из ${currentTest.questions.length}`;
    progressFill.style.width = `${((currentQuestionIndex) / currentTest.questions.length) * 100}%`;
    
    let html = `<div class="question-text">${question.question}</div>`;
    html += `<div class="options-grid">`;
    
    question.options.forEach((option, index) => {
      const isSelected = userAnswers[currentQuestionIndex] === index;
      html += `
        <button class="option-btn ${isSelected ? 'selected' : ''}" data-index="${index}">
          ${option}
        </button>
      `;
    });
    
    html += `</div>`;
    questionContainer.innerHTML = html;
    
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedOption = parseInt(btn.getAttribute('data-index'));
      });
    });
    
    prevBtn.style.display = currentQuestionIndex === 0 ? 'none' : 'block';
    nextBtn.style.display = currentQuestionIndex < currentTest.questions.length - 1 ? 'block' : 'none';
    submitBtn.style.display = currentQuestionIndex === currentTest.questions.length - 1 ? 'block' : 'none';
  }

  function finishTest() {
    let result = calculateResult();
    saveResult(result);
    showResultModal(result);
  }

  function calculateResult() {
    let result = {
      testName: currentTest.name,
      date: new Date().toLocaleDateString('ru-RU'),
      type: currentTest.type
    };
    
    if (currentTest.type === 'personality') {
      let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
      
      userAnswers.forEach((answerIndex, qIndex) => {
        const scoresToAdd = currentTest.questions[qIndex].scores;
        Object.keys(scoresToAdd).forEach(key => {
          if (answerIndex === 0) {
            scores[key] += scoresToAdd[key];
          } else {
            scores[key] += 10 - scoresToAdd[key];
          }
        });
      });
      
      result.personalityType = `${scores.E > scores.I ? 'E' : 'I'}${scores.S > scores.N ? 'S' : 'N'}${scores.T > scores.F ? 'T' : 'F'}${scores.J > scores.P ? 'J' : 'P'}`;
      result.score = Math.round((scores.E + scores.S + scores.T + scores.J) / 4);
      
    } else if (currentTest.type === 'emotional' || currentTest.type === 'stress') {
      let totalScore = 0;
      
      userAnswers.forEach((answerIndex, qIndex) => {
        totalScore += currentTest.questions[qIndex].scores[answerIndex];
      });
      
      result.score = Math.round((totalScore / (currentTest.questions.length * 10)) * 100);
      
    } else if (currentTest.type === 'motivation') {
      let motivationCounts = {};
      
      userAnswers.forEach((answerIndex, qIndex) => {
        const type = currentTest.questions[qIndex].types[answerIndex];
        motivationCounts[type] = (motivationCounts[type] || 0) + 1;
      });
      
      result.primaryMotivation = Object.entries(motivationCounts).sort((a, b) => b[1] - a[1])[0][0];
      result.score = Math.round((motivationCounts[result.primaryMotivation] / currentTest.questions.length) * 100);
    }
    
    return result;
  }

  function saveResult(result) {
    let savedResults = JSON.parse(localStorage.getItem('testResults') || '[]');
    savedResults.push(result);
    localStorage.setItem('testResults', JSON.stringify(savedResults));
    testResults = savedResults;
  }

  function showResultModal(result) {
    resultTestName.textContent = result.testName;
    resultDate.textContent = `Дата прохождения: ${result.date}`;
    
    let contentHTML = '';
    
    if (result.type === 'personality') {
      contentHTML = `
        <div class="result-score-display">
          <div class="result-score">${result.personalityType}</div>
          <div class="result-score-label">Ваш тип личности</div>
        </div>
        <div class="result-description">
          ${getPersonalityDescription(result.personalityType)}
        </div>
        <div class="result-recommendations">
          <h4>Рекомендации:</h4>
          <ul>
            ${getPersonalityRecommendations(result.personalityType)}
          </ul>
        </div>
      `;
    } else if (result.type === 'emotional') {
      const level = result.score >= 70 ? 'высокий' : result.score >= 50 ? 'средний' : 'низкий';
      contentHTML = `
        <div class="result-score-display">
          <div class="result-score">${result.score}%</div>
          <div class="result-score-label">Уровень эмоционального интеллекта</div>
        </div>
        <div class="result-description">
          ${getEmotionalDescription(result.score)}
        </div>
        <div class="result-recommendations">
          <h4>Рекомендации:</h4>
          <ul>
            ${getEmotionalRecommendations(result.score)}
          </ul>
        </div>
      `;
    } else if (result.type === 'stress') {
      const level = result.score >= 70 ? 'высокий' : result.score >= 50 ? 'средний' : 'низкий';
      contentHTML = `
        <div class="result-score-display">
          <div class="result-score">${result.score}%</div>
          <div class="result-score-label">Уровень стресса</div>
        </div>
        <div class="result-description">
          ${getStressDescription(result.score)}
        </div>
        <div class="result-recommendations">
          <h4>Рекомендации:</h4>
          <ul>
            ${getStressRecommendations(result.score)}
          </ul>
        </div>
      `;
    } else if (result.type === 'motivation') {
      contentHTML = `
        <div class="result-score-display">
          <div class="result-score">${getMotivationLabel(result.primaryMotivation)}</div>
          <div class="result-score-label">Ваша основная мотивация</div>
        </div>
        <div class="result-description">
          ${getMotivationDescription(result.primaryMotivation)}
        </div>
        <div class="result-recommendations">
          <h4>Рекомендации:</h4>
          <ul>
            ${getMotivationRecommendations(result.primaryMotivation)}
          </ul>
        </div>
      `;
    }
    
    resultContent.innerHTML = contentHTML;
    resultModal.style.display = 'flex';
  }

  function loadResults() {
    const resultsList = document.getElementById('resultsList');
    const savedResults = JSON.parse(localStorage.getItem('testResults') || '[]');
    
    if (savedResults.length === 0) {
      return;
    }
    
    resultsList.innerHTML = '';
    
    savedResults.reverse().forEach((result, index) => {
      const resultItem = document.createElement('div');
      resultItem.className = 'result-item';
      
      let scoreDisplay = '';
      if (result.type === 'personality') {
        scoreDisplay = result.personalityType;
      } else if (result.type === 'motivation') {
        scoreDisplay = getMotivationLabel(result.primaryMotivation);
      } else {
        scoreDisplay = `${result.score}%`;
      }
      
      resultItem.innerHTML = `
        <div class="result-item-header">
          <h3>${result.testName}</h3>
          <span class="result-item-date">${result.date}</span>
        </div>
        <div class="result-item-status">
          <strong>Результат:</strong> ${scoreDisplay}
        </div>
        <div class="result-item-actions">
          <button class="btn btn-secondary view-result-btn" data-index="${savedResults.length - 1 - index}">Просмотреть</button>
        </div>
      `;
      
      resultsList.appendChild(resultItem);
    });
    
    document.querySelectorAll('.view-result-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.getAttribute('data-index'));
        showResultModal(savedResults[index]);
      });
    });
  }

  function getPersonalityDescription(type) {
    const descriptions = {
      'ESTJ': 'Практичный организатор, ориентированный на факты и эффективность. Вы цените порядок, традиции и ясные правила.',
      'ENTJ': 'Стратегический лидер, который видит большие цели и эффективно организует ресурсы для их достижения.',
      'ESFJ': 'Заботливый организатор, который создает гармонию и помогает другим. Вы цените традиции и стабильность.',
      'ENFJ': 'Вдохновляющий лидер, который помогает другим раскрыть потенциал. Вы интуитивно понимаете людей.',
      'ISTJ': 'Ответственный и надежный человек, который ценит порядок и традиции. Вы практичны и методичны.',
      'INTJ': 'Стратегический мыслитель с ясным видением будущего. Вы независимы и ориентированы на результат.',
      'ISFJ': 'Преданный и заботливый человек, который помнит детали о других. Вы цените стабильность и гармонию.',
      'INFJ': 'Интуитивный идеалист с глубоким пониманием людей. Вы ищете смысл и помогаете другим расти.',
      'ESTP': 'Энергичный и практичный человек, который живет в настоящем моменте. Вы любите действие и новые впечатления.',
      'ENTP': 'Изобретательный и любознательный человек, который любит интеллектуальные вызовы и новые идеи.',
      'ESFP': 'Спонтанный и жизнерадостный человек, который любит развлекать других. Вы живете полной жизнью.',
      'ENFP': 'Энтузиаст с богатым воображением, который видит возможности везде. Вы вдохновляете других своим оптимизмом.',
      'ISTP': 'Практичный решатель проблем, который любит работать руками. Вы независимы и цените свободу.',
      'INTP': 'Логичный аналитик, который любит решать сложные задачи. Вы независимы и цените знания.',
      'ISFP': 'Чувствительный и творческий человек, который ценит красоту и гармонию. Вы живете в настоящем моменте.',
      'INFP': 'Идеалист с глубокими ценностями, который ищет смысл в жизни. Вы творчески и эмпатичны.'
    };
    return descriptions[type] || 'Уникальный тип личности с индивидуальными особенностями.';
  }

  function getEmotionalDescription(score) {
    if (score >= 70) {
      return 'У вас высокий уровень эмоционального интеллекта. Вы хорошо понимаете свои эмоции и эмоции других людей, умеете управлять ими и эффективно общаться.';
    } else if (score >= 50) {
      return 'У вас средний уровень эмоционального интеллекта. Вы в целом понимаете эмоции, но иногда сталкиваетесь с трудностями в управлении ими или понимании эмоций других.';
    } else {
      return 'У вас низкий уровень эмоционального интеллекта. Вам может быть сложно понимать и управлять эмоциями, как своими, так и других людей. Это нормально, и этот навык можно развивать.';
    }
  }

  function getStressDescription(score) {
    if (score >= 70) {
      return 'У вас высокий уровень стресса. Возможно, вы испытываете хроническое напряжение, что может негативно влиять на ваше здоровье и качество жизни. Рекомендуется обратить внимание на методы релаксации и, возможно, обратиться к специалисту.';
    } else if (score >= 50) {
      return 'У вас умеренный уровень стресса. Вы справляетесь с большинством ситуаций, но иногда чувствуете перегрузку. Важно находить время для отдыха и заботиться о своем ментальном здоровье.';
    } else {
      return 'У вас низкий уровень стресса. Вы хорошо справляетесь с жизненными вызовами и умеете поддерживать баланс. Продолжайте заботиться о своем ментальном здоровье.';
    }
  }

  function getMotivationDescription(type) {
    const descriptions = {
      'achievement': 'Вас мотивируют достижения и успех. Вы ставите цели и стремитесь их достичь, получая удовлетворение от результатов своей работы.',
      'growth': 'Вас мотивирует личностный рост и развитие. Вы любите учиться новому, расширять свои знания и навыки.',
      'security': 'Вас мотивирует стабильность и безопасность. Вы цените предсказуемость и надежность в жизни.',
      'altruism': 'Вас мотивирует возможность помогать другим. Вы получаете удовлетворение от того, что делаете мир лучше.',
      'recognition': 'Вас мотивирует признание и уважение со стороны других. Вы цените, когда ваши усилия замечают и ценят.',
      'autonomy': 'Вас мотивирует свобода и независимость. Вы предпочитаете работать самостоятельно и принимать свои решения.',
      'relationships': 'Вас мотивируют близкие отношения и эмоциональная связь с другими людьми.',
      'competition': 'Вас мотивирует соревнование и стремление быть лучшим.',
      'interest': 'Вас мотивирует интерес к самому процессу и увлекательность задач.',
      'responsibility': 'Вас мотивирует чувство ответственности перед другими людьми.',
      'respect': 'Вас мотивирует взаимное уважение и признание вашей компетентности.',
      'support': 'Вас мотивирует эмоциональная поддержка и забота о других.'
    };
    return descriptions[type] || 'У вас уникальная система мотивации.';
  }

  function getMotivationLabel(type) {
    const labels = {
      'achievement': 'Достижение целей',
      'growth': 'Личностный рост',
      'security': 'Стабильность',
      'altruism': 'Помощь другим',
      'recognition': 'Признание',
      'autonomy': 'Свобода',
      'relationships': 'Отношения',
      'competition': 'Конкуренция',
      'interest': 'Интерес',
      'responsibility': 'Ответственность',
      'respect': 'Уважение',
      'support': 'Поддержка'
    };
    return labels[type] || type;
  }

  function getPersonalityRecommendations(type) {
    return `
      <li>Используйте свои сильные стороны для достижения целей</li>
      <li>Развивайте осознанность своих слабых сторон</li>
      <li>Ищите окружение, которое ценит ваш тип личности</li>
    `;
  }

  function getEmotionalRecommendations(score) {
    if (score >= 70) {
      return `
        <li>Продолжайте развивать свои навыки эмпатии</li>
        <li>Делитесь своим опытом с другими</li>
        <li>Используйте свои способности для помощи другим</li>
      `;
    } else if (score >= 50) {
      return `
        <li>Практикуйте осознанность своих эмоций</li>
        <li>Развивайте навыки активного слушания</li>
        <li>Учитесь распознавать эмоции других людей</li>
      `;
    } else {
      return `
        <li>Начните вести дневник эмоций</li>
        <li>Практикуйте техники релаксации</li>
        <li>Рассмотрите возможность работы с психологом</li>
      `;
    }
  }

  function getStressRecommendations(score) {
    if (score >= 70) {
      return `
        <li>Обратитесь к специалисту (психологу или психотерапевту)</li>
        <li>Внедрите регулярные практики релаксации</li>
        <li>Пересмотрите свой режим сна и питания</li>
        <li>Научитесь говорить "нет" и устанавливать границы</li>
      `;
    } else if (score >= 50) {
      return `
        <li>Выделяйте время для отдыха и хобби</li>
        <li>Практикуйте дыхательные упражнения</li>
        <li>Занимайтесь физической активностью</li>
        <li>Общайтесь с близкими людьми</li>
      `;
    } else {
      return `
        <li>Поддерживайте здоровый баланс работы и отдыха</li>
        <li>Продолжайте заботиться о своем ментальном здоровье</li>
        <li>Делитесь своими знаниями с другими</li>
      `;
    }
  }

  function getMotivationRecommendations(type) {
    return `
      <li>Ищите деятельность, которая соответствует вашей мотивации</li>
      <li>Окружите себя людьми с похожими ценностями</li>
      <li>Ставьте цели, которые вдохновляют вас</li>
    `;
  }
});