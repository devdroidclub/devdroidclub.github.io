(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const escapeHTML = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const common = {
    audience: [
      {
        value: "clients",
        title: "Клиенты",
        note: "Люди снаружи компании, которые выбирают, покупают или пользуются продуктом.",
        level: "high"
      },
      {
        value: "employees",
        title: "Сотрудники",
        note: "Команда, которая выполняет процесс или принимает решения внутри компании.",
        level: "high"
      },
      {
        value: "partners",
        title: "Партнёры и поставщики",
        note: "Внешние участники, которые обмениваются данными, заявками или документами.",
        level: "medium"
      },
      {
        value: "mixed",
        title: "Несколько групп",
        note: "У разных пользователей будут разные задачи и критерии результата.",
        level: "medium"
      },
      {
        value: "unknown",
        title: "Пока не определили",
        note: "Пользователь и владелец результата ещё не подтверждены.",
        level: "low"
      }
    ],
    evidence: [
      {
        value: "none",
        title: "Только гипотеза",
        note: "Есть идея, экспертный опыт или отдельный запрос от бизнеса.",
        level: "low"
      },
      {
        value: "observations",
        title: "Разговоры и наблюдения",
        note: "Знаем отдельные истории, но не видим полной картины.",
        level: "medium"
      },
      {
        value: "data",
        title: "Есть данные и цифры",
        note: "Можно проверить частоту, время, ошибки, спрос или другой измеримый сигнал.",
        level: "high"
      },
      {
        value: "prototype",
        title: "Прототип уже проверяли",
        note: "Есть первая версия, реакция пользователей или результаты теста.",
        level: "high"
      },
      {
        value: "operating",
        title: "Есть работающий продукт или процесс",
        note: "Результат можно наблюдать на реальных действиях, а не только в презентации.",
        level: "high"
      }
    ],
    constraint: [
      {
        value: "owner",
        title: "Нет владельца решения",
        note: "Непонятно, кто принимает финальное решение и отвечает за результат.",
        level: "low"
      },
      {
        value: "time",
        title: "Сроки",
        note: "Решение нужно получить к конкретной дате или событию.",
        level: "medium"
      },
      {
        value: "budget",
        title: "Бюджет",
        note: "Нельзя проверять все гипотезы параллельно или делать полную версию сразу.",
        level: "medium"
      },
      {
        value: "team",
        title: "Компетенции команды",
        note: "Пока не определено, какие роли нужны внутри и снаружи.",
        level: "medium"
      },
      {
        value: "systems",
        title: "Старые системы и данные",
        note: "Новые возможности зависят от текущей инфраструктуры и интеграций.",
        level: "medium"
      },
      {
        value: "adoption",
        title: "Принятие людьми",
        note: "Изменение может быть технически верным, но им будет сложно пользоваться.",
        level: "low"
      }
    ],
    uncertainty: [
      {
        value: "value",
        title: "Нужен ли вообще такой результат",
        note: "Самое дорогое заблуждение — строить решение для неподтверждённой потребности.",
        risk: "ценность решения для пользователя и бизнеса",
        check: "проверка спроса и текущего способа решать задачу"
      },
      {
        value: "behavior",
        title: "Как люди будут этим пользоваться",
        note: "Заявленная потребность может не превратиться в реальное поведение.",
        risk: "реальный пользовательский сценарий",
        check: "наблюдение или тест ключевого сценария"
      },
      {
        value: "scope",
        title: "Правильный объём первой версии",
        note: "Слишком широкий первый релиз увеличивает стоимость проверки.",
        risk: "границы первой версии",
        check: "согласование одного ключевого результата"
      },
      {
        value: "implementation",
        title: "Можно ли это реализовать надёжно",
        note: "Пока неизвестны данные, интеграции, нагрузка или ограничения текущей системы.",
        risk: "техническая реализуемость",
        check: "небольшое техническое доказательство до полной разработки"
      },
      {
        value: "adoption",
        title: "Примут ли изменение сотрудники",
        note: "Даже рабочий инструмент может не использоваться без изменения процесса.",
        risk: "принятие нового процесса",
        check: "пилот с реальной командой и владельцем процесса"
      },
      {
        value: "access",
        title: "Доступы, данные и правила",
        note: "Неясно, какие источники можно использовать и кто отвечает за их актуальность.",
        risk: "доступ к данным и правила работы",
        check: "карта источников, владельцев и ограничений"
      }
    ],
    failure: [
      {
        value: "demand",
        title: "Результат никому не нужен",
        note: "Команда сделала продукт, но задача не была достаточно важной.",
        action: "Поговорить с пятью реальными пользователями и проверить, как они решают задачу сейчас."
      },
      {
        value: "ownership",
        title: "Никто не принял ответственность",
        note: "Решения зависли между участниками, а результат остался без владельца.",
        action: "Назначить владельца продукта и зафиксировать правила принятия решений до выбора решения."
      },
      {
        value: "scope",
        title: "Проект расползся по объёму",
        note: "В первую версию добавили всё важное, но потеряли проверяемый результат.",
        action: "Выбрать один ключевой сценарий и отложить всё, без чего результат всё ещё можно измерить."
      },
      {
        value: "technology",
        title: "Технология или интеграции подвели",
        note: "Ограничения обнаружились после того, как основная разработка началась.",
        action: "Проверить самый рискованный технический участок отдельным коротким экспериментом."
      },
      {
        value: "content",
        title: "Контент оказался неготов",
        note: "Материалы были неполными, устаревшими или без ответственного.",
        action: "Провести инвентаризацию материалов и назначить владельца каждого источника."
      },
      {
        value: "adoption",
        title: "Люди продолжили работать по-старому",
        note: "Новый продукт оказался рядом с процессом, а не внутри него.",
        action: "Проверить изменение на реальной команде до масштабирования."
      }
    ]
  };

  const scenarios = {
    launch: {
      code: "P—01",
      index: "01",
      eyebrow: "Запуск",
      title: "Новый продукт",
      description: "Сайт, сервис, кабинет или внутренний инструмент, которого пока нет.",
      icon: "i-idea",
      goalPlaceholder: "Например: запустить онлайн-запись так, чтобы клиент не звонил администратору.",
      state: [
        {
          value: "idea",
          title: "Есть идея или запрос",
          note: "Проблема понятна не до конца, решения пока нет.",
          level: "low"
        },
        {
          value: "research",
          title: "Провели исследование",
          note: "Есть описание пользователей, проблемы или рыночного контекста.",
          level: "medium"
        },
        {
          value: "brief",
          title: "Есть бриф или техническое задание",
          note: "Функции и объём зафиксированы, но могут содержать непроверенные решения.",
          level: "medium"
        },
        {
          value: "prototype",
          title: "Есть прототип или дизайн",
          note: "Основные экраны уже нарисованы и требуют проверки.",
          level: "high"
        },
        {
          value: "ready",
          title: "Можно переходить к реализации",
          note: "Есть команда, содержание и техническое направление.",
          level: "high"
        }
      ],
      questions: [
        "Кто сегодня решает похожую задачу и каким способом?",
        "Какой минимальный результат докажет, что продукт нужен?",
        "Что войдёт в первую версию, а что сознательно останется снаружи?",
        "Кто владеет продуктом, содержанием и критериями приёмки?",
        "Какое действие пользователя станет главным сигналом ценности?"
      ],
      format: "Короткий продуктовый спринт",
      formatText: "Сначала определить ключевой сценарий и проверить его до полной разработки.",
      deliverables: ["карта пользователей и текущего процесса", "границы первой версии", "проверяемый критерий результата"],
      caseHref: "../cases/vokrug-doma/",
      caseLabel: "Кейс «Вокруг Дома»",
      articleHref: "../journal/prototype-to-product/",
      articleLabel: "Статья: когда прототип пора превращать в продукт"
    },
    evolve: {
      code: "P—02",
      index: "02",
      eyebrow: "Развитие",
      title: "Существующий продукт",
      description: "Сайт или цифровой продукт работает, но не даёт нужного результата.",
      icon: "i-system",
      goalPlaceholder: "Например: сократить путь до заявки, чтобы посетитель не уходил на втором экране.",
      state: [
        {
          value: "live",
          title: "Продукт работает",
          note: "Есть реальные пользователи и текущий набор функций.",
          level: "high"
        },
        {
          value: "relaunch",
          title: "Хотим обновить сайт или интерфейс",
          note: "Есть ощущение, что текущий опыт устарел или плохо продаёт.",
          level: "medium"
        },
        {
          value: "fragmented",
          title: "Есть несколько несвязанных систем",
          note: "Пользователи и команда переходят между разными инструментами.",
          level: "medium"
        },
        {
          value: "limits",
          title: "Накопились технические ограничения",
          note: "Продукт работает, но каждое изменение становится дороже.",
          level: "medium"
        },
        {
          value: "unclear",
          title: "Есть проблема, но не её причина",
          note: "Известно, что результат недостаточен, но источник потерь не локализован.",
          level: "low"
        }
      ],
      questions: [
        "В каком месте пользовательского пути теряется главный результат?",
        "Что подтверждает проблему: аналитика, обращения, интервью или только ощущение?",
        "Какую часть продукта достаточно улучшить, не перестраивая всё?",
        "Кто принимает решение о приоритете изменений?",
        "Какое изменение должно дать эффект уже в следующем релизе?"
      ],
      format: "Продуктовая диагностика",
      formatText: "Сначала отделить продуктовую проблему от технической и выбрать изменения с наибольшим эффектом.",
      deliverables: ["карта текущего пути", "список причин потерь", "приоритетный план улучшений"],
      caseHref: "../cases/arena/",
      caseLabel: "Кейс Arena Солнцево",
      articleHref: "../journal/prototype-to-product/",
      articleLabel: "Статья: что продукт должен выдержать после прототипа"
    },
    automation: {
      code: "P—03",
      index: "03",
      eyebrow: "Автоматизация",
      title: "ИИ и процессы",
      description: "Нужно сократить ручную работу, ошибки или время ответа.",
      icon: "i-ai",
      goalPlaceholder: "Например: ускорить обработку заявок, сохранив проверку результата человеком.",
      state: [
        {
          value: "manual",
          title: "Процесс делается вручную",
          note: "Сотрудники повторяют одинаковые действия или переносят данные.",
          level: "high"
        },
        {
          value: "documents",
          title: "Данные живут в таблицах и документах",
          note: "Информация есть, но её сложно собирать и проверять.",
          level: "medium"
        },
        {
          value: "pilot",
          title: "Есть пилот или прототип",
          note: "Отдельный сценарий уже проверялся на ограниченных данных.",
          level: "high"
        },
        {
          value: "fragmented",
          title: "Есть несколько несвязанных сервисов",
          note: "Работа распределена между API, CRM, таблицами и мессенджерами.",
          level: "medium"
        },
        {
          value: "ai_interest",
          title: "Хотим ИИ, но не выбрали задачу",
          note: "Пока есть интерес к технологии, а не подтверждённая рабочая задача.",
          level: "low"
        }
      ],
      questions: [
        "Как часто выполняется процесс и сколько времени он занимает сейчас?",
        "Где именно человек проверяет результат или принимает нестандартное решение?",
        "Какие ошибки уже происходят и какова цена каждой?",
        "Какие системы, данные и доступы участвуют в процессе?",
        "Что должен сделать инструмент, если уверенности в ответе недостаточно?"
      ],
      format: "Пилот автоматизации",
      formatText: "Сначала описать процесс и проверить один ограниченный сценарий на реальных данных.",
      deliverables: ["карта процесса и исключений", "расчёт объёма ручной работы", "прототип с проверкой качества"],
      caseHref: "../cases/",
      caseLabel: "Все кейсы DDC",
      articleHref: "../journal/first-ai-workflow/",
      articleLabel: "Статья: с чего начать первый проект с ИИ"
    },
    knowledge: {
      code: "P—04",
      index: "04",
      eyebrow: "Знания",
      title: "База знаний или книга",
      description: "Сложные знания должны стать понятными и доступными нужным людям.",
      icon: "i-book",
      goalPlaceholder: "Например: собрать знания для сотрудников так, чтобы ответ находился за пару минут.",
      state: [
        {
          value: "people",
          title: "Знания живут в людях и файлах",
          note: "Информацию приходится искать через коллег и переписку.",
          level: "low"
        },
        {
          value: "outdated",
          title: "Есть база или книга, но она устарела",
          note: "Материалы существуют, но потеряли доверие пользователей.",
          level: "medium"
        },
        {
          value: "no_owner",
          title: "Материалы есть, но нет владельца",
          note: "Никто не отвечает за актуальность и структуру.",
          level: "medium"
        },
        {
          value: "sources",
          title: "Много источников и документов",
          note: "Информация распределена, повторяется и противоречит друг другу.",
          level: "medium"
        },
        {
          value: "scratch",
          title: "Нужно создать с нуля",
          note: "Есть экспертиза, но нет готовой структуры и материалов.",
          level: "medium"
        }
      ],
      questions: [
        "Какие вопросы пользователи задают чаще всего и где ищут ответ сейчас?",
        "Кто владеет истинностью каждого источника?",
        "Как продукт поступит, если данных недостаточно или источник устарел?",
        "Кому какие знания доступны и кто проверяет права?",
        "Какие материалы должны появиться в первую очередь?"
      ],
      format: "Исследование знаний",
      formatText: "Сначала собрать реальные вопросы, источники и правила ответа, затем проектировать продукт.",
      deliverables: ["карта вопросов и источников", "структура знаний", "правила качества и обновления"],
      caseHref: "../cases/tlk/",
      caseLabel: "Кейс ТЛК / PacificLog",
      articleHref: "../journal/knowledge-base/",
      articleLabel: "Статья: что делает базу знаний полезной"
    }
  };

  const questions = [
    {
      key: "audience",
      eyebrow: "Пользователь",
      title: "Чей результат меняется сильнее всего?",
      hint: "Продукт для всех обычно означает, что главный пользователь ещё не выбран.",
      options: common.audience
    },
    {
      key: "state",
      eyebrow: "Текущая точка",
      title: "Что уже существует?",
      hint: "Важно не количество материалов, а решения, на которые уже можно опираться."
    },
    {
      key: "evidence",
      eyebrow: "Основания",
      title: "На чём сейчас держится ваше представление о задаче?",
      hint: "Отделите реальные наблюдения от уверенности команды.",
      options: common.evidence
    },
    {
      key: "constraint",
      eyebrow: "Ограничение",
      title: "Что сильнее ограничивает следующий шаг?",
      hint: "Ограничение помогает выбрать формат работы, а не просто уменьшить замысел.",
      options: common.constraint
    },
    {
      key: "uncertainty",
      eyebrow: "Неизвестное",
      title: "Что дороже всего ошибочно предположить?",
      hint: "Первым нужно проверять то, что способно изменить всё решение.",
      options: common.uncertainty
    },
    {
      key: "failure",
      eyebrow: "Что может пойти не так",
      title: "Проект не дал результата. Что вероятнее всего произошло?",
      hint: "Это не прогноз. Так проект заранее находит слабое место и защищает его.",
      options: common.failure
    }
  ];

  const state = {
    scenarioId: null,
    step: 0,
    answers: {},
    result: null,
    returnToResult: false
  };

  const scenarioGrid = $("#scenarioGrid");
  const scenarioStep = $("#scenarioStep");
  const questionStep = $("#questionStep");
  const reviewStep = $("#reviewStep");
  const reviewTitle = $("#reviewTitle");
  const reviewList = $("#reviewList");
  const reviewBackButton = $("#reviewBackButton");
  const reviewResultButton = $("#reviewResultButton");
  const resultStep = $("#resultStep");
  const toolShell = $(".tool-shell");
  const questionTitle = $("#questionTitle");
  const questionEyebrow = $("#questionEyebrow");
  const questionHint = $("#questionHint");
  const questionCounter = $("#questionCounter");
  const goalForm = $("#goalForm");
  const goalLabel = $("#goalLabel");
  const goalInput = $("#goalInput");
  const goalCount = $("#goalCount");
  const choiceList = $("#choiceList");
  const choiceContinueWrap = $("#choiceContinueWrap");
  const choiceContinue = $("#choiceContinue");
  const backButton = $("#backButton");
  const progressLabel = $("#progressLabel");
  const progressValue = $("#progressValue");
  const progressTrack = $(".progress-track");
  const progressFill = $("#progressFill");
  const liveEmpty = $("#liveEmpty");
  const liveContent = $("#liveContent");
  const liveScenario = $("#liveScenario");
  const liveGoal = $("#liveGoal");
  const liveAudience = $("#liveAudience");
  const liveState = $("#liveState");
  const liveConfidence = $("#liveConfidence");
  const projectCode = $("#projectCode");
  const resultDocument = $("#resultDocument");
  const editAnswersButton = $("#editAnswersButton");
  const restartButton = $("#restartButton");
  const handoffForm = $("#handoffForm");
  const handoffStatus = $("#handoffStatus");
  const handoffSubmit = $("#handoffSubmit");
  const handoffSuccess = $("#handoffSuccess");
  const handoffSummary = $("#handoffSummary");
  const handoffScenario = $("#handoffScenario");
  const handoffPageUrl = $("#handoffPageUrl");
  const examplePlan = $("#examplePlan");
  const exampleOpen = $("#exampleOpen");
  const exampleClose = $("#exampleClose");

  function icon(name) {
    return `<svg class="scenario-icon" aria-hidden="true"><use href="../assets/ddc-icons.svg#${name}"></use></svg>`;
  }

  function currentScenario() {
    return scenarios[state.scenarioId];
  }

  function scrollBehavior() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }

  function openExamplePlan() {
    if (!examplePlan || !exampleOpen) return;
    examplePlan.hidden = false;
    exampleOpen.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      examplePlan.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      $("#examplePlanTitle")?.focus({ preventScroll: true });
    });
  }

  function closeExamplePlan() {
    if (!examplePlan || !exampleOpen) return;
    examplePlan.hidden = true;
    exampleOpen.setAttribute("aria-expanded", "false");
    exampleOpen.focus({ preventScroll: true });
    exampleOpen.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
  }

  function optionFor(key, value) {
    const question = questions.find((item) => item.key === key);
    const options = key === "state" ? currentScenario().state : question.options;
    return options.find((item) => item.value === value);
  }

  function hasPunctuation(value) {
    return /[.!?]$/.test(value.trim());
  }

  function normalizedGoal() {
    const value = String(state.answers.goal || "").trim();
    if (!value) return "Результат пока не сформулирован.";
    return hasPunctuation(value) ? value : `${value}.`;
  }

  function setProgress(step, label, value) {
    const progress = Math.max(0, Math.min(7, step));
    progressLabel.textContent = label;
    progressValue.textContent = value;
    progressTrack.setAttribute("aria-valuenow", String(progress));
    progressFill.style.transform = `scaleX(${progress / 7})`;
  }

  function renderScenarios() {
    scenarioGrid.innerHTML = Object.entries(scenarios).map(([id, scenario]) => `
      <button class="scenario-card" type="button" data-scenario="${id}">
        <span class="scenario-top">
          <span class="scenario-index">${scenario.index} / ${escapeHTML(scenario.eyebrow)}</span>
          ${icon(scenario.icon)}
        </span>
        <span>
          <span class="scenario-title">${escapeHTML(scenario.title)}</span>
          <p>${escapeHTML(scenario.description)}</p>
        </span>
        <span class="scenario-arrow" aria-hidden="true">↗</span>
      </button>
    `).join("");

    $$(".scenario-card", scenarioGrid).forEach((button) => {
      button.addEventListener("click", () => {
        startScenario(button.dataset.scenario);
      });
    });
  }

  function startScenario(id) {
    state.scenarioId = id;
    state.step = 0;
    state.answers = {};
    state.result = null;
    state.returnToResult = false;
    scenarioStep.hidden = true;
    reviewStep.hidden = true;
    resultStep.hidden = true;
    questionStep.hidden = false;
    toolShell.classList.remove("is-result");
    projectCode.textContent = currentScenario().code;
    renderLiveProject();
    renderQuestion();
  }

  function showScenarioStep() {
    state.scenarioId = null;
    state.step = 0;
    state.answers = {};
    state.result = null;
    state.returnToResult = false;
    scenarioStep.hidden = false;
    questionStep.hidden = true;
    reviewStep.hidden = true;
    resultStep.hidden = true;
    toolShell.classList.remove("is-result");
    liveEmpty.hidden = false;
    liveContent.hidden = true;
    projectCode.textContent = "P—00";
    setProgress(0, "Выберите ситуацию", "Старт");
    requestAnimationFrame(() => $(".scenario-card", scenarioGrid)?.focus({ preventScroll: true }));
    $("#project").scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }

  function scrollToQuestionStart() {
    const siteHeader = $(".site-header");
    const progress = $(".progress");
    if (!questionStep || !siteHeader) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stickyProgress = window.matchMedia("(max-width: 900px)").matches ? progress?.offsetHeight || 0 : 0;
    const target = window.scrollY + questionStep.getBoundingClientRect().top - siteHeader.offsetHeight - stickyProgress - 12;
    window.scrollTo({
      top: Math.max(0, target),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  }

  function renderQuestion() {
    const scenario = currentScenario();
    const item = state.step === 0 ? null : questions[state.step - 1];
    reviewStep.hidden = true;
    questionStep.hidden = false;
    questionStep.classList.remove("step-enter");
    void questionStep.offsetWidth;
    questionStep.classList.add("step-enter");

    questionCounter.textContent = `${String(state.step + 1).padStart(2, "0")} / 07`;
    setProgress(state.step + 1, scenario.title, `Вопрос ${state.step + 1} из 7`);

    if (state.step === 0) {
      const isExistingProduct = scenario === scenarios.evolve;
      questionEyebrow.textContent = isExistingProduct ? "Формулировка задачи" : "Результат";
      questionTitle.textContent = isExistingProduct
        ? "Что хотите изменить и как поймёте, что стало лучше?"
        : "Что должно измениться?";
      questionHint.textContent = isExistingProduct
        ? "Например: посетителю должно стать проще выбрать занятие и отправить заявку с телефона. Если пока знаете только проблему, опишите её своими словами."
        : "Опишите результат для пользователя или бизнеса. Не список функций и не выбранную технологию.";
      goalLabel.textContent = isExistingProduct
        ? "Формулировка задачи"
        : "Опишите результат одним предложением";
      choiceList.hidden = true;
      choiceContinueWrap.hidden = true;
      goalForm.hidden = false;
      goalInput.placeholder = scenario.goalPlaceholder;
      goalInput.value = state.answers.goal || "";
      updateGoalCount();
      requestAnimationFrame(() => {
        scrollToQuestionStart();
        goalInput.focus({ preventScroll: true });
      });
      return;
    }

    goalForm.hidden = true;
    choiceList.hidden = false;
    questionEyebrow.textContent = item.eyebrow;
    questionTitle.textContent = item.title;
    questionHint.textContent = item.hint;
    const options = item.key === "state" ? scenario.state : item.options;
    choiceList.innerHTML = options.map((option) => `
      <label class="choice-card${state.answers[item.key] === option.value ? " is-selected" : ""}">
        <input type="radio" name="${item.key}" value="${option.value}" ${state.answers[item.key] === option.value ? "checked" : ""}>
        <span class="choice-marker" aria-hidden="true"></span>
        <span class="choice-title">${escapeHTML(option.title)}</span>
        <span class="choice-note">${escapeHTML(option.note)}</span>
      </label>
    `).join("");

    $$('input[type="radio"]', choiceList).forEach((input) => {
      input.addEventListener("change", () => {
        state.answers[item.key] = input.value;
        $$(".choice-card", choiceList).forEach((card) => card.classList.toggle("is-selected", card.contains(input)));
        choiceContinueWrap.hidden = false;
        renderLiveProject();
      });
    });
    choiceContinueWrap.hidden = !state.answers[item.key];

    requestAnimationFrame(() => {
      scrollToQuestionStart();
      questionTitle.focus({ preventScroll: true });
    });
  }

  function answerLabel(step) {
    if (step === 0) return state.answers.goal || "Результат не указан";
    const question = questions[step - 1];
    if (question.key === "state") {
      return optionFor("state", state.answers.state)?.title || "Не указано";
    }
    return optionFor(question.key, state.answers[question.key])?.title || "Не указано";
  }

  function renderReview() {
    const labels = [
      currentScenario() === scenarios.evolve ? "Формулировка задачи" : "Результат",
      "Пользователь",
      "Что уже есть",
      "На чём основано",
      "Ограничение",
      "Что важно уточнить",
      "ГЛАВНЫЙ РИСК"
    ];
    reviewList.innerHTML = labels.map((label, step) => `
      <button class="review-item" type="button" data-edit-step="${step}">
        <span>${escapeHTML(label)}</span>
        <strong>${escapeHTML(answerLabel(step))}</strong>
        <span aria-hidden="true">↗</span>
      </button>
    `).join("");
    $$(".review-item", reviewList).forEach((button) => {
      button.addEventListener("click", () => editAnswer(Number(button.dataset.editStep)));
    });
    resultStep.hidden = true;
    questionStep.hidden = true;
    scenarioStep.hidden = true;
    reviewStep.hidden = false;
    toolShell.classList.add("is-result");
    setProgress(7, "Проверка ответов", "Можно уточнить");
    reviewStep.focus({ preventScroll: true });
    reviewStep.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }

  function editAnswer(step) {
    state.returnToResult = true;
    state.step = step;
    reviewStep.hidden = true;
    resultStep.hidden = true;
    questionStep.hidden = false;
    toolShell.classList.remove("is-result");
    renderQuestion();
  }

  function nextQuestion() {
    if (state.returnToResult) {
      state.returnToResult = false;
      renderResult();
      return;
    }
    if (state.step < questions.length) {
      state.step += 1;
      renderQuestion();
      return;
    }
    renderResult();
  }

  function previousQuestion() {
    if (state.returnToResult) {
      state.returnToResult = false;
      renderResult();
      return;
    }
    if (state.step === 0) {
      showScenarioStep();
      return;
    }
    state.step -= 1;
    renderQuestion();
  }

  function updateGoalCount() {
    goalCount.textContent = String(goalInput.value.length);
  }

  function confidenceRows() {
    const scenario = currentScenario();
    const audience = optionFor("audience", state.answers.audience);
    const projectState = optionFor("state", state.answers.state);
    const evidence = optionFor("evidence", state.answers.evidence);
    const constraint = optionFor("constraint", state.answers.constraint);
    const goal = String(state.answers.goal || "").trim();
    const goalLabel = scenario === scenarios.evolve ? "Формулировка" : "Результат";
    const audienceStatus = {
      clients: "Выбран",
      employees: "Выбран",
      partners: "Уточнить",
      mixed: "Несколько групп",
      unknown: "Не определён"
    };
    const evidenceStatus = {
      none: "Предположение",
      observations: "Частично",
      data: "Есть данные",
      prototype: "Проверено",
      operating: "Работает"
    };
    return [
      {
        label: goalLabel,
        level: goal ? "high" : "low",
        status: goal ? "Записан" : "Пока не указан"
      },
      {
        label: "Пользователь",
        level: audience?.level || "low",
        status: audienceStatus[state.answers.audience] || "Пока не выбран"
      },
      {
        label: "Что уже есть",
        level: projectState?.level || "low",
        status:
          projectState?.level === "high"
            ? "Понятно"
            : projectState?.level === "medium"
              ? "Нужно уточнить"
              : "Пока не ясно"
      },
      {
        label: "На чём основано",
        level: evidence?.level || "low",
        status: evidenceStatus[state.answers.evidence] || "Пока не указано"
      },
      {
        label: "Что мешает старту",
        level: constraint?.level || "low",
        status:
          state.answers.constraint === "owner"
            ? "Нет ответственного"
            : state.answers.constraint === "adoption"
              ? "Зависит от людей"
              : constraint
                ? "Ограничение понятно"
                : "Пока не ясно"
      },
      {
        label: "Тип проекта",
        level: scenario ? "high" : "low",
        status: scenario ? "Выбран" : "Не выбран"
      }
    ];
  }

  function renderLiveProject() {
    const scenario = currentScenario();
    if (!scenario) return;
    liveEmpty.hidden = true;
    liveContent.hidden = false;
    projectCode.textContent = scenario.code;
    liveScenario.textContent = scenario.title;
    liveScenario.classList.remove("is-pending");

    const fields = [
      [liveGoal, state.answers.goal, "Результат пока не сформулирован"],
      [liveAudience, optionFor("audience", state.answers.audience)?.title, "Пользователь не выбран"],
      [liveState, optionFor("state", state.answers.state)?.title, "Текущая точка не указана"]
    ];

    fields.forEach(([element, value, pending]) => {
      element.textContent = value || pending;
      element.classList.toggle("is-pending", !value);
    });

    liveConfidence.innerHTML = confidenceRows().map((row) => `
      <div class="confidence-row" data-level="${row.level}">
        <span>${escapeHTML(row.label)}</span>
        <span class="confidence-meter" aria-hidden="true"><i></i></span>
        <b>${escapeHTML(row.status)}</b>
      </div>
    `).join("");
  }

  function recommendationFor(scenario) {
    if (scenario === scenarios.launch) {
      if (state.answers.state === "idea" || state.answers.evidence === "none") {
        return {
          title: "Проверить идею на одном сценарии",
          text: "Сначала проверить один важный пользовательский сценарий до полной разработки.",
          deliverables: ["описание пользователей и текущего процесса", "границы первой версии", "критерий результата"]
        };
      }
      if (state.answers.state === "brief") {
        return {
          title: "Проверка границ первой версии",
          text: "Проверить, какие решения в брифе подтверждены, а какие можно отложить без потери результата.",
          deliverables: ["проверка решений в брифе", "минимальный набор функций", "план первой версии"]
        };
      }
      if (state.answers.state === "prototype") {
        return {
          title: "Проверка прототипа",
          text: "Проверить ключевой сценарий на реальных пользователях и определить пробелы перед разработкой.",
          deliverables: ["план теста", "список проблемных мест", "решение о готовности к разработке"]
        };
      }
      return {
        title: "Проверить готовность к разработке",
        text: "Сверить содержание, решения, данные и зависимости перед началом основного этапа.",
        deliverables: ["список зависимостей", "критерии приёмки", "план запуска"]
      };
    }

    if (scenario === scenarios.evolve) {
      if (state.answers.state === "limits") {
        return {
          title: "Проверить техническую зависимость",
          text: "Выберите одну зависимость, которая сильнее всего тормозит изменение, воспроизведите блокер и проверьте, можно ли снять его небольшой доработкой.",
          reason: "Вы отметили технические ограничения как главный сигнал, поэтому сначала проверяется реализуемость изменения в текущей системе.",
          deliverables: ["доступ к текущей системе или её владельцу", "сценарий воспроизведения блокера", "критерий успешной технической проверки"],
          decision: "Следующий этап выбирается по результату проверки: доработка достаточна или требуется отдельное техническое изменение.",
          branches: []
        };
      }
      if (
        state.answers.state === "unclear" ||
        state.answers.state === "relaunch" ||
        state.answers.uncertainty === "behavior"
      ) {
        const overridesIntegration = state.answers.state === "fragmented";
        return {
          title: "Проверьте путь клиента на одной странице",
          text: "Выберите одну приоритетную услугу и пройдите путь клиента с телефона — от канала, по которому он узнаёт о сайте, до отправки заявки.",
          reason: `Вы отметили неясную причину проблемы, потребность в обновлении интерфейса или недостаток данных о реальном поведении. Сначала нужно увидеть путь целиком, а затем выбирать изменение.${overridesIntegration ? " Несвязанность систем проверяется после того, как станет ясно, где именно пользователь не получает результат." : ""}`,
          deliverables: [
            "канал привлечения и страница входа",
            "ответственный за сайт и согласование тестовой заявки",
            "доступ к аналитике или ручная фиксация пути",
            "содержание страницы и форма обращения"
          ],
          decision: "Первый вывод делается по наблюдению за путём. При ограниченном бюджете проверьте одну услугу и один источник трафика.",
          branches: [
            ["Мало целевых входов", "Проверить канал и страницу входа"],
            ["Не находят ответы", "Уточнить содержание"],
            ["Понимают предложение, но не могут обратиться", "Проверить форму и путь до неё"]
          ],
          manualAudit: true
        };
      }
      if (state.answers.state === "fragmented") {
        return {
          title: "Связать системы в один сценарий",
          text: "Определить, какие точки разных систем нужно соединить для одного пользовательского результата.",
          reason: "Вы отметили несколько несвязанных систем. Следующий шаг — проверить, где именно разрывается один пользовательский путь.",
          deliverables: ["схема систем и данных", "единый пользовательский сценарий", "план интеграции"],
          decision: "После проверки выберите одну связку, которая снимает разрыв без полной замены работающих систем.",
          branches: []
        };
      }
      return {
        title: "Найти точку потери по данным",
        text: "Проверить источники, страницы входа, переходы к форме и отправки, затем выбрать изменение с самым быстрым измеримым эффектом.",
        reason: "Для текущего продукта доступны данные и нет более сильного сигнала о техническом блокере или неизвестном пути клиента.",
        deliverables: ["источники и страницы входа", "переходы к форме и отправки", "критерий следующего релиза"],
        decision: "Приоритет получает изменение, которое влияет на измеряемый участок потери и может быть проверено в следующем релизе.",
        branches: []
      };
    }

    if (scenario === scenarios.automation) {
      if (state.answers.state === "ai_interest") {
        return {
          title: "Сначала выбрать задачу, потом инструмент",
          text: "Найти повторяемую задачу, где технология даёт измеримый эффект, а не начинать с выбора инструмента.",
          deliverables: ["список подходящих процессов", "частота и цена ошибки", "критерии выбора пилота"]
        };
      }
      if (state.answers.state === "pilot") {
        return {
          title: "Проверить пилот перед масштабированием",
          text: "Проверить качество, исключения и стоимость проверки до масштабирования пилота.",
          deliverables: ["список ошибок", "метрики пилота", "решение о расширении или остановке"]
        };
      }
      if (state.answers.state === "fragmented") {
        return {
          title: "Разобраться в процессе и интеграциях",
          text: "Соединить данные и шаги процесса до автоматизации отдельных участков.",
          deliverables: ["список источников", "схема обмена данными", "границы первого пилота"]
        };
      }
      return {
        title: "Запустить пилот одного процесса",
        text: "Проверить один сценарий на реальных данных. Результат обязательно проверяет человек.",
        deliverables: ["описание процесса и исключений", "прототип с проверкой качества", "ожидаемый эффект пилота"]
      };
    }

    if (state.answers.state === "outdated") {
      return {
        title: "Проверить, какие знания устарели",
        text: "Определить, какие материалы потеряли доверие и как восстановить правила их обновления.",
        deliverables: ["список устаревших источников", "правила обновления", "план редакционной работы"]
      };
    }
    if (state.answers.state === "scratch") {
      return {
        title: "Собрать первую версию базы знаний",
        text: "Собрать реальные вопросы и источники, затем определить минимальную полезную структуру продукта.",
        deliverables: ["список реальных вопросов", "структура первой версии", "план наполнения"]
      };
    }
    return {
      title: "Определить источники и правила ответа",
      text: "Сначала определить, откуда берутся знания, кто отвечает за их актуальность и как проверяется ответ.",
      deliverables: ["список источников и владельцев", "правила качества ответа", "границы первой версии"]
    };
  }

  function buildResult() {
    const scenario = currentScenario();
    const audience = optionFor("audience", state.answers.audience);
    const projectState = optionFor("state", state.answers.state);
    const evidence = optionFor("evidence", state.answers.evidence);
    const constraint = optionFor("constraint", state.answers.constraint);
    const uncertainty = optionFor("uncertainty", state.answers.uncertainty);
    const failure = optionFor("failure", state.answers.failure);
    const goal = normalizedGoal();
    const recommendation = recommendationFor(scenario);
    const recommendationReason =
      recommendation.reason ||
      "Первый шаг выбран по текущей формулировке задачи, выбранному сценарию и отмеченному ограничению.";
    const decisionCriterion =
      recommendation.decision ||
      "Следующий этап выбирается после проверки одного результата, который можно наблюдать или измерить.";

    const known = [
      `${scenario === scenarios.evolve ? "Формулировка задачи" : "Цель"}: ${goal}`,
      `Основная аудитория: ${audience.title.toLowerCase()}.`,
      `Текущая точка: ${projectState.title.toLowerCase()}.`
    ];
    if (evidence.value !== "none") known.push(`Есть опора: ${evidence.title.toLowerCase()}.`);

    const assumptions = [];
    if (evidence.level !== "high") {
      assumptions.push("Представление о задаче пока сильнее опирается на опыт команды, чем на наблюдаемое поведение пользователей.");
    }
    if (audience.value === "mixed") {
      assumptions.push("Несколько групп пользователей могут требовать разных сценариев и критериев результата.");
    }
    if (projectState.value === "brief") {
      assumptions.push("Готовый бриф фиксирует решения, которые ещё могут быть гипотезами.");
    }
    if (state.scenarioId === "automation") {
      assumptions.push("Автоматизация даст эффект, если процесс повторяется, имеет понятные правила и допускает проверку результата.");
    }
    if (state.scenarioId === "knowledge") {
      assumptions.push("База знаний будет полезной только при наличии актуальных источников и владельца их обновления.");
    }
    if (!assumptions.length) {
      assumptions.push("Даже при хорошей исходной базе первый запуск должен проверить один основной сценарий, а не весь задуманный объём.");
    }

    const unknowns = [
      `Нужно проверить ${uncertainty.risk}.`,
      `Следующий шаг зависит от ограничения «${constraint.title.toLowerCase()}».`,
      failure.action
    ];

    return {
      scenario,
      goal,
      audience,
      projectState,
      evidence,
      constraint,
      uncertainty,
      failure,
      recommended: recommendation.title,
      summary: `${goal} Основная аудитория — ${audience.title.toLowerCase()}. Сейчас: ${projectState.title.toLowerCase()}. Сильнее всего следующий шаг ограничивает «${constraint.title.toLowerCase()}».`,
      recommendationReason,
      known,
      assumptions,
      unknowns,
      questions: scenario.questions,
      preMortem: `Главный риск — ${failure.title.toLowerCase()}. ${failure.note}`,
      criticalAction: failure.action,
      formatText: recommendation.text,
      deliverables: recommendation.deliverables,
      decisionCriterion,
      branches: recommendation.branches || [],
      manualAudit: Boolean(recommendation.manualAudit),
      confidence: confidenceRows(),
      links: {
        caseHref: scenario.caseHref,
        caseLabel: scenario.caseLabel,
        articleHref: scenario.articleHref,
        articleLabel: scenario.articleLabel
      }
    };
  }

  function resultAsText(result) {
    return [
      `ПРЕДВАРИТЕЛЬНЫЙ ПЛАН ПРОЕКТА DDC / ${result.scenario.title}`,
      "",
      "ФОРМУЛИРОВКА ЗАДАЧИ",
      result.summary,
      "",
      "РЕКОМЕНДУЕМЫЙ СЛЕДУЮЩИЙ ШАГ",
      result.recommended,
      result.recommendationReason,
      "",
      "ЧТО СДЕЛАТЬ",
      result.formatText,
      "",
      "ЧТО ПОНАДОБИТСЯ",
      ...result.deliverables.map((item) => `— ${item}`),
      "",
      "ПО ЧЕМУ ПРИНЯТЬ РЕШЕНИЕ",
      result.decisionCriterion,
      ...(result.branches.length
        ? [
            "",
            "ВОЗМОЖНЫЕ РАЗВИЛКИ",
            ...result.branches.map(([condition, action]) => `— ${condition}: ${action}`)
          ]
        : []),
      "",
      "ЧТО УЖЕ ИЗВЕСТНО",
      ...result.known.map((item) => `— ${item}`),
      "",
      "ЧТО НУЖНО ПРОВЕРИТЬ",
      ...result.unknowns.map((item) => `— ${item}`),
      "",
      "ГЛАВНЫЙ РИСК",
      result.preMortem,
      `Первый шаг, чтобы снизить риск: ${result.criticalAction}`,
      "",
      "ЧТО ОБСУДИТЬ ДО СТАРТА",
      ...result.questions.map((question, index) => `${index + 1}. ${question}`),
      "",
      `Инструмент: https://devdroidclub.site/project/`
    ].join("\n");
  }

  function renderResult() {
    const result = buildResult();
    state.result = result;
    state.returnToResult = false;
    resultDocument.innerHTML = `
      <header class="print-header" aria-hidden="true">
        <img src="../assets/ddc-wordmark.svg" alt="" width="118" height="41">
        <span>Предварительный план проекта / DDC</span>
      </header>
      <header class="result-header">
        <div>
          <p class="eyebrow">${escapeHTML(result.scenario.eyebrow)} / предварительный план</p>
          <h3 id="resultTitle">${escapeHTML(result.scenario.title)}: следующий шаг</h3>
        </div>
        <div class="result-stamp">${escapeHTML(result.scenario.code)}<br>DDC<br>PROJECT</div>
      </header>

      <section class="result-summary">
        <p>${escapeHTML(result.summary)}</p>
      </section>

      <section class="result-section result-next">
        <div>
          <p class="eyebrow">Рекомендуемый следующий шаг</p>
          <h4>${escapeHTML(result.recommended)}</h4>
          <p class="result-reason">${escapeHTML(result.recommendationReason)}</p>
          <div class="result-decision-grid">
            <article class="result-action-block">
              <p class="eyebrow">Что сделать</p>
              <p>${escapeHTML(result.formatText)}</p>
            </article>
            <article>
              <p class="eyebrow">Что понадобится</p>
              <ul>${result.deliverables.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
            </article>
            <article>
              <p class="eyebrow">По чему принять решение</p>
              <p>${escapeHTML(result.decisionCriterion)}</p>
            </article>
          </div>
          ${result.branches.length ? `
            <div class="result-branches">
              ${result.branches.map(([condition, action]) => `
                <article>
                  <span>${escapeHTML(condition)}</span>
                  <strong>${escapeHTML(action)}</strong>
                </article>
              `).join("")}
            </div>
          ` : ""}
          <div class="result-next-actions no-print">
            <button class="primary-action" id="resultPrintTop" type="button">Сохранить в PDF <span aria-hidden="true">↗</span></button>
            <button class="secondary-action secondary-action--inverse" id="resultCopyTop" type="button">Скопировать</button>
            <button class="secondary-action secondary-action--inverse" id="resultEditTop" type="button">Изменить ответы</button>
            <p class="result-action-feedback" id="resultActionFeedback" role="status" aria-live="polite"></p>
          </div>
        </div>
      </section>

      <section class="result-section">
        <h4>Что уже известно</h4>
        <div class="result-section-content">
          <ul class="result-list">${result.known.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div>
      </section>

      <section class="result-section">
        <h4>Что пока предположение</h4>
        <div class="result-section-content">
          <ul class="result-list">${result.assumptions.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div>
      </section>

      <section class="result-section">
        <h4>Что нужно проверить</h4>
        <div class="result-section-content">
          <ul class="result-list">${result.unknowns.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div>
      </section>

      <section class="result-section">
        <h4>Главный риск</h4>
        <div class="result-section-content">
          <p>${escapeHTML(result.preMortem)}</p>
          <p><strong>Первый защитный шаг:</strong> ${escapeHTML(result.criticalAction)}</p>
        </div>
      </section>

      <section class="result-section">
        <h4>Что влияет на следующий шаг</h4>
        <div class="result-grid">
          ${result.confidence.map((row) => `
            <article>
              <strong>${escapeHTML(row.label)}</strong>
              <p>${escapeHTML(row.status)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="result-section">
        <h4>Что обсудить до старта</h4>
        <div class="result-section-content">
          <ul class="result-list result-question">${result.questions.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div>
      </section>

      <nav class="result-links" aria-label="Полезные материалы">
        <a href="${result.links.caseHref}">${escapeHTML(result.links.caseLabel)}</a>
        <a href="${result.links.articleHref}">${escapeHTML(result.links.articleLabel)}</a>
      </nav>
      <footer class="print-footer" aria-hidden="true">
        <span>DDC / Студия цифровых продуктов</span>
        <span>devdroidclub.site/project</span>
      </footer>
    `;

    $("#resultPrintTop").addEventListener("click", () => window.print());
    $("#resultCopyTop").addEventListener("click", () => copyResult($("#resultActionFeedback")));
    $("#resultEditTop").addEventListener("click", renderReview);
    scenarioStep.hidden = true;
    questionStep.hidden = true;
    reviewStep.hidden = true;
    resultStep.hidden = false;
    toolShell.classList.add("is-result");
    setProgress(7, "План проекта готов", "Готово");
    renderLiveProject();
    projectCode.textContent = result.scenario.code;
    handoffSummary.value = resultAsText(result);
    handoffScenario.value = result.scenario.title;
    handoffPageUrl.value = location.href;
    handoffForm.hidden = false;
    handoffSuccess.hidden = true;
    handoffStatus.textContent = "";
    resultStep.focus({ preventScroll: true });
    resultStep.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }

  function handleGoalSubmit(event) {
    event.preventDefault();
    const value = goalInput.value.trim();
    goalInput.setCustomValidity("");
    if (value.length < 12) {
      goalInput.setCustomValidity("Опишите желаемый результат чуть конкретнее — хотя бы одной короткой фразой.");
    }
    if (!goalForm.reportValidity()) return;
    state.answers.goal = value;
    renderLiveProject();
    nextQuestion();
  }

  async function handleHandoffSubmit(event) {
    event.preventDefault();
    handoffStatus.textContent = "";
    if (!handoffForm.checkValidity()) {
      handoffForm.reportValidity();
      handoffStatus.textContent = "Проверьте почту и подтвердите согласие.";
      return;
    }
    if (handoffForm.elements.botcheck.value) return;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    handoffForm.setAttribute("aria-busy", "true");
    handoffSubmit.disabled = true;
    handoffSubmit.textContent = "Отправляем…";

    try {
      const response = await fetch(handoffForm.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(handoffForm),
        signal: controller.signal
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.success !== true) {
        throw new Error("Не удалось отправить проект.");
      }
      handoffForm.hidden = true;
      handoffSuccess.hidden = false;
      handoffSuccess.focus({ preventScroll: true });
    } catch (error) {
      handoffStatus.textContent =
        error.name === "AbortError"
          ? "Сервер не ответил вовремя. Попробуйте ещё раз или напишите в Telegram."
          : "Не удалось отправить проект. Попробуйте ещё раз или напишите в Telegram.";
      handoffStatus.focus();
    } finally {
      window.clearTimeout(timeout);
      handoffForm.removeAttribute("aria-busy");
      handoffSubmit.disabled = false;
      handoffSubmit.textContent = "Отправить проект ↗";
    }
  }

  async function copyResult(feedback = $("#resultActionFeedback")) {
    if (!state.result) return;
    const text = resultAsText(state.result);
    try {
      await navigator.clipboard.writeText(text);
      if (feedback) feedback.textContent = "Текст проекта скопирован.";
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      if (feedback) feedback.textContent = "Текст проекта скопирован.";
    }
  }

  function returnToResult() {
    state.returnToResult = false;
    renderResult();
  }

  scenarioGrid.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    const cards = $$(".scenario-card", scenarioGrid);
    const current = document.activeElement;
    const index = cards.indexOf(current);
    if (index === -1) return;
    event.preventDefault();
    const direction = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1;
    cards[(index + direction + cards.length) % cards.length].focus();
  });

  goalInput.addEventListener("input", () => {
    goalInput.setCustomValidity("");
    updateGoalCount();
  });
  goalForm.addEventListener("submit", handleGoalSubmit);
  exampleOpen?.addEventListener("click", openExamplePlan);
  exampleClose?.addEventListener("click", closeExamplePlan);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && examplePlan && !examplePlan.hidden) closeExamplePlan();
  });
  backButton.addEventListener("click", previousQuestion);
  choiceContinue.addEventListener("click", nextQuestion);
  handoffForm.addEventListener("submit", handleHandoffSubmit);
  editAnswersButton.addEventListener("click", renderReview);
  restartButton.addEventListener("click", showScenarioStep);
  reviewBackButton.addEventListener("click", returnToResult);
  reviewResultButton.addEventListener("click", returnToResult);

  renderScenarios();
  setProgress(0, "Выберите ситуацию", "Старт");
  const requestedScenario = new URLSearchParams(location.search).get("scenario");
  if (requestedScenario && scenarios[requestedScenario]) {
    startScenario(requestedScenario);
  }
})();
