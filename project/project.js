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

  const scenarios = {
    launch: {
      title: "Запустить новый продукт",
      description: "Сайт, приложение или сервис с нуля.",
      icon: "i-idea",
      placeholder: "Хочу, чтобы гости бронировали столик без звонка.",
      question: "Что у вас уже есть?",
      options: [
        {
          label: "Пока только идея",
          title: "Проверьте идею на одном заказе или обращении",
          action: "Выберите того, кому хотите помочь. Попросите показать, как он решает эту задачу сегодня и что отнимает больше всего времени.",
          decision: "Что войдёт в первую версию?",
          reason: "Первые расходы зависят от того, какое действие продукт должен довести до конца. Это можно выяснить ещё до макетов.",
          routes: [
            {
              signal: "Человек уже тратит на это время",
              action: "Соберите самый короткий путь от запроса до результата. Его можно проверить вручную или на макете."
            },
            {
              signal: "Пример пока трудно вспомнить",
              action: "Поговорите с человеком, у которого задача возникла недавно. К списку функций можно вернуться после этого разговора."
            }
          ],
          prompt: "Как сегодня человек получает нужный результат?"
        },
        {
          label: "Есть описание или список функций",
          title: "Разложите список по одному сценарию",
          action: "Посмотрите на свой список и выделите то, без чего человек не сможет выполнить главную задачу. Остальное можно обсудить после первой проверки.",
          decision: "Что из списка действительно нужно к запуску?",
          reason: "Список функций задаёт объём разработки. Один законченный пример покажет, какие пункты нужны вместе.",
          routes: [
            {
              signal: "Без функции действие обрывается",
              action: "Включите её в первый макет и проверьте весь путь целиком."
            },
            {
              signal: "Результат достижим и без неё",
              action: "Отложите функцию. Запишите, при каком запросе стоит вернуться к ней."
            }
          ],
          prompt: "Какое действие первая версия должна довести до конца?"
        },
        {
          label: "Есть макет или прототип",
          title: "Дайте человеку задачу без подсказок",
          action: "Попросите будущего пользователя выполнить главное действие по макету. Посмотрите, где ему понадобится подсказка.",
          decision: "Готов ли макет к разработке?",
          reason: "Стоимость ошибки растёт, когда непонятный экран уже запрограммирован. Проход по макету покажет, где стоит внести правку.",
          routes: [
            {
              signal: "Человек справился сам",
              action: "Зафиксируйте пройденный путь как пример для разработки и приёмки."
            },
            {
              signal: "Понадобилось объяснение",
              action: "Измените подпись или шаг, где человек остановился, и повторите проверку."
            }
          ],
          prompt: "На каком шаге понадобилась помощь?"
        }
      ],
      fallback: {
        label: "Пока сложно сказать",
        action: "Вспомните один случай, когда вам самим или вашему клиенту не хватило нужного сервиса. С этого примера можно начать разговор.",
        title: "Восстановите последний такой случай",
        decision: "С какого примера начать работу над идеей?",
        reason: "Пример из жизни поможет увидеть, для кого нужен продукт и что он может изменить.",
        routes: [
          {
            signal: "Понятно, кто столкнулся с задачей",
            action: "Разберите с этим человеком последний случай и запишите желаемый результат."
          },
          {
            signal: "Пока есть только замысел",
            action: "Сформулируйте одно предположение о будущем пользователе и найдите, с кем его обсудить."
          }
        ],
        prompt: "Кому и в какой ситуации понадобился бы продукт?"
      },
      practice: "В прототипе «Вокруг Дома» мы связали выбор направления со следующим действием клиента — запросом расчёта. Этот путь можно пройти ещё на макете.",
      image: "vokrug-prototype.webp",
      caseHref: "../cases/vokrug-doma/", caseLabel: "Кейс «Вокруг Дома»",
      articleHref: "../journal/prototype-to-product/", articleLabel: "От прототипа к продукту"
    },
    evolve: {
      title: "Улучшить сайт или сервис",
      description: "Продукт уже работает, хочется что-то изменить.",
      icon: "i-system",
      placeholder: "Родители смотрят расписание на сайте, но для записи звонят.",
      question: "Что сейчас вызывает трудности?",
      options: [
        {
          label: "Клиентам трудно им пользоваться",
          title: "Посмотрите, где прерывается одно действие",
          action: "Попросите клиента выполнить привычное действие на сайте или в сервисе. Отметьте место, где он остановился или попросил помощи.",
          decision: "Где клиенту нужна помощь?",
          reason: "Одна заминка может выглядеть как проблема всего сайта. Место остановки подскажет, достаточно ли небольшой правки.",
          routes: [
            {
              signal: "Человек не понимает, что выбрать",
              action: "Уточните информацию в месте выбора и покажите ту же страницу следующему клиенту."
            },
            {
              signal: "Выбор понятен, действие срывается",
              action: "Повторите действие на том же устройстве. Проверьте форму, ошибку и подтверждение."
            }
          ],
          prompt: "Что человек хотел сделать и где остановился?"
        },
        {
          label: "Команде сложно вносить изменения",
          title: "Проследите одну задержавшуюся доработку",
          action: "Возьмите недавнюю доработку, которая затянулась. Вместе с командой найдите конкретный шаг, на котором возникла задержка.",
          decision: "Что задерживает изменения в продукте?",
          reason: "На вид одинаковые задержки требуют разной работы. История одной доработки поможет отличить ожидание решения от трудностей в коде.",
          routes: [
            {
              signal: "Время ушло на согласования",
              action: "Уточните, кто принимает решение и чего ему не хватало для ответа."
            },
            {
              signal: "Изменение упёрлось в систему",
              action: "Выделите проблемную зависимость и проверьте небольшое изменение отдельно."
            }
          ],
          prompt: "На каком шаге доработка ждала дольше всего?"
        },
        {
          label: "Нужна новая функция",
          title: "Разберите один запрос на функцию",
          action: "Возьмите один реальный запрос. Запишите, кто обратился, что хотел сделать и как справляется сегодня. Этот пример поможет выбрать объём доработки.",
          decision: "Стоит ли добавлять отдельную функцию?",
          reason: "За запросом на новую кнопку может стоять задача, для которой в продукте уже есть часть решения.",
          routes: [
            {
              signal: "Нужное действие уже возможно",
              action: "Попробуйте сделать существующий путь заметнее и проверьте его с автором запроса."
            },
            {
              signal: "Действие действительно отсутствует",
              action: "Нарисуйте минимальный сценарий и согласуйте, что пользователь получит в конце."
            }
          ],
          prompt: "Какой запрос клиента привёл к идее функции?"
        }
      ],
      fallback: {
        label: "Пока сложно сказать",
        action: "Возьмите одно недавнее обращение клиента или сотрудника. Вместе пройдите его путь в продукте и отметьте, что хотелось бы изменить.",
        title: "Начните с одного обращения",
        decision: "Как выбрать первое улучшение?",
        reason: "Реальное обращение даст команде точку отсчёта для обсуждения приоритетов.",
        routes: [
          {
            signal: "Трудность удалось повторить",
            action: "Зафиксируйте шаги и ожидаемый результат. Этого достаточно, чтобы обсудить конкретную правку."
          },
          {
            signal: "Путь проходит без затруднений",
            action: "Уточните условия у автора обращения — устройство, данные и момент возникновения проблемы."
          }
        ],
        prompt: "С каким обращением стоит разобраться первым?"
      },
      practice: "На сайте арены родитель выбирает направление, смотрит расписание и переходит к заявке. В кейсе видно, какие решения нужны на каждом из этих шагов.",
      image: "arena-schedule.webp",
      caseHref: "../cases/arena/", caseLabel: "Кейс Arena Солнцево",
      articleHref: "../journal/prototype-to-product/", articleLabel: "От прототипа к продукту"
    },
    automation: {
      title: "Сократить ручную работу",
      description: "Заявки, отчёты и другие повторяющиеся задачи.",
      icon: "i-ai",
      placeholder: "Каждую пятницу менеджер вручную собирает отчёт из трёх таблиц.",
      question: "Как вы решаете задачу сейчас?",
      options: [
        {
          label: "Делаем всё вручную",
          title: "Разберите одну обычную операцию",
          action: "Возьмите последнюю заявку, отчёт или другую типичную задачу. Запишите шаги сотрудника и отметьте, какой из них занимает больше всего времени.",
          decision: "Какой ручной шаг стоит автоматизировать?",
          reason: "Автоматизация окупается за счёт повторений. Сначала стоит увидеть, какие действия действительно повторяются одинаково.",
          routes: [
            {
              signal: "Шаг повторяется по одному правилу",
              action: "Попробуйте автоматизировать его на копии данных и сравните результат с ручным."
            },
            {
              signal: "Каждый раз требуется решение сотрудника",
              action: "Подготовьте для него данные или черновик. Оставьте окончательный выбор за человеком."
            }
          ],
          prompt: "Какой шаг сотрудник повторяет чаще всего?"
        },
        {
          label: "Переносим данные между сервисами",
          title: "Проследите путь одного заказа",
          action: "Выберите один заказ или документ. Отметьте, откуда сотрудник берёт данные, куда переносит их и какие поля вводит повторно.",
          decision: "Где данные достаточно ввести один раз?",
          reason: "Связывать системы целиком бывает избыточно. Одна запись покажет, какие поля можно переносить без повторного ввода.",
          routes: [
            {
              signal: "Данные копируют без изменений",
              action: "Выберите одну пару систем и проверьте передачу нужных полей на тестовой записи."
            },
            {
              signal: "Перед вводом данные исправляют",
              action: "Сначала запишите правила исправления и исключения. Они определят, что можно передавать автоматически."
            }
          ],
          prompt: "Какое поле и между какими системами переносят?"
        },
        {
          label: "Уже пробуем автоматизацию или ИИ",
          title: "Сравните пилот с привычным способом",
          action: "Возьмите выполненную вручную задачу и сравните с результатом автоматизации. Отметьте, что пришлось исправить и где нужна проверка человеком.",
          decision: "Можно ли расширять пилот?",
          reason: "Удачный пример показывает возможности инструмента. Для решения о расширении важны также ошибки и время на их исправление.",
          routes: [
            {
              signal: "Проверка результата занимает меньше времени",
              action: "Дайте команде ограниченную серию задач и зафиксируйте условия остановки."
            },
            {
              signal: "Исправления съедают выигрыш",
              action: "Сузьте задачу до одного надёжного действия и снова сравните полное время работы."
            }
          ],
          prompt: "Какое исправление приходится делать после инструмента?"
        }
      ],
      fallback: {
        label: "Пока сложно сказать",
        action: "Спросите коллегу, какую работу ему приходится повторять каждую неделю. Попросите показать один пример от начала до конца.",
        title: "Попросите показать обычный рабочий день",
        decision: "Где искать задачу для автоматизации?",
        reason: "Лучший исходный материал для обсуждения — операция, которую можно увидеть и повторить.",
        routes: [
          {
            signal: "Одна операция повторяется регулярно",
            action: "Посчитайте повторы за обычную неделю и время на один проход."
          },
          {
            signal: "Работа каждый раз разная",
            action: "Проверьте, повторяется ли хотя бы сбор данных перед основным решением."
          }
        ],
        prompt: "Какую операцию команда охотно перестала бы делать вручную?"
      },
      practice: "В Журнале DDC разбираем, как выбрать рабочую операцию для первого проекта с ИИ и проверить, какую часть можно поручить инструменту.",
      caseHref: "../cases/", caseLabel: "Кейсы DDC",
      articleHref: "../journal/first-ai-workflow/", articleLabel: "Первый проект с ИИ"
    },
    knowledge: {
      title: "Собрать знания в одном месте",
      description: "База знаний, инструкции или книга.",
      icon: "i-book",
      placeholder: "Новички каждый раз спрашивают у коллег, как оформить возврат.",
      question: "Где сейчас нужная информация?",
      options: [
        {
          label: "В основном у людей в голове",
          title: "Передайте один ответ новому сотруднику",
          action: "Возьмите один вопрос, с которым постоянно идут к коллеге. Запишите его объяснение и дайте другому человеку попробовать инструкцию.",
          decision: "Как превратить опыт коллеги в инструкцию?",
          reason: "Хорошее объяснение можно проверить в деле: сумеет ли другой человек выполнить задачу самостоятельно?",
          routes: [
            {
              signal: "По записи удаётся выполнить задачу",
              action: "Возьмите этот формат за образец и выберите следующий частый вопрос."
            },
            {
              signal: "Без автора остаются догадки",
              action: "Добавьте пример именно в том месте, где потребовалась помощь."
            }
          ],
          prompt: "Какой вопрос чаще всего задают одному и тому же коллеге?"
        },
        {
          label: "В разных файлах и переписке",
          title: "Сверьте источники на одном вопросе",
          action: "Выберите частый вопрос. Найдите файлы и сообщения, которые помогают ответить, и попросите знающего коллегу проверить ответ.",
          decision: "Какой источник считать рабочим?",
          reason: "Поиск по всем файлам может вернуть несколько разных ответов. Один вопрос поможет определить, какой материал актуален и кто это знает.",
          routes: [
            {
              signal: "Есть один актуальный ответ",
              action: "Опубликуйте его вместе с источником и именем человека, который отвечает за обновление."
            },
            {
              signal: "Материалы противоречат друг другу",
              action: "Согласуйте действующее правило с владельцем процесса до переноса материалов."
            }
          ],
          prompt: "Какие материалы дают разные ответы на один вопрос?"
        },
        {
          label: "Есть база или книга, её нужно обновить",
          title: "Пройдите одну инструкцию вместе с читателем",
          action: "Откройте инструкцию, которой люди пользуются чаще всего. Пройдите её вместе с читателем и отметьте, где описание расходится с практикой.",
          decision: "Что в базе знаний обновить первым?",
          reason: "Чаще всего стоит начать с текста, по которому люди действуют сегодня. Ошибка в нём сразу влияет на работу.",
          routes: [
            {
              signal: "Порядок действий изменился",
              action: "Перепишите затронутый шаг, укажите владельца и дату следующей проверки."
            },
            {
              signal: "Текст верен, но его не находят",
              action: "Используйте слова читателя в названии и проверьте поиск по его запросу."
            }
          ],
          prompt: "Какую инструкцию пришлось недавно объяснять отдельно?"
        }
      ],
      fallback: {
        label: "Пока сложно сказать",
        action: "Попросите будущего читателя назвать вопрос, ответ на который недавно пришлось искать. По этому примеру будет проще выбрать первые материалы.",
        title: "Возьмите вопрос, на который искали ответ вчера",
        decision: "Как выбрать тему первой главы?",
        reason: "Вопрос читателя помогает определить и границы материала, и способ проверить его полезность.",
        routes: [
          {
            signal: "Ответ уже где-то есть",
            action: "Проверьте его с автором и откройте читателю короткий путь к источнику."
          },
          {
            signal: "Ответ знает только специалист",
            action: "Запишите объяснение на одном примере и дайте читателю попробовать его в деле."
          }
        ],
        prompt: "Какой вопрос должен закрывать первый материал?"
      },
      practice: "Для ТЛК мы сделали корпоративный словарь и «Книгу логиста». В кейсе можно посмотреть, как устроены оглавление и отдельная глава.",
      image: "tlk-book-home.webp",
      caseHref: "../cases/tlk/", caseLabel: "Кейс ТЛК / PacificLog",
      articleHref: "../journal/knowledge-base/", articleLabel: "Как устроена полезная база знаний"
    }
  };

  let scenarioId;
  let selectedOption;
  const workingNotes = new Map();
  const scenarioGrid = $("#scenarioGrid");
  const scenarioStep = $("#scenarioStep");
  const questionStep = $("#questionStep");
  const resultStep = $("#resultStep");
  const projectForm = $("#projectForm");
  const goalInput = $("#goalInput");
  const choiceList = $("#choiceList");
  const handoffForm = $("#handoffForm");
  const handoffStatus = $("#handoffStatus");
  const handoffSubmit = $("#handoffSubmit");
  const handoffSuccess = $("#handoffSuccess");
  const handoffSummary = $("#handoffSummary");
  const examplePlan = $("#examplePlan");
  const exampleOpen = $("#exampleOpen");
  const exampleClose = $("#exampleClose");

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

  function showStep(step, label, focus) {
    scenarioStep.hidden = step !== 1;
    questionStep.hidden = step !== 2;
    resultStep.hidden = step !== 3;
    $(".tool-shell").classList.toggle("is-result", step === 3);
    $("#progressLabel").textContent = label;
    const value = Math.min(step, 2);
    const progress = step === 3 ? "План готов" : `Шаг ${step} из 2`;
    $("#progressValue").textContent = progress;
    $(".progress-track").setAttribute("aria-valuenow", value);
    $(".progress-track").setAttribute("aria-valuetext", progress);
    $("#progressFill").style.transform = `scaleX(${value / 2})`;
    if (focus) {
      focus.focus({ preventScroll: true });
      $(".tool-shell").scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    }
  }

  function startScenario(id) {
    if (id !== scenarioId) selectedOption = undefined;
    scenarioId = id;
    const scenario = scenarios[id];
    $("#questionTitle").textContent = scenario.question;
    goalInput.placeholder = scenario.placeholder;
    const options = [...scenario.options, scenario.fallback];
    choiceList.replaceChildren();
    for (const option of options) {
      const label = document.createElement("label");
      label.className = "choice-card";
      label.innerHTML = `<input type="radio" name="situation" required>
        <span class="choice-marker" aria-hidden="true"></span>
        <span class="choice-title">${escapeHTML(option.label)}</span>`;
      const radio = $("input", label);
      radio.checked = selectedOption?.label === option.label;
      radio.addEventListener("change", () => { selectedOption = option; });
      choiceList.append(label);
    }
    showStep(2, scenario.title, $("#questionTitle"));
  }

  function renderResult(event) {
    event.preventDefault();
    const scenario = scenarios[scenarioId];
    const goal = goalInput.value.trim();
    $("#resultTitle").textContent = selectedOption.decision;
    $("#briefReason").textContent = selectedOption.reason;
    $("#briefContext").textContent = scenario.title;
    $("#briefRoutes").innerHTML = selectedOption.routes.map(route => `
      <div><dt>${escapeHTML(route.signal)}</dt><dd>${escapeHTML(route.action)}</dd></div>
    `).join("");
    $("#notePrompt").textContent = selectedOption.prompt;
    $("#briefNote").value = workingNotes.get(selectedOption) || "";
    $("#noteEditor").open = Boolean($("#briefNote").value);
    $("#resultSituation").textContent = selectedOption.label;
    $("#resultGoal").textContent = goal;
    $("#resultGoal").hidden = !goal;
    $("#nextTitle").textContent = selectedOption.title;
    $("#nextAction").textContent = selectedOption.action;
    const image = $("#practiceImage");
    image.hidden = !scenario.image;
    if (scenario.image) image.src = `../assets/projects/case-details/${scenario.image}`;
    else image.removeAttribute("src");
    $("#practiceLabel").textContent = scenario.image ? "Из практики DDC" : "Из журнала DDC";
    $("#practiceText").textContent = scenario.practice;
    $("#caseLink").hidden = !scenario.image;
    $("#caseLink").href = scenario.caseHref;
    $("#caseLink").textContent = scenario.caseLabel;
    $("#articleLink").href = scenario.articleHref;
    $("#articleLink").textContent = scenario.articleLabel;
    updateBrief();
    $("#handoffScenario").value = scenario.title;
    $("#handoffPageUrl").value = location.origin + location.pathname;
    handoffForm.hidden = false;
    handoffSuccess.hidden = true;
    handoffStatus.textContent = "";
    $("#resultActionFeedback").textContent = "";
    showStep(3, "Ваш проект", resultStep);
    window.ddcGoal?.("project_complete");
  }

  function updateBrief() {
    const note = $("#briefNote").value.trim();
    workingNotes.set(selectedOption, note);
    $("#printedNote").textContent = note ? `${selectedOption.prompt} ${note}` : "";
    $("#printedNote").hidden = !note;
    const sections = [
      "DDC / Проектный бриф",
      [scenarios[scenarioId].title, selectedOption.label, goalInput.value.trim()].filter(Boolean).join(" · "),
      `${selectedOption.decision}\n${selectedOption.reason}`,
      `${selectedOption.title}\n${selectedOption.action}`,
      ...selectedOption.routes.map(route => `${route.signal} → ${route.action}`)
    ];
    if (note) sections.push(`${selectedOption.prompt}\n${note}`);
    handoffSummary.value = sections.join("\n\n");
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
      window.ddcGoal?.("lead_success");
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
      handoffForm.dispatchEvent(new Event("ddc:form-finished"));
      handoffSubmit.disabled = false;
      handoffSubmit.textContent = "Отправить бриф ↗";
    }
  }

  async function copyResult(feedback = $("#resultActionFeedback")) {
    const text = handoffSummary.value;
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

  scenarioGrid.innerHTML = Object.entries(scenarios).map(([id, scenario]) => `
    <button class="scenario-card" type="button" data-scenario="${id}">
      <svg class="scenario-icon" aria-hidden="true"><use href="../assets/ddc-icons.svg#${scenario.icon}"></use></svg>
      <span><span class="scenario-title">${escapeHTML(scenario.title)}</span>
      <span class="scenario-description">${escapeHTML(scenario.description)}</span></span>
      <span class="scenario-arrow" aria-hidden="true">↗</span>
    </button>
  `).join("");
  for (const button of $$(".scenario-card", scenarioGrid)) {
    button.addEventListener("click", () => startScenario(button.dataset.scenario));
  }
  $("#backButton").addEventListener("click", () => {
    showStep(1, "Начать проект", $(`[data-scenario="${scenarioId}"]`));
  });
  $("#editAnswersButton").addEventListener("click", () => startScenario(scenarioId));
  $("#restartButton").addEventListener("click", () => {
    scenarioId = undefined;
    selectedOption = undefined;
    workingNotes.clear();
    projectForm.reset();
    $("#projectNote").open = false;
    handoffForm.reset();
    showStep(1, "Начать проект", $("#scenarioTitle"));
  });
  $("#briefNote").addEventListener("input", updateBrief);
  projectForm.addEventListener("submit", renderResult);
  $("#resultPrintTop").addEventListener("click", () => window.print());
  $("#resultCopyTop").addEventListener("click", () => copyResult());
  handoffForm.addEventListener("submit", handleHandoffSubmit);
  exampleOpen.addEventListener("click", openExamplePlan);
  exampleClose.addEventListener("click", closeExamplePlan);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !examplePlan.hidden) closeExamplePlan();
  });

  showStep(1, "Начать проект");
  const requestedScenario = new URLSearchParams(location.search).get("scenario");
  if (Object.hasOwn(scenarios, requestedScenario)) startScenario(requestedScenario);
})();
