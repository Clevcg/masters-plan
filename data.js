// Данные сайта. Карточки обновляются здесь, вёрстка — в index.html.
// Все факты взяты с официальных сайтов (ссылки в sources). Проверено: 14.12.2026.
// deadline.estimate = true — дата не подтверждена на 2027 год (взята из прошлого цикла или год на странице не указан).

window.SITE = {
  name: "N",
  checked: "2026-12-14",
  intake: "2027-09-01"
};

// funding: "full" — полная стипендия; "income" — стипендия по доходу / льготная плата; "paid" — платно (через «Болашак»)
// moi: "yes" — тест можно заменить справкой/дипломом на английском; "likely" — сертификат не указан, уточнить; "no" — нужен IELTS/TOEFL; "unknown"
// chance: "high" | "mid" | "low"
window.PROGRAMS = [
  // ---------- США ----------
  {
    id: "neu", region: "us", city: "Бостон", cityKey: "boston", country: "США",
    uni: "Northeastern University (Khoury College)", top: true,
    programs: [
      { name: "MS Artificial Intelligence", best: true },
      { name: "MS Computer Science" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "Khoury: принимают, если это полный бакалавриат; в транскрипте нужно минимум 4 семестра.", deg3Src: { t: "Khoury FAQ", u: "https://www.khoury.northeastern.edu/apply/masters-apply/masters-admissions-questions/" },
    requirements: [
      "GPA от 3.0 из 4.0",
      "GRE не нужен (test-optional)",
      "IELTS 6.5 / TOEFL 90 — рекомендуемые",
      "Без теста — только при 4-летнем дипломе с обучением на английском; диплом AITU 3-летний, значит нужен IELTS/TOEFL"
    ],
    deadlines: [{ date: "2027-06-15", label: "Fall 2027, для подающих из-за рубежа (rolling)", estimate: false }],
    money: "$1,922 за кредит (2026-27), 32 кредита ≈ $61,500 только обучение. Оплата — через «Болашак».",
    why: "Сильная AI-программа в Бостоне, приём по мере поступления заявок до лета — совпадает с медленным циклом «Болашака». Есть в списке «Болашака».",
    chance: "high",
    chanceWhy: "Профиль проходит по всем формальным требованиям, GRE не нужен, английский может засчитаться по диплому. Проекты по CV и машинному переводу — прямое попадание в AI-трек.",
    other: [
      { name: "MS Cybersecurity", field: "sec", chance: "mid",
        req: ["32 кредита", "Подача онлайн через Khoury"],
        deadlines: [{ date: "2027-06-15", label: "Fall 2027, иностранцы вне США", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "MS Cybersecurity", u: "https://www.khoury.northeastern.edu/programs/cybersecurity-ms/" }] },
      { name: "MS Data Science", field: "ds", chance: "mid",
        req: ["Подача онлайн через Khoury"],
        deadlines: [{ date: "2027-06-15", label: "Fall 2027 (по поиску, как у Cybersecurity)", estimate: true }],
        money: "Платно; покрытие — через «Болашак».",
        unverified: "Срок на странице программы.",
        src: [{ t: "MS Data Science", u: "https://www.khoury.northeastern.edu/programs/data-science-ms/" }] }
    ],
    sources: [
      { t: "MS Artificial Intelligence", u: "https://www.khoury.northeastern.edu/programs/artificial-intelligence-ms/" },
      { t: "MS Computer Science", u: "https://www.khoury.northeastern.edu/programs/computer-science-ms/" },
      { t: "Требования и дедлайны", u: "https://www.khoury.northeastern.edu/apply/masters-apply/" },
      { t: "Стоимость", u: "https://studentfinance.northeastern.edu/billing-payments/tuition-and-fees/" }
    ],
    unverified: "Сумма сбора за подачу заявки."
  },
  {
    id: "bu", region: "us", city: "Бостон", cityKey: "boston", country: "США",
    uni: "Boston University", top: true,
    programs: [
      { name: "MS in Artificial Intelligence", best: true },
      { name: "MS Computer Science" }
    ],
    funding: "paid", bolashak: true, moi: "likely",
    deg3: "cond", deg3Note: "GRS (MS CS, MS AI): нужен 4-летний диплом или эквивалент; с другими 3-летними дипломами просят прислать транскрипт на оценку. Для MS Data Science правило не найдено.", deg3Src: { t: "BU GRS FAQ", u: "https://www.bu.edu/cas/admissions/ma-ms/frequently-asked-questions/" },
    requirements: [
      "Минимального GPA нет, оценка целостная",
      "GRE не нужен",
      "IELTS 7.0 / TOEFL 100 — рекомендуемые",
      "Возможно освобождение от теста после 2+ лет обучения на английском (подтверждение на транскрипте или письмом вуза)"
    ],
    deadlines: [
      { date: "2027-01-15", label: "Приоритетный (рекомендован иностранцам)", estimate: false },
      { date: "2027-03-15", label: "Финальный", estimate: false }
    ],
    money: "Обучение + сборы ≈ $74,072 за программу (2026-27). Сбор за заявку $95.",
    why: "Известный бренд, AI-магистратура без GRE и без жёсткого порога по баллу. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Целостная оценка даёт шанс за счёт проектов и роста оценок, но конкурс высокий; рекомендуемый IELTS 7.0.",
    other: [
      { name: "MS Data Science", field: "ds", chance: "mid",
        req: ["Рекомендуемые курсы: 2 курса программирования, дискретная математика, линейная алгебра, вероятность и статистика, матанализ, алгоритмы — всё это есть в транскрипте CS", "2 рекомендации", "Старт только осенью"],
        deadlines: [{ date: "2027-02-01", label: "Приоритетный срок", estimate: false }, { date: "2027-04-01", label: "Финальный срок", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "MSDS — требования", u: "https://www.bu.edu/cds-faculty/programs-admissions/ms-data-science/msds-admissions-requirements/" }] }
    ],
    sources: [
      { t: "MS in AI", u: "https://www.bu.edu/academics/grs/programs/computer-science/ms-in-artificial-intelligence/" },
      { t: "MS CS", u: "https://www.bu.edu/academics/grs/programs/computer-science/ms/" },
      { t: "Дедлайны и подача", u: "https://www.bu.edu/cas/admissions/ma-ms/apply/" },
      { t: "Английский для иностранцев", u: "https://www.bu.edu/cas/admissions/ma-ms/international-students/" },
      { t: "Стоимость", u: "https://www.bu.edu/cas/admissions/ma-ms/tuition-mandatory-fees/" }
    ],
    unverified: "Сработает ли освобождение от теста для диплома из Казахстана."
  },
  {
    id: "iu", region: "us", city: "Блумингтон", cityKey: "bloomington", country: "США",
    uni: "Indiana University Bloomington (Luddy School)", top: true,
    programs: [
      { name: "MS Computer Science", best: true },
      { name: "MS Data Science (residential)" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "Luddy: «рассматриваем 3- и 4-летний бакалавриат».", deg3Src: { t: "Luddy — подача", u: "https://luddy.iu.edu/admissions/graduate/index.html" },
    requirements: [
      "GPA от 3.0",
      "GRE необязателен",
      "IELTS 7.0 / TOEFL 100 — рекомендуемые",
      "Освобождение от теста только для дипломов США"
    ],
    deadlines: [
      { date: "2027-01-01", label: "Приоритетный", estimate: false },
      { date: "2027-03-01", label: "Последний срок для иностранцев", estimate: false }
    ],
    money: "Сбор за заявку $70. Стоимость обучения для иностранцев — не подтверждено.",
    why: "Крупная школа информатики с отдельной Data Science-магистратурой; требования понятные. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Формальный порог выполняется, GRE не нужен. Обязателен сильный IELTS.",
    other: [
      { name: "MS Secure Computing", field: "sec", chance: "mid",
        req: ["Минимум 3.0 GPA", "3 рекомендации, сбор 70 $"],
        deadlines: [{ date: "2027-01-01", label: "Приоритетный срок Fall 2027", estimate: false }, { date: "2027-03-01", label: "Срок для иностранцев", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "Luddy — подача", u: "https://luddy.iu.edu/admissions/graduate/index.html" }] },
      { name: "MS Information Science", field: "is", chance: "mid",
        req: ["Минимум 3.0 GPA", "3 рекомендации, сбор 70 $"],
        deadlines: [{ date: "2027-01-01", label: "Приоритетный срок Fall 2027", estimate: false }, { date: "2027-03-01", label: "Срок для иностранцев", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "Luddy — подача", u: "https://luddy.iu.edu/admissions/graduate/index.html" }] }
    ],
    sources: [
      { t: "MS Computer Science", u: "https://luddy.iu.edu/academics/masters/computer-science.html" },
      { t: "MS Data Science", u: "https://luddy.iu.edu/academics/masters/data-science-residential.html" },
      { t: "Дедлайны Fall 2027", u: "https://luddy.iu.edu/admissions/graduate/index.html" }
    ],
    unverified: "Стоимость обучения."
  },
  {
    id: "uic", region: "us", city: "Чикаго", cityKey: "chicago", country: "США",
    uni: "University of Illinois Chicago", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "cond", deg3Note: "Эквивалентность решает Office of Admissions; бизнес-школа (MS Business Analytics) пишет, что 3-летний диплом обычно не равен американскому.", deg3Src: { t: "UIC Business — FAQ", u: "https://business.uic.edu/graduate/degrees/graduate-international-applicants/" },
    requirements: [
      "GPA от 3.0 (или 3.5 за последние 60 часов)",
      "GRE обязателен для иностранцев: в среднем от 300 (Verbal от 140)",
      "Требования к английскому — по стране обучения (не подтверждено)"
    ],
    deadlines: [
      { date: "2027-01-15", label: "Рекомендуемый", estimate: false },
      { date: "2027-02-15", label: "Финальный", estimate: false }
    ],
    money: "Стоимость и сбор — не подтверждено (есть сниженный сбор за участие в онлайн-дне открытых дверей).",
    why: "Сильный CS-факультет в Чикаго с прозрачными требованиями. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Порог по баллу выполняется, но нужен GRE — это дополнительный экзамен до февраля.",
    other: [
      { name: "MS Business Analytics (STEM)", field: "is", chance: "mid",
        req: ["32 кредита", "GMAT/GRE не обязательны", "Старт осенью и весной"],
        deadlines: [],
        money: "Платно; покрытие — через «Болашак».",
        unverified: "Срок для иностранцев на осень 2027.",
        src: [{ t: "MS Business Analytics", u: "https://business.uic.edu/graduate/degrees/master-science-business-analytics/" }] }
    ],
    sources: [
      { t: "Приём в MS", u: "https://cs.uic.edu/graduate/admissions/ms/" },
      { t: "Программа", u: "https://cs.uic.edu/graduate/ms-program/" }
    ],
    unverified: "Минимум IELTS/TOEFL, стоимость, сбор за заявку."
  },
  {
    id: "asu", region: "us", city: "Темпе (Финикс)", cityKey: "tempe", country: "США",
    uni: "Arizona State University", top: false,
    programs: [
      { name: "MS Data Science, Analytics and Engineering", best: true },
      { name: "MS Computer Science (порог 3.25 за последние 60 часов)" }
    ],
    funding: "paid", bolashak: true, moi: "yes",
    deg3: "no", deg3Note: "SCAI (CS, Software Engineering, Data Science) требует эквивалент 4-летнего бакалавриата.", deg3Src: { t: "SCAI — FAQ", u: "https://scai.engineering.asu.edu/graduate-admissions/" },
    requirements: [
      "Data Science: GPA от 3.0 за последние 60 часов бакалавриата",
      "CS: GPA от 3.25 за последние 60 часов",
      "IELTS 6.5 / Duolingo 105",
      "Английский можно подтвердить формой MOI и письмом вуза, если обучение было только на английском"
    ],
    deadlines: [{ date: "2026-12-31", label: "Приоритетный (на странице год не указан)", estimate: true }],
    money: "Базовая плата для нерезидентов $29,196 (2026-27, по 9 кредитов в семестр) + сборы. Сбор за заявку $120.",
    why: "Большой инженерный вуз, принимает справку MOI. Последние семестры сильные — это важно, т.к. считают последние 60 часов. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Подходит по Data Science; на CS шанс зависит от пересчёта последних 60 часов. Приоритетный срок ближайший — подавать сразу.",
    other: [
      { name: "MS Software Engineering", field: "se", chance: "mid",
        req: ["Calculus 1 и 2 (рекомендованы Calculus 3 и дискретная математика)", "Английский: IELTS/TOEFL/PTE/Duolingo не старше 2 лет"],
        deadlines: [{ date: "2027-01-15", label: "Осенний семестр (год на странице не указан)", estimate: true }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "SCAI — подача и сроки", u: "https://scai.engineering.asu.edu/graduate-admissions/" }] }
    ],
    sources: [
      { t: "MS Data Science (Computing and Decision Analytics)", u: "https://degrees.asu.edu/masters-phd/major/ASU00/ESDSECDAMS/data-science-analytics-and-engineering-computing-and-decision-analytics-ms" },
      { t: "MS Computer Science", u: "https://degrees.asu.edu/masters-phd/major/ASU00/ESCOMSCMS/computer-science-ms" },
      { t: "Английский (MOI)", u: "https://admission.asu.edu/apply/international/graduate/english-proficiency" },
      { t: "Стоимость", u: "https://admission.asu.edu/cost-aid/graduate" }
    ],
    unverified: "Финальный дедлайн и год на странице; дополнительная плата за программу."
  },
  {
    id: "syr", region: "us", city: "Сиракьюс", cityKey: "syracuse", country: "США",
    uni: "Syracuse University", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "3-летний бакалавриат из стран Болонского процесса (Казахстан — член с 2010) признаётся равным американскому.", deg3Src: { t: "Syracuse — эквивалентность", u: "https://www.syracuse.edu/admissions-aid/apply/international/graduate/equivalence-us-bachelors/" },
    requirements: [
      "Минимального GPA и GRE нет (средний GPA принятых — 3.3)",
      "GRE необязателен для Fall 2027",
      "Нужен TOEFL/IELTS/Duolingo (средний TOEFL принятых — 95)"
    ],
    deadlines: [{ date: "2027-05-01", label: "Fall (год на странице не указан)", estimate: true }],
    money: "$2,086 за кредит, 30 кредитов ≈ $62,600. Сбор за заявку $75.",
    why: "Нет жёстких порогов, поздний дедлайн — хороший запасной вариант в США. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Нет формального порога, но средний балл принятых выше; поможет сильное мотивационное письмо и IELTS.",
    other: [
      { name: "MS Applied Data Science", field: "ds", chance: "mid",
        req: ["Чек-лист программы на странице iSchool"],
        deadlines: [{ date: "2027-01-01", label: "Приоритет 1", estimate: true }, { date: "2027-02-01", label: "Приоритет 2", estimate: true }, { date: "2027-06-01", label: "Финальный срок, по наличию мест", estimate: true }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "iSchool — сроки", u: "https://ischool.syracuse.edu/admissions-aid/how-to-apply/apply-to-graduate-programs/" }] },
      { name: "MS Information Systems", field: "is", chance: "mid",
        req: ["Чек-лист программы на странице iSchool"],
        deadlines: [{ date: "2027-01-01", label: "Приоритет 1", estimate: true }, { date: "2027-06-01", label: "Финальный срок, по наличию мест", estimate: true }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "iSchool — сроки", u: "https://ischool.syracuse.edu/admissions-aid/how-to-apply/apply-to-graduate-programs/" }] }
    ],
    sources: [
      { t: "Программа", u: "https://ecs.syracuse.edu/academics/electrical-engineering-and-computer-science/programs/computer-science-master-program" },
      { t: "Приём и дедлайны", u: "https://ecs.syracuse.edu/admissions/graduate" },
      { t: "Стоимость", u: "https://www.syracuse.edu/admissions/cost-and-aid/cost-of-attendance/graduate/" }
    ],
    unverified: ""
  },
  {
    id: "gmu", region: "us", city: "Фэрфакс (Вашингтон)", cityKey: "fairfax", country: "США",
    uni: "George Mason University", top: false,
    programs: [
      { name: "MS Computer Science", best: true },
      { name: "MS Artificial Intelligence (не проверено)" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "3-летний бакалавриат из полноправной страны Болонского процесса считается достаточным.", deg3Src: { t: "GMU — правила приёма", u: "https://catalog.gmu.edu/admissions/graduate-policies/" },
    requirements: [
      "IELTS 6.5 / TOEFL 80 (до 21.01.2026), без минимума по секциям",
      "Нужны курсы: Calculus I–II, ООП, дискретная математика, архитектура ЭВМ, алгоритмы, теория автоматов",
      "Казахстана нет в списке стран без теста"
    ],
    deadlines: [
      { date: "2027-03-15", label: "Стандартный", estimate: false },
      { date: "2027-06-01", label: "Иностранцы — при наличии мест", estimate: false }
    ],
    money: "Оценка стоимости для out-of-state ≈ $41,782 в год (2026-27, общая оценка вуза).",
    why: "Пригород Вашингтона, сильный рынок IT-работы. Требования достижимые. Есть в списке «Болашака».",
    chance: "high",
    chanceWhy: "Нужные базовые курсы в транскрипте есть, языковой порог умеренный. Самый надёжный вариант в США.",
    sources: [
      { t: "Требования и дедлайны MS CS", u: "https://itsapps.gmu.edu/graduate-deadlines-and-requirements/Programs/Details/0u2Kb000000oMgfIAE" },
      { t: "Английский", u: "https://www.gmu.edu/admissions-aid/apply-now/how-apply/international/english-proficiency-requirements" },
      { t: "Стоимость", u: "https://www.gmu.edu/admissions-aid/cost-aid/attendance" }
    ],
    unverified: "GRE, сбор за заявку."
  },
  {
    id: "nyu", region: "us", city: "Нью-Йорк", cityKey: "nyc", country: "США",
    uni: "NYU Tandon School of Engineering", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "cond", deg3Note: "3-летние дипломы не принимают, кроме болонских бакалавров по инженерии или смежной области с 180+ ECTS — нужно подтвердить объём ECTS у AITU.", deg3Src: { t: "Tandon — требования", u: "https://engineering.nyu.edu/admissions/graduate/apply/admissions-requirements" },
    requirements: [
      "GPA от 3.0",
      "GRE необязателен",
      "IELTS 7.0 / TOEFL 90 — обязательно для иностранцев"
    ],
    deadlines: [{ date: "2027-02-15", label: "Общий срок (год на странице не указан)", estimate: true }],
    money: "Сбор за заявку $90. Стоимость — не подтверждено.",
    why: "Нью-Йорк и сильный бренд NYU — амбициозный вариант. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Порог по баллу без запаса, высокий конкурс и обязательный IELTS 7.0.",
    other: [
      { name: "MS Cybersecurity (Tandon)", field: "sec", chance: "mid",
        req: ["Транскрипт, резюме, мотивационное письмо, тест по английскому", "30 кредитов"],
        deadlines: [{ date: "2026-12-01", label: "Приоритетный срок (прошёл)", estimate: true }, { date: "2027-02-15", label: "Общий срок для MS", estimate: true }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "MS Cybersecurity", u: "https://engineering.nyu.edu/academics/programs/cybersecurity-ms" }, { t: "Сроки Tandon", u: "https://engineering.nyu.edu/admissions/graduate/apply/application-deadlines" }] }
    ],
    sources: [
      { t: "Программа", u: "https://engineering.nyu.edu/academics/programs/computer-science-ms" },
      { t: "Требования", u: "https://engineering.nyu.edu/admissions/graduate/apply/requirements" },
      { t: "Дедлайны", u: "https://engineering.nyu.edu/admissions/graduate/apply/application-deadlines" }
    ],
    unverified: "Стоимость; год дедлайна."
  },

  // ---------- Европа ----------
  {
    id: "elte", region: "eu", city: "Будапешт", cityKey: "budapest", country: "Венгрия",
    uni: "Eötvös Loránd University (ELTE), Faculty of Informatics", top: true,
    programs: [
      { name: "MSc Computer Science — специализация Artificial Intelligence (по Stipendium Hungaricum)", best: true },
      { name: "MSc Artificial Intelligence (отдельная программа — только платно)" }
    ],
    funding: "full", bolashak: false, moi: "likely",
    deg3: "likely", deg3Note: "Венгерский BSc сам длится 3 года; отдельного запрета на 3-летние дипломы не найдено.",
    requirements: [
      "Сертификат по английскому на страницах не указан; уровень проверяют на собеседовании на английском (уточнить)",
      "Онлайн-тест + собеседование",
      "Диплом, транскрипт, CV, мотивационное письмо"
    ],
    deadlines: [
      { date: "2027-01-15", label: "Stipendium Hungaricum (14:00 CET)", estimate: false },
      { date: "2027-04-30", label: "Платная подача (год не указан)", estimate: true }
    ],
    money: "По Stipendium Hungaricum: обучение бесплатно, 43 700 HUF/мес на жизнь, общежитие или 40 000 HUF/мес на жильё, страховка. Платно — 3 200 € за семестр.",
    why: "Лучший вариант полной стипендии в ЕС для AI. Подача — уже сейчас.",
    chance: "mid",
    chanceWhy: "Stipendium Hungaricum для Казахстана реален, но ELTE популярен; результат решает вступительный тест и собеседование.",
    other: [
      { name: "MSc Computer Science — специализация Cybersecurity", field: "sec", chance: "mid",
        req: ["Та же магистратура CS, что и по Stipendium Hungaricum — специализацию выбирают внутри", "Онлайн-тест + собеседование на английском"],
        deadlines: [{ date: "2027-01-15", label: "Stipendium Hungaricum", estimate: false }, { date: "2027-04-30", label: "Платная подача, сентябрь (год не указан)", estimate: true }],
        money: "По Stipendium Hungaricum — бесплатно; платно 3 200 € за семестр.",
        src: [{ t: "Cybersecurity — подача", u: "https://www.inf.elte.hu/en/Computer-Science-MSc-CS-Apply" }] },
      { name: "MSc Computer Science — Software and Service Architectures", field: "se", chance: "mid",
        req: ["Специализация по архитектуре ПО внутри магистратуры CS", "Онлайн-тест + собеседование на английском"],
        deadlines: [{ date: "2027-01-15", label: "Stipendium Hungaricum", estimate: false }, { date: "2027-04-30", label: "Платная подача, сентябрь (год не указан)", estimate: true }],
        money: "По Stipendium Hungaricum — бесплатно; платно 3 200 € за семестр.",
        src: [{ t: "SSA — подача", u: "https://www.inf.elte.hu/en/Computer-Science-MSc-SSA-Apply" }] },
      { name: "MSc Data Science (отдельная программа)", field: "ds", chance: "mid",
        req: ["В списке Stipendium Hungaricum для факультета информатики её нет — только платно", "Сбор за заявку 150 €"],
        deadlines: [{ date: "2027-04-30", label: "Платная подача, сентябрь (год не указан)", estimate: true }],
        money: "Платно 3 200 € за семестр — или через «Болашак», если ELTE есть в его списке (не подтверждено).",
        unverified: "Есть ли ELTE в списке «Болашака».",
        src: [{ t: "MSc Data Science", u: "https://www.inf.elte.hu/en/data-science-msc-elte" }] }
    ],
    sources: [
      { t: "CS MSc, специализация AI — подача", u: "https://www.inf.elte.hu/en/Computer-Science-AI-Apply" },
      { t: "Программы ELTE по Stipendium Hungaricum", u: "https://www.elte.hu/en/programs" },
      { t: "Отдельная MSc AI (платно)", u: "https://www.inf.elte.hu/en/artificial-intelligence-msc-apply" },
      { t: "Stipendium Hungaricum — Call 2027/28 (PDF)", u: "https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/BA_MA_OTM_Call_for_Applications_2027_28.pdf" }
    ],
    unverified: "Принимают ли справку MOI вместо сертификата."
  },
  {
    id: "deb", region: "eu", city: "Дебрецен", cityKey: "debrecen", country: "Венгрия",
    uni: "University of Debrecen", top: true,
    programs: [
      { name: "MSc Artificial Intelligence", best: true },
      { name: "MSc Data Science" },
      { name: "MSc Computer Science" }
    ],
    funding: "full", bolashak: true, moi: "unknown",
    deg3: "likely", deg3Note: "Отдельного запрета на 3-летние дипломы не найдено.",
    requirements: [
      "Требования к английскому и вступительным — не подтверждено (страница программы не проверена)",
      "Платная подача: сбор 150 USD + вступительный экзамен 350 USD"
    ],
    deadlines: [{ date: "2027-01-15", label: "Stipendium Hungaricum (14:00 CET)", estimate: false }],
    money: "По Stipendium Hungaricum — бесплатно + стипендия. Платно — 7 500 USD в год (2027/28).",
    why: "Единственный венгерский вуз с AI-магистратурой, который есть и в программе Stipendium Hungaricum, и в списке «Болашака».",
    chance: "high",
    chanceWhy: "Менее конкурентный, чем Будапешт; два независимых способа финансирования.",
    other: [
      { name: "MSc Business Informatics", field: "is", chance: "high",
        req: ["Бакалавр в области IT", "Английский upper-B2 или IELTS 6.0"],
        deadlines: [{ date: "2027-01-15", label: "Stipendium Hungaricum (если программа есть в списке для Казахстана)", estimate: false }],
        money: "Платно 7 500 USD в год; старт в сентябре или феврале.",
        unverified: "Доступна ли программа по Stipendium Hungaricum для Казахстана.",
        src: [{ t: "Business Informatics MSc", u: "https://edu.unideb.hu/page.php?id=385" }] }
    ],
    sources: [
      { t: "MSc Artificial Intelligence", u: "https://edu.unideb.hu/p/artificial-intelligence-msc" },
      { t: "Стоимость 2027/28", u: "https://edu.unideb.hu/p/tuition-fee-application-entrance-fee" },
      { t: "Stipendium Hungaricum — Call 2027/28 (PDF)", u: "https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/BA_MA_OTM_Call_for_Applications_2027_28.pdf" }
    ],
    unverified: "Языковые требования, приём MOI, вступительные испытания."
  },
  {
    id: "pisa", region: "eu", city: "Пиза", cityKey: "pisa", country: "Италия",
    uni: "University of Pisa", top: true,
    programs: [
      { name: "MSc Artificial Intelligence and Data Engineering", best: true },
      { name: "MSc Computer Science" }
    ],
    funding: "income", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "В Италии магистратура идёт после 3-летнего бакалавриата (180 ECTS); точные условия — в call Пизы.",
    requirements: [
      "Английский B2: IELTS, Cambridge, TOEFL или Trinity",
      "Приём MOI на странице не упомянут"
    ],
    deadlines: [{ date: "2027-02-01", label: "Подача 2027/28 (EU и non-EU)", estimate: false }],
    money: "Для иностранцев до 2 900 € в год + региональный налог 140 €. Стипендия DSU Toscana по доходу: бесплатное обучение, жильё, питание, деньги (срок в 2026 — 07.09; на 2027 — оценка).",
    why: "Сильная AI-программа инженерного факультета; бесплатно при стипендии по доходу или через «Болашак».",
    chance: "mid",
    chanceWhy: "Подача открытая, но обязателен сертификат B2 к сроку.",
    other: [
      { name: "MSc Cybersecurity", field: "sec", chance: "mid",
        req: ["Английский B2", "Требования к предметам — в call программы"],
        deadlines: [{ date: "2027-02-01", label: "Подача 2027/28", estimate: false }],
        money: "Как у остальных программ Пизы: до 2 900 € в год, стипендия DSU по доходу.",
        unverified: "Требования к предметам.",
        src: [{ t: "Сроки 2027/28", u: "https://www.unipi.it/en/masters-degree-held-in-english/" }] },
      { name: "MSc Data Science and Business Informatics", field: "ds", chance: "mid",
        req: ["Английский B2", "Требования к предметам — в call программы"],
        deadlines: [{ date: "2027-02-01", label: "Подача 2027/28 (non-EU)", estimate: false }],
        money: "До 2 900 € в год, стипендия DSU по доходу.",
        unverified: "Требования к предметам.",
        src: [{ t: "Сроки 2027/28", u: "https://www.unipi.it/en/masters-degree-held-in-english/" }] },
      { name: "MSc Digital Intelligence and Change Management", field: "is", chance: "mid",
        req: ["Английский B2", "Управление цифровой трансформацией — подходит IT-бакалавру"],
        deadlines: [{ date: "2027-04-30", label: "Подача 2027/28", estimate: false }],
        money: "До 2 900 € в год, стипендия DSU по доходу.",
        unverified: "Требования к предметам.",
        src: [{ t: "Сроки 2027/28", u: "https://www.unipi.it/en/masters-degree-held-in-english/" }] }
    ],
    sources: [
      { t: "Магистратуры на английском и сроки 2027/28", u: "https://www.unipi.it/en/masters-degree-held-in-english/" },
      { t: "Программа AI and Data Engineering", u: "https://computer.ing.unipi.it/en/masters-degree-in-artificial-intelligence-and-data-engineering/" },
      { t: "Стоимость", u: "https://www.unipi.it/en/education/registration/fees/tuition-fees-for-degree-courses/" },
      { t: "Стипендия DSU", u: "https://www.unipi.it/en/education/registration/enrolment-and-registration/enrolment-for-international-students/dsu-scholarship-university-of-pisa/" }
    ],
    unverified: "Минимальные требования к оценкам."
  },
  {
    id: "padova", region: "eu", city: "Падуя", cityKey: "padova", country: "Италия",
    uni: "University of Padova", top: false,
    programs: [
      { name: "MSc Data Science", best: true },
      { name: "MSc Computer Science" }
    ],
    funding: "income", bolashak: true, moi: "unknown",
    deg3: "yes", deg3Note: "«Минимум 3-летний бакалавриат (или эквивалент)».", deg3Src: { t: "Padova — Cybersecurity", u: "https://apply.unipd.it/courses/course/93-cybersecurity" },
    requirements: [
      "Сертификат по английскому — если требуется программой (уровень не подтверждён)",
      "Отбор — академическая комиссия; до 2 программ на заявителя, сбор 60 €"
    ],
    deadlines: [{ date: "2027-03-01", label: "Call Two (какой этап для этих программ — уточнить)", estimate: true }],
    money: "Для иностранцев 2 990 € в год (2026-27). Padua International Excellence Scholarship: 8 000 € в год + освобождение от платы (в основном по первому этапу, уже закрыт). Региональная стипендия по доходу.",
    why: "Один из сильнейших итальянских вузов, есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Отбор по документам; на стипендию Excellence шанс ниже, т.к. первый этап прошёл.",
    other: [
      { name: "MSc Cybersecurity", field: "sec", chance: "mid",
        req: ["Базовые знания CS/инженерии", "Английский B2", "Сбор 60 €"],
        deadlines: [{ date: "2027-03-01", label: "Подача, старт 1 октября 2027", estimate: false }],
        money: "2 950 € в год; региональная стипендия по доходу.",
        src: [{ t: "Cybersecurity — apply.unipd", u: "https://apply.unipd.it/courses/course/93-cybersecurity" }] },
      { name: "MSc ICT for Internet and Multimedia", field: "other", chance: "mid",
        req: ["Инженерный или смежный бакалавр", "Английский B2", "Сбор 60 €"],
        deadlines: [{ date: "2027-03-01", label: "Подача, старт 1 октября 2027", estimate: false }],
        money: "2 950 € в год; региональная стипендия по доходу.",
        unverified: "Засчитают ли бакалавра CS как «смежный».",
        src: [{ t: "ICT for Internet and Multimedia", u: "https://apply.unipd.it/courses/course/21-ict-internet-and-multimedia" }] }
    ],
    sources: [
      { t: "MSc Data Science", u: "https://www.unipd.it/en/corsi-di-laurea/data-science" },
      { t: "MSc Computer Science", u: "https://www.unipd.it/en/corsi-di-laurea/computer-science" },
      { t: "Как подать (сроки 2027/28)", u: "https://www.unipd.it/en/studiare-inglese-come-fare-domanda" },
      { t: "Excellence Scholarship", u: "https://www.unipd.it/en/padua-international-excellence-scholarship-programme" },
      { t: "Стоимость", u: "https://www.unipd.it/en/contribuzione-studentesca" }
    ],
    unverified: "Языковой уровень, приём MOI, точный этап подачи."
  },
  {
    id: "bologna", region: "eu", city: "Болонья", cityKey: "bologna", country: "Италия",
    uni: "University of Bologna", top: false,
    programs: [{ name: "Laurea Magistrale in Artificial Intelligence", best: true }],
    funding: "income", bolashak: true, moi: "unknown",
    deg3: "yes", deg3Note: "Минимум — 3-летний бакалавриат (180 ECTS) по CS и смежным, или зарубежный эквивалент.", deg3Src: { t: "Bologna AI — как поступить", u: "https://corsi.unibo.it/2cycle/artificial-intelligence/how-to-enrol" },
    requirements: [
      "Бакалавр по CS или смежной области (180 ECTS); при подаче — транскрипт минимум на 150 ECTS",
      "Английский B2 (IELTS 5.5–6.5 в списке принимаемых)",
      "Для non-EU — сертификат по итальянскому или обязательный курс (уточнить в call)",
      "Подача несколькими потоками; даты — в call на 2027/28"
    ],
    deadlines: [{ date: "2027-07-01", label: "Закрытие 5-го потока (по поиску)", estimate: true }],
    money: "Плата зависит от программы (не подтверждено). Для граждан стран вне ОЭСР с доходом только за рубежом — сниженная фиксированная плата. Региональная стипендия ER.GO.",
    why: "Старейший университет Европы с англоязычной AI-магистратурой; есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Требования по диплому выполнимы для CS; ограничения — сертификат B2 и итальянский для non-EU.",
    sources: [
      { t: "AI — как поступить", u: "https://corsi.unibo.it/2cycle/artificial-intelligence/how-to-enrol" },
      { t: "Магистратуры Болоньи", u: "https://www.unibo.it/en/study/second-cycle-degree" },
      { t: "Стипендии", u: "https://www.unibo.it/en/study/study-grants-and-subsidies/scholarships-and-funding-opportunities" }
    ],
    unverified: "Точные даты потоков 2027/28, плата, приём MOI."
  },
  {
    id: "glasgow", region: "eu", city: "Глазго", cityKey: "glasgow", country: "Великобритания",
    uni: "University of Glasgow", top: false,
    programs: [{ name: "MSc Computing Science (1 год)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Британский бакалавриат сам 3-летний; таблицы для Казахстана на странице страны нет.", deg3Src: { t: "Glasgow — Казахстан", u: "https://www.gla.ac.uk/international/country/kazakhstan/" },
    requirements: [
      "Эквивалент UK 2:1 с профилем Computing",
      "IELTS 6.5 (Writing 6.5, остальные ≥ 6.0 — или Writing 6.0 и остальные ≥ 6.5)"
    ],
    deadlines: [
      { date: "2027-02-04", label: "Конец раунда 3", estimate: false },
      { date: "2027-07-08", label: "Последний раунд для иностранцев", estimate: false }
    ],
    money: "£34,815 за год (2027-28), депозит £2,000. Через «Болашак».",
    why: "Магистратура за 1 год в вузе из списка «Болашака», подача раундами до лета.",
    chance: "low",
    chanceWhy: "Эквивалент 2:1 для Казахстана не подтверждён; британские вузы часто требуют более высокий балл.",
    other: [
      { name: "MSc Data Science & Artificial Intelligence", field: "ds", chance: "mid",
        req: ["2.1 Hons или эквивалент, диплом с основой Computing", "IELTS 6.5 (writing 6.5 и остальные ≥6.0, или writing 6.0 и остальные ≥6.5)"],
        deadlines: [{ date: "2027-07-08", label: "Окончание международного раунда (по поиску)", estimate: true }],
        money: "34 815 £ за 2027-28 + депозит 2 000 £; покрытие — через «Болашак».",
        unverified: "Точный срок для иностранцев.",
        src: [{ t: "MSc Data Science & AI", u: "https://www.gla.ac.uk/postgraduate/taught/data-science-artificial-intelligence/" }] }
    ],
    sources: [{ t: "Программа, сроки и стоимость", u: "https://www.gla.ac.uk/postgraduate/taught/computingscience/" }],
    unverified: "Эквивалент 2:1 для дипломов Казахстана."
  },
  {
    id: "rwth", region: "eu", city: "Ахен", cityKey: "aachen", country: "Германия",
    uni: "RWTH Aachen University", top: false,
    programs: [{ name: "MSc Data Science / Computer Science (на английском)", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "likely", deg3Note: "Нужен первый диплом по CS/математике/физике; срок не оговорён.",
    requirements: ["Не подтверждено: страница программы не проверена"],
    deadlines: [{ date: "2027-03-01", label: "Магистратура без NC, другие страны (1 дек — 1 мар; год не указан)", estimate: true }],
    money: "Обучение в государственных вузах Германии почти бесплатное; жизнь — через «Болашак». Точные суммы — не подтверждено.",
    why: "Один из сильнейших технических вузов Германии; есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Высокий конкурс, требования не проверены.",
    sources: [{ t: "Сроки подачи", u: "https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/~bsottx/Bewerbungs-und-Einschreibefrist/lidx/1/" }],
    unverified: "Программа, требования, MOI."
  },

  // ---------- США: второй круг проверки ----------
  {
    id: "orst", region: "us", city: "Корваллис", cityKey: "corvallis", country: "США",
    uni: "Oregon State University", top: true,
    programs: [
      { name: "MS Artificial Intelligence", best: true },
      { name: "MS Computer Science" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "Для стран Болонского процесса — бакалавриат от 3 лет со средним B за последние 2 года.", deg3Src: { t: "OSU EECS AI", u: "https://engineering.oregonstate.edu/academics/programs/artificial-intelligence/graduate" },
    requirements: [
      "Средний балл B (3.0 из 4.0) за последние два года бакалавриата",
      "GRE не нужен",
      "IELTS 6.5 (Казахстана нет в списке стран без теста)"
    ],
    deadlines: [{ date: "2027-01-05", label: "MS, Fall 2027 — приоритетный срок", estimate: false }],
    money: "Стоимость обучения не подтверждена. Оплата — через «Болашак».",
    why: "Отдельная магистратура именно по AI, без GRE, порог считают только по последним двум годам. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Подходите, если средний балл за последние два года не ниже 3.0. Риск — срок 05.01 раньше январского IELTS.",
    sources: [
      { t: "MS Artificial Intelligence", u: "https://engineering.oregonstate.edu/academics/programs/artificial-intelligence/graduate" },
      { t: "MS Computer Science", u: "https://engineering.oregonstate.edu/academics/programs/computer-science/graduate" },
      { t: "Английский для иностранцев", u: "https://gradadmissions.oregonstate.edu/international-students" }
    ],
    unverified: "Стоимость, сбор за заявку, принимают ли после приоритетного срока."
  },
  {
    id: "isu", region: "us", city: "Эймс", cityKey: "ames", country: "США",
    uni: "Iowa State University", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "cond", deg3Note: "Не принимают 3-летние дипломы Индии, Бангладеш, Канады, Непала, Пакистана; остальные страны — индивидуально.", deg3Src: { t: "ISU Graduate College", u: "https://www.grad-college.iastate.edu/future" },
    requirements: [
      "Успешные абитуриенты — средний балл около B (3.0 из 4.0)",
      "GRE: после зачисления нужен, если не одобрено освобождение (условия: GPA от 3.0 и не больше трёх «C» по CS/математике)",
      "IELTS 6.5",
      "Сбор за заявку $100"
    ],
    deadlines: [{ date: "2027-06-01", label: "Fall (в прошлом цикле — 01.06.2026; на 2027 не опубликовано)", estimate: true }],
    money: "Сбор $100. Стоимость обучения не подтверждена. Оплата — через «Болашак».",
    why: "Поздний срок подачи — удобно под цикл «Болашака». Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Освобождение от GRE не гарантировано, конкурс по оценкам.",
    sources: [
      { t: "MS Computer Science", u: "https://www.cs.iastate.edu/graduate-studies/ms-computer-science" },
      { t: "Требования и сроки", u: "https://www.cs.iastate.edu/graduate-studies/masters-application-requirements" },
      { t: "Правила GRE", u: "https://www.cs.iastate.edu/gre-requirement" },
      { t: "Английский", u: "https://www.grad-college.iastate.edu/prospective/english-requirements/" }
    ],
    unverified: "Срок на Fall 2027, стоимость обучения."
  },
  {
    id: "ttu", region: "us", city: "Лаббок", cityKey: "lubbock", country: "США",
    uni: "Texas Tech University", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "unknown", deg3Note: "Нужен диплом с «существенно похожими» требованиями; про 3-летние дипломы прямо не сказано (по старому проекту правил — не принимали).", deg3Src: { t: "TTU OP 64.01", u: "https://www.depts.ttu.edu/opmanual/op64.01.php" },
    requirements: [
      "IELTS Academic 6.5 (Казахстана нет в списке стран без теста)",
      "Минимальный GPA и GRE на странице не указаны"
    ],
    deadlines: [{ date: "2027-01-15", label: "Рекомендуемый срок для иностранцев (у программы приём rolling, год не указан)", estimate: true }],
    money: "Сбор $75. Стоимость обучения не подтверждена. Оплата — через «Болашак».",
    why: "Приём по мере поступления заявок, без жёсткого дедлайна. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Порог по GPA не опубликован — шанс оценить точнее нельзя.",
    sources: [
      { t: "MS Computer Science", u: "https://www.depts.ttu.edu/cs/grad/ms-cs/index.php" },
      { t: "Подача для иностранцев", u: "https://www.ttu.edu/admissions/graduate/how-to-apply/international-students.php" },
      { t: "Английский", u: "https://www.depts.ttu.edu/admissions/international/admission/englishproof.php" }
    ],
    unverified: "GPA, GRE, стоимость обучения."
  },
  {
    id: "uh", region: "us", city: "Хьюстон", cityKey: "houston", country: "США",
    uni: "University of Houston", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "unknown", deg3Note: "Эквивалентность решает Graduate School; ряд факультетов UH требует эквивалент 4-летнего бакалавриата. Для CS правило не найдено.", deg3Src: { t: "UH — сертификация дипломов", u: "https://publications.uh.edu/content.php?catoid=50&navoid=18891" },
    requirements: [
      "IELTS Academic 6.5 (диплом из Казахстана не освобождает)",
      "Минимальный GPA для поступления не указан"
    ],
    deadlines: [{ date: "2027-01-15", label: "Fall, для иностранцев (год не указан)", estimate: true }],
    money: "Сбор $80. Стоимость обучения не подтверждена. Оплата — через «Болашак».",
    why: "Большой город, сильная индустрия. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Порог по GPA и правила GRE не опубликованы.",
    other: [
      { name: "MS Engineering Data Science and AI", field: "ds", chance: "high",
        req: ["4-летний бакалавр по инженерии, CS, data science или статистике", "30 кредитов, STEM"],
        deadlines: [{ date: "2027-03-15", label: "Осень, приоритетный срок", estimate: true }, { date: "2027-05-15", label: "Осень, обычный срок", estimate: true }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "MS Engineering Data Science and AI", u: "https://researchcomputing.egr.uh.edu/academic-programs/master-science-engineering-data-science" }] }
    ],
    sources: [
      { t: "MS Computer Science", u: "https://www.uh.edu/nsm/computer-science/graduate/masters/" },
      { t: "Сроки", u: "https://www.uh.edu/graduate-school/admissions/contacts-and-deadlines/" },
      { t: "Английский", u: "https://www.uh.edu/graduate-school/admissions/international-applicants/english-proficiency/" },
      { t: "Как подать", u: "https://www.uh.edu/graduate-school/admissions/how-to-apply/" }
    ],
    unverified: "GRE, стоимость обучения."
  },
  {
    id: "ucf", region: "us", city: "Орландо", cityKey: "orlando", country: "США",
    uni: "University of Central Florida", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "likely",
    deg3: "unknown", deg3Note: "Нужен эквивалент американского бакалавриата по оценке WES/JS&A; про 3-летние дипломы правила не найдено.", deg3Src: { t: "UCF — требования для иностранцев", u: "https://graduate.ucf.edu/faq/what-are-the-graduate-requirements-for-international-students" },
    requirements: [
      "GRE обязателен",
      "IELTS 7.0 / TOEFL 91 — не нужен при дипломе вуза с обучением на английском (уточнить)"
    ],
    deadlines: [{ date: "2027-01-15", label: "Fall 2027, иностранцы", estimate: false }],
    money: "$1,276.48 за кредит (out-of-state), 30 кредитов. Оплата — через «Болашак».",
    why: "Есть в списке «Болашака»; английский может засчитаться по диплому.",
    chance: "low",
    chanceWhy: "Нужен GRE, который ещё не сдан, а до срока месяц.",
    other: [
      { name: "MS Data Analytics", field: "ds", chance: "mid",
        req: ["GRE не нужен", "Резюме, 2 рекомендации"],
        deadlines: [{ date: "2027-01-15", label: "Fall 2027, иностранцы", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "Сроки UCF 2027", u: "https://graduate.ucf.edu/2027-application-deadlines-and-requirements-masters/" }] },
      { name: "MS Cyber Security and Privacy", field: "sec", chance: "mid",
        req: ["GRE не нужен", "Резюме, 1 рекомендация"],
        deadlines: [{ date: "2027-01-15", label: "Fall 2027, иностранцы", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "Сроки UCF 2027", u: "https://graduate.ucf.edu/2027-application-deadlines-and-requirements-masters/" }] }
    ],
    sources: [
      { t: "MS Computer Science", u: "https://www.ucf.edu/degree/computer-science-ms/" },
      { t: "Сроки и требования 2027", u: "https://graduate.ucf.edu/2027-application-deadlines-and-requirements-masters/" }
    ],
    unverified: "Минимальный GPA, сбор за заявку."
  },
  {
    id: "jhu", region: "us", city: "Балтимор", cityKey: "baltimore", country: "США",
    uni: "Johns Hopkins University", top: false,
    programs: [{ name: "MSE Computer Science (есть AI-трек)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "Whiting: «не различаем 3- и 4-летний диплом».", deg3Src: { t: "JHU — общие требования", u: "https://engineering.jhu.edu/admissions/graduate-admissions/full-time-programs/how-to-apply/general-application-requirements/" },
    requirements: [
      "GRE не нужен",
      "IELTS от 7.0 / TOEFL от 100",
      "Сильнее всего смотрят оценки по CS за последние два года",
      "2 рекомендации, мотивационное письмо, CV"
    ],
    deadlines: [{ date: "2027-02-15", label: "Fall 2027", estimate: false }],
    money: "$68,670 в год (год на странице не указан). Сбор за заявку на Fall 2027 не берут. Оплата — через «Болашак».",
    why: "Топ-вуз из списка «Болашака», AI-трек; высокий конкурс — вариант «мечта».",
    chance: "low",
    chanceWhy: "Очень сильный конкурс; нужен IELTS 7.0.",
    other: [
      { name: "MSE Data Science", field: "ds", chance: "low",
        req: ["GRE не нужен, сбор за заявку не берут", "Очень высокий конкурс"],
        deadlines: [{ date: "2027-01-15", label: "Fall 2027", estimate: false }],
        money: "68 670 $ в год; покрытие — через «Болашак».",
        src: [{ t: "Data Science MSE", u: "https://engineering.jhu.edu/ams/academics/graduate-studies/masters-data-science/" }] }
    ],
    sources: [
      { t: "MSE Computer Science", u: "https://www.cs.jhu.edu/academic-programs/graduate-studies/mse-programs/" },
      { t: "Требования", u: "https://www.cs.jhu.edu/academic-programs/graduate-studies/masters-computer-science/admissions/" },
      { t: "FAQ", u: "https://www.cs.jhu.edu/academic-programs/graduate-studies/masters-computer-science/mse-faqs/" }
    ],
    unverified: "Освобождение от IELTS по диплому на английском."
  },

  // ---------- Канада ----------
  {
    id: "calgary", region: "us", city: "Калгари", cityKey: "calgary", country: "Канада",
    uni: "University of Calgary", top: true,
    programs: [{ name: "Master of Data Science and Analytics (MDSA), 12 месяцев, со стажировкой", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "no", deg3Note: "Профессиональные магистратуры требуют 4-летний бакалавриат.", deg3Src: { t: "Calgary — требования", u: "https://science.ucalgary.ca/future-students/professional-programs/application-information" },
    requirements: [
      "GPA от 3.0 из 4.0 за последние два года учёбы",
      "Курсы по программированию, статистике и матанализу/линейной алгебре — каждый на B и выше",
      "Английский — по правилам Faculty of Science (не проверено)"
    ],
    deadlines: [{ date: "2027-03-01", label: "Сентябрь, иностранцы (год не указан)", estimate: true }],
    money: "Стоимость не подтверждена. Оплата — через «Болашак».",
    why: "Короткая практическая программа по Data Science, порог считают по последним двум годам. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Подходите, если средний балл за последние два года от 3.0 и профильные курсы не ниже B.",
    other: [
      { name: "Master of Information Security and Privacy (MISP)", field: "sec", chance: "mid",
        req: ["4-летний бакалавр", "Минимум 3.00 за последние 60 кредитов"],
        deadlines: [{ date: "2027-03-01", label: "Fall 2027, иностранцы", estimate: false }],
        money: "Платно, оплата за курс; покрытие — через «Болашак».",
        src: [{ t: "Professional programs — сроки", u: "https://science.ucalgary.ca/future-students/professional-programs/application-information" }] }
    ],
    sources: [{ t: "MDSA", u: "https://grad.ucalgary.ca/future-students/graduate/discover-opportunities/explore-programs/data-science-and-analytics-mdsa-course" }],
    unverified: "Английский, стоимость, сбор за заявку."
  },
  {
    id: "western", region: "us", city: "Лондон (Онтарио)", cityKey: "londonon", country: "Канада",
    uni: "Western University", top: false,
    programs: [
      { name: "MSc Computer Science (course-based)", best: true },
      { name: "Master of Data Analytics" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "no", deg3Note: "MSc CS требует 4-летний Honours-диплом или эквивалент; Western предупреждает, что часть 3-летних дипломов не подходит.", deg3Src: { t: "Western CS — программа", u: "https://grad.uwo.ca/admissions/programs/program.cfm?p=37" },
    requirements: [
      "MSc CS: средний балл не ниже 78% (B+)",
      "IELTS Academic 6.5, каждая часть не ниже 6",
      "MDA: математика, статистика и программирование в бакалавриате; возможно собеседование"
    ],
    deadlines: [
      { date: "2027-01-31", label: "Master of Data Analytics — последний срок для иностранцев (год не указан)", estimate: true },
      { date: "2027-02-15", label: "MSc CS — для иностранцев (год не указан)", estimate: true }
    ],
    money: "Стоимость не подтверждена. Оплата — через «Болашак».",
    why: "Есть вариант без диссертации (по курсам). Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Порог 78%: всё зависит от того, как вуз переведёт казахстанскую шкалу.",
    sources: [
      { t: "MSc Computer Science", u: "https://grad.uwo.ca/admissions/program.cfm?p=37" },
      { t: "Master of Data Analytics", u: "https://grad.uwo.ca/admissions/program.cfm?p=272" }
    ],
    unverified: "Стоимость, сбор за заявку, требования MDA к английскому."
  },
  {
    id: "dal", region: "us", city: "Галифакс", cityKey: "halifax", country: "Канада",
    uni: "Dalhousie University", top: false,
    programs: [{ name: "Master of Applied Computer Science (MACSc), со стажировкой", best: true }],
    funding: "paid", bolashak: true, moi: "likely",
    deg3: "no", deg3Note: "Нужен эквивалент 4-летнего бакалавриата.", deg3Src: { t: "MACSc", u: "https://www.dal.ca/study/programs/graduate-professional/applied-computer-science-macsc.html" },
    requirements: [
      "GPA от 3.0, важнее технические курсы",
      "IELTS 7 / TOEFL 92 — «если требуется»",
      "Обязательное собеседование"
    ],
    deadlines: [{ date: "2027-04-01", label: "Сентябрь, иностранцы (год не указан)", estimate: true }],
    money: "Стоимость не указана. Оплата — через «Болашак».",
    why: "Прикладная программа со стажировкой и поздним сроком подачи. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Помогут проекты и собеседование; смотрят прежде всего технические курсы.",
    sources: [{ t: "MACSc", u: "https://www.dal.ca/academics/programs/graduate/applied-computer-science.html" }],
    unverified: "Когда IELTS не нужен, стоимость, сбор за заявку."
  },

  // ---------- Великобритания: второй круг ----------
  {
    id: "abdn", region: "eu", city: "Абердин", cityKey: "aberdeen", country: "Великобритания",
    uni: "University of Aberdeen", top: true,
    programs: [{ name: "MSc Artificial Intelligence (12 месяцев)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "Для Казахстана: минимум «Bakalavr, Specialist Diploma, Magister».", deg3Src: { t: "Aberdeen — Казахстан", u: "https://www.abdn.ac.uk/study/international/country-territory/kazakhstan/entry/" },
    requirements: [
      "Диплом по Computing Science на уровне 2:2",
      "Таблица для Казахстана (шкала 4.0): 2:2 = 2.80–3.19, 2:1 = 3.20–3.66",
      "Python, алгоритмы, структуры данных",
      "IELTS 6.5 (Writing 6.0, остальные части 5.5)"
    ],
    deadlines: [{ date: "2027-08-01", label: "Сентябрь 2027 — желательно подать тем, кому нужна виза", estimate: false }],
    money: "£26,250 за 2027/28; с Aberdeen Global Scholarship (£8,000) — £18,250. Оплата — через «Болашак».",
    why: "Официальная таблица для Казахстана — сразу видно, проходите ли вы. Годичная программа, поздний срок. Есть в списке «Болашака».",
    chance: "high",
    chanceWhy: "Нужен уровень 2:2; по таблице вуза для Казахстана профиль подходит.",
    sources: [
      { t: "MSc Artificial Intelligence", u: "https://www.abdn.ac.uk/study/postgraduate-taught/degree-programmes/1034/artificial-intelligence/" },
      { t: "Требования для Казахстана", u: "https://www.abdn.ac.uk/study/international/country-territory/kazakhstan/entry/" },
      { t: "Английский", u: "https://www.abdn.ac.uk/study/international/english/postgraduate-english-requirements/" },
      { t: "Сроки на сентябрь", u: "https://www.abdn.ac.uk/study/postgraduate-taught/dates/september-dates/" }
    ],
    unverified: ""
  },
  {
    id: "lboro", region: "eu", city: "Лафборо", cityKey: "loughborough", country: "Великобритания",
    uni: "Loughborough University", top: true,
    programs: [
      { name: "MSc Artificial Intelligence", best: true },
      { name: "MSc Computer Science" },
      { name: "MSc Data Science" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Есть таблица пересчёта оценок для Казахстана; срок не оговорён.", deg3Src: { t: "Loughborough — Казахстан", u: "https://www.lboro.ac.uk/international/country/kazakhstan/applicationinformation/" },
    requirements: [
      "2:2 по компьютерной специальности, пройдены курсы программирования",
      "Таблица для Казахстана (шкала 4.0): 2:1 = 3.0, 2:2 = 2.6",
      "IELTS 6.5, каждая часть не ниже 6.0"
    ],
    deadlines: [],
    money: "£31,750 за 2027/28. Оплата — через «Болашак».",
    why: "Мягкий перевод казахстанской шкалы: для 2:2 достаточно 2.6 из 4.0. Есть в списке «Болашака».",
    chance: "high",
    chanceWhy: "По таблице вуза проходите с запасом; нужен IELTS 6.5 без частей ниже 6.0.",
    sources: [
      { t: "MSc Artificial Intelligence (и таблица для Казахстана)", u: "https://www.lboro.ac.uk/study/postgraduate/masters-degrees/artificial-intelligence/" },
      { t: "Английский", u: "https://www.lboro.ac.uk/international/applicants/english/" }
    ],
    unverified: "Срок подачи для иностранцев."
  },
  {
    id: "dundee", region: "eu", city: "Данди", cityKey: "dundee", country: "Великобритания",
    uni: "University of Dundee", top: false,
    programs: [{ name: "MSc Artificial Intelligence (12 месяцев)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "На страницах программ для Казахстана указан Bakalavr.", deg3Src: { t: "Dundee — Казахстан", u: "https://www.dundee.ac.uk/countries/kazakhstan" },
    requirements: [
      "2:2 по computing, IT, software engineering или близкой специальности",
      "IELTS 6.5 (Writing 6.0, Speaking 6.0, Listening и Reading 5.5)"
    ],
    deadlines: [],
    money: "£23,700 в год (год на странице не указан). Оплата — через «Болашак».",
    why: "Старты в сентябре 2027 и январе 2028 — запасной вариант, если «Болашак» не успеет к осени. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Нужен уровень 2:2, но перевод казахстанского GPA у этого вуза не найден.",
    sources: [
      { t: "MSc Artificial Intelligence", u: "https://www.dundee.ac.uk/postgraduate/artificial-intelligence" },
      { t: "Требования", u: "https://www.dundee.ac.uk/postgraduate/artificial-intelligence/entry-requirements" },
      { t: "Стоимость", u: "https://www.dundee.ac.uk/postgraduate/artificial-intelligence/fees-and-funding" }
    ],
    unverified: "Перевод GPA для Казахстана, срок подачи."
  },

  // ---------- Нидерланды, Скандинавия, Италия, Венгрия ----------
  {
    id: "twente", region: "eu", city: "Энсхеде", cityKey: "enschede", country: "Нидерланды",
    uni: "University of Twente", top: false,
    programs: [{ name: "MSc Computer Science (2 года)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "cond", deg3Note: "Обязательна проверка диплома (eligibility check); по таблице вуза часть 3-летних дипломов принимают только с отличием.", deg3Src: { t: "Twente — международные дипломы", u: "https://www.utwente.nl/en/education/master/admission-requirements/" },
    requirements: [
      "Если страны нет в таблице — средний балл не ниже 70% от максимума",
      "В бакалавриате: от 60 ECTS по CS, от 20 ECTS математики, от 15 ECTS исследовательских проектов",
      "IELTS 6.5, каждая часть не ниже 6.0",
      "Сбор за заявку €100; обязательная проверка соответствия на сайте"
    ],
    deadlines: [{ date: "2027-05-01", label: "Сентябрь, граждане вне ЕЭЗ (год не указан)", estimate: true }],
    money: "Сбор €100. Стоимость обучения не подтверждена. Есть поиск стипендий вуза. Оплата — через «Болашак».",
    why: "Сильная техническая школа, поздний срок. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Порог по оценкам мягкий (70%); риск — набрать нужные кредиты по исследовательским проектам.",
    other: [
      { name: "MSc Computer Science — специализация Cyber Security", field: "sec", chance: "mid",
        req: ["IELTS 6.5 (каждая часть ≥6.0)", "Специализация внутри той же магистратуры CS"],
        deadlines: [{ date: "2027-05-01", label: "Non-EU, старт сентябрь 2027", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "MSc Computer Science", u: "https://www.utwente.nl/en/education/master/programmes/computer-science/" }] }
    ],
    sources: [
      { t: "MSc Computer Science", u: "https://www.utwente.nl/en/education/master/programmes/computer-science/" },
      { t: "Требования для иностранцев", u: "https://www.utwente.nl/en/education/master/programmes/computer-science/admission/admission-international/" },
      { t: "Сроки", u: "https://www.utwente.nl/en/education/master/application-admission/master-deadlines/" },
      { t: "Стипендии", u: "https://www.utwente.nl/en/education/scholarship-finder/?edutype=ACADEMIC_MASTER" }
    ],
    unverified: "Стоимость, правило для Казахстана в таблице, стипендия для Казахстана."
  },
  {
    id: "helsinki", region: "eu", city: "Хельсинки", cityKey: "helsinki", country: "Финляндия",
    uni: "University of Helsinki", top: false,
    programs: [{ name: "Master's Programme in Data Science (2 года, 120 ECTS)", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "yes", deg3Note: "Нужен бакалавриат, который даёт право на магистратуру в стране выдачи.", deg3Src: { t: "Helsinki — eligibility", u: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/apply-international-masters-programmes/eligibility-apply" },
    requirements: ["Бакалавр с курсами, относящимися к программе", "Подтверждение английского; критерии — на Studyinfo.fi (не проверено)"],
    deadlines: [{ date: "2027-01-19", label: "Приём заявок 05–19.01.2027, приём на осень 2027", estimate: false }],
    money: "15 000 € в год для non-EU. Стипендии вуза — скидка 50% или 100% на обучение (чаще 50%). Оплата — через «Болашак».",
    why: "Сильный европейский вуз с собственными стипендиями. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Data Science хорошо ложится на CS-диплом; риск — английский нужен уже к 19.01.",
    sources: [
      { t: "Data Science — программа и сроки", u: "https://www.helsinki.fi/en/degree-programmes/data-science-masters-programme" },
      { t: "Подача на магистратуру", u: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes" },
      { t: "Стоимость и стипендии", u: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme" }
    ],
    unverified: "Минимальный балл английского и академические критерии (Studyinfo.fi)."
  },
  {
    id: "kth", region: "eu", city: "Стокгольм", cityKey: "stockholm", country: "Швеция",
    uni: "KTH Royal Institute of Technology", top: false,
    programs: [
      { name: "MSc Machine Learning", best: true },
      { name: "MSc Computer Science" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "no", deg3Note: "Для Казахстана общим требованиям соответствует только Bakalavr «не менее 4 лет».", deg3Src: { t: "University Admissions — Казахстан", u: "https://www.universityadmissions.se/en/apply-to-masters/provide-application-documents-masters/country-instructions/kazakhstan/" },
    requirements: [
      "Бакалавриат, равный шведскому; выпускники 2027 года могут подавать",
      "IELTS 6.5, каждая часть не ниже 5.5 (обучение на английском в Казахстане не засчитывается)",
      "Конкурсный отбор по баллам 1–75: оценки, вуз, английский, мотивация"
    ],
    deadlines: [
      { date: "2027-01-15", label: "Заявка на universityadmissions.se", estimate: false },
      { date: "2027-02-01", label: "Документы и сбор SEK 900", estimate: false }
    ],
    money: "Большинство двухлетних программ — около SEK 385,000 за весь срок. Есть KTH Scholarship. Оплата — через «Болашак».",
    why: "Один из сильнейших технических вузов Европы, программа по машинному обучению. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Берут около 31% подходящих кандидатов; очень высокий конкурс по оценкам.",
    sources: [
      { t: "Как подать", u: "https://www.kth.se/en/studies/master/admissions/how-to-apply-for-masters-studies-1.68487" },
      { t: "Требования", u: "https://www.kth.se/en/studies/master/admissions/entry-requirements-for-master-s-studies-1.6915" },
      { t: "Стоимость", u: "https://www.kth.se/en/studies/master/admissions/application-and-tuition-fees-for-master-s-studies-1.65817" },
      { t: "Английский (UA)", u: "https://www.universityadmissions.se/en/entry-requirements/english-language-requirements/" },
      { t: "Документы из Казахстана (UA)", u: "https://www.universityadmissions.se/en/apply-to-masters/provide-application-documents-masters/country-instructions/kazakhstan/" }
    ],
    unverified: "Точная стоимость программ ML и CS."
  },
  {
    id: "sapienza", region: "eu", city: "Рим", cityKey: "rome", country: "Италия",
    uni: "Sapienza University of Rome", top: false,
    programs: [
      { name: "MSc Artificial Intelligence and Robotics", best: true },
      { name: "MSc Data Science" }
    ],
    funding: "income", bolashak: true, moi: "unknown",
    deg3: "likely", deg3Note: "В Италии магистратура идёт после 3-летнего бакалавриата; точные условия — в call.",
    requirements: [
      "Бакалавриат от 3 лет по профильной специальности",
      "Английский или итальянский на уровне B2",
      "Предварительный отбор: €30 за заявку, не больше 2 заявок"
    ],
    deadlines: [{ date: "2027-05-15", label: "Предотбор для граждан вне ЕС (в цикле 2026/27 — 15.05.2026)", estimate: true }],
    money: "Обучение €300–1,500 в год в зависимости от страны проживания.",
    why: "Очень дёшево даже без стипендии. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Требования конкретных программ и сроки 2027/28 ещё не опубликованы.",
    sources: [
      { t: "Поступление для иностранцев", u: "https://www.uniroma1.it/en/pagina/applying-sapienza-international-student" },
      { t: "Приём 2026/27 (сроки прошлого цикла)", u: "https://www.uniroma1.it/en/pagina/international-admissions-2026-2027" }
    ],
    unverified: "Страницы программ, минимальный балл, IELTS, сроки 2027/28."
  },
  {
    id: "szeged", region: "eu", city: "Сегед", cityKey: "szeged", country: "Венгрия",
    uni: "University of Szeged", top: false,
    programs: [{ name: "MSc Computer Science", best: true }],
    funding: "full", bolashak: true, moi: "unknown",
    deg3: "likely", deg3Note: "Отдельного запрета на 3-летние дипломы не найдено.",
    requirements: [
      "Бакалавриат по CS или близкой специальности",
      "IELTS 5.5 / TOEFL iBT 72",
      "Онлайн-собеседование и две рекомендации"
    ],
    deadlines: [{ date: "2027-01-15", label: "Stipendium Hungaricum", estimate: false }],
    money: "Через Stipendium Hungaricum — бесплатно. Без стипендии — €4,100 за семестр, сбор €79 и вступительный экзамен €100.",
    why: "Самый низкий порог по английскому; есть и в Stipendium Hungaricum, и в списке «Болашака».",
    chance: "high",
    chanceWhy: "Требования мягкие, профиль подходит.",
    sources: [
      { t: "MSc Computer Science", u: "https://www.u-szeged.hu/english/study-programmes/computer-science-msc" },
      { t: "Стоимость", u: "https://www.u-szeged.hu/english/admissions/tuition-fees" },
      { t: "Stipendium Hungaricum 2027/28 (PDF)", u: "https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/BA_MA_OTM_Call_for_Applications_2027_28.pdf" }
    ],
    unverified: "Страница программы давно не обновлялась — проверить в заявке SH."
  },

  // ---------- Австралия и Новая Зеландия ----------
  {
    id: "curtin", region: "oc", city: "Перт", cityKey: "perth", country: "Австралия",
    uni: "Curtin University", top: true,
    programs: [
      { name: "Master of Artificial Intelligence (1 год)", best: true },
      { name: "Master of Computing, специализация AI (2 года)" }
    ],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "cond", deg3Note: "Master of AI (1 год) требует 4-летний бакалавриат; 2-летний Master of Computing — правило не найдено.",
    requirements: [
      "Master of AI: 4-летний бакалавриат по IT / Computational Science / Engineering",
      "IELTS Academic 6.0, каждая часть не ниже 6.0",
      "Минимальный балл на странице не указан"
    ],
    deadlines: [
      { date: "2027-07-01", label: "Семестр 2 2027 — конец подачи", estimate: false },
      { date: "2028-01-27", label: "Семестр 1 2028 — конец подачи", estimate: false }
    ],
    money: "Стоимость для иностранцев не подтверждена (на странице только цена для граждан Австралии). Оплата — через «Болашак».",
    why: "Годичная AI-магистратура для 4-летних дипломов, самый низкий IELTS среди сильных вариантов, старт в феврале 2028 удобен под «Болашак». Есть в списке «Болашака».",
    chance: "high",
    chanceWhy: "Подходите по типу диплома, порог по баллу не указан, IELTS 6.0.",
    sources: [
      { t: "Master of Artificial Intelligence", u: "https://curtin.edu.au/study/offering/course-pg-master-of-artificial-intelligence--mc-aintl/" },
      { t: "Master of Computing", u: "https://www.curtin.edu.au/study/offering/course-pg-master-of-computing--mc-comp/" },
      { t: "Английский", u: "https://www.curtin.edu.au/study/applying/english-language-requirements/" }
    ],
    unverified: "Стоимость для иностранцев, освобождение от IELTS."
  },
  {
    id: "auckland", region: "oc", city: "Окленд", cityKey: "auckland", country: "Новая Зеландия",
    uni: "University of Auckland", top: false,
    programs: [
      { name: "Master of Data Science", best: true },
      { name: "Master of Artificial Intelligence" }
    ],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Нужен бакалавр или признанный зарубежный эквивалент; для Казахстана правило не опубликовано.", deg3Src: { t: "Auckland — требования к магистратуре", u: "https://www.auckland.ac.nz/en/study/applications-and-admissions/entry-requirements/postgraduate-entry-requirements/research-postgraduate-entry-requirements.html" },
    requirements: [
      "Средний балл по шкале вуза (GPE) от 4.0 — перевод казахстанского GPA не проверен",
      "Data Science (180 баллов): CS + статистика в бакалавриате",
      "IELTS 6.5, каждая часть не ниже 6.0"
    ],
    deadlines: [{ date: "2027-07-04", label: "Master of Data Science, старт 19.07.2027", estimate: false }],
    money: "2027: Data Science — NZ$58,258 в год, AI — около NZ$57,292 в год, плюс сбор на студенческие услуги. Оплата — через «Болашак».",
    why: "Сильнейший вуз Новой Зеландии; старт AI в феврале 2028 совпадает с циклом «Болашака». Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Неизвестно, как вуз переведёт казахстанский GPA в GPE.",
    sources: [
      { t: "Master of Data Science", u: "https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/master-of-data-science-mdats.html" },
      { t: "Master of AI", u: "https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/master-of-artificial-intelligence--mai-.html" }
    ],
    unverified: "Перевод GPA в GPE, срок подачи на 2028."
  },

  // ---------- Добавлено после ручной проверки (14.12.2026) ----------
  // США
  {
    id: "osu", region: "us", city: "Колумбус", cityKey: "columbus", country: "США",
    uni: "The Ohio State University", top: true,
    programs: [{ name: "MS Computer Science and Engineering", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "no", deg3Note: "Graduate School: «3-летний диплом не допускается» (только после магистратуры или доп. года учёбы).", deg3Src: { t: "OSU Graduate School Handbook", u: "https://gradsch.osu.edu/graduate-school-handbook-gsh/gsh-section-2-admissions" },
    requirements: [
      "Минимальный cGPA 3.0; у большинства принятых — около 3.5",
      "GRE не требуется",
      "3 рекомендательных письма",
      "Иностранцев принимают только на осенний семестр"
    ],
    deadlines: [{ date: "2027-01-15", label: "Осень 2027 — приём заявок закрывается", estimate: false }],
    money: "Стоимость на странице не проверена. Оплата — через «Болашак».",
    why: "Сильный и большой CS-факультет в США, без GRE. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Формальный минимум 3.0, но у большинства принятых около 3.5 — высокий конкурс.",
    sources: [{ t: "CSE Graduate Admissions", u: "https://cse.osu.edu/graduate/cse-graduate-admissions" }],
    unverified: "Стоимость, требования к английскому, принимают ли MOI."
  },
  {
    id: "pitt", region: "us", city: "Питтсбург", cityKey: "pittsburgh", country: "США",
    uni: "University of Pittsburgh", top: true,
    programs: [{ name: "MS Computer Science (30 кредитов)", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "cond", deg3Note: "SCI решает индивидуально; может попросить внешнюю оценку диплома.", deg3Src: { t: "Pitt SCI FAQ", u: "https://www.sci.pitt.edu/admissions/graduate-admissions-faqs" },
    requirements: [
      "Средний балл B (3.0) или выше",
      "GRE по желанию",
      "Базовые курсы: математический анализ, линейная алгебра, теория вероятностей и статистика"
    ],
    deadlines: [{ date: "2027-02-15", label: "Осень — для иностранных и местных (год на странице не указан)", estimate: true }],
    money: "Стоимость на странице не проверена. Оплата — через «Болашак».",
    why: "Поздний срок (февраль) и формальный порог 3.0. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Порог 3.0 указан прямо; GRE не обязателен.",
    other: [
      { name: "MS Information Science (есть трек Cybersecurity & Privacy)", field: "is", chance: "mid",
        req: ["Минимум B (3.0)", "Нужны курсы: ООП, вероятность и статистика, линейная алгебра — есть в транскрипте", "GRE не обязателен"],
        deadlines: [{ date: "2027-02-15", label: "Осень, иностранцы (год не указан)", estimate: true }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "MS Information Science", u: "https://www.sci.pitt.edu/academics/masters-degrees/information-science-ms" }] }
    ],
    sources: [{ t: "MS in Computer Science", u: "https://www.sci.pitt.edu/academics/masters-degrees/computer-science-ms" }],
    unverified: "Требования к английскому (на странице нет), стоимость."
  },
  {
    id: "rutgers", region: "us", city: "Нью-Брансуик", cityKey: "newbrunswick", country: "США",
    uni: "Rutgers University–New Brunswick", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "no", deg3Note: "Справочник School of Graduate Studies требует минимум эквивалент 4-летнего бакалавриата (PDF не открылся, по поиску).", deg3Src: { t: "Rutgers SGS Handbook (PDF)", u: "https://grad.rutgers.edu/sites/default/files/2025-10/SGS-Handbook.pdf" },
    requirements: [
      "Минимального GPA нет",
      "GRE по желанию, но для иностранцев «настоятельно рекомендуется»",
      "Не менее 3 рекомендаций",
      "Большой список обязательных базовых курсов"
    ],
    deadlines: [{ date: "2027-02-01", label: "Осень, иностранные заявители (год на странице не указан)", estimate: true }],
    money: "Стоимость на странице не проверена. Оплата — через «Болашак».",
    why: "Нет формального порога по GPA. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Иностранцам советуют GRE; высокие требования к базовым курсам.",
    other: [
      { name: "MS Data Science (Statistics)", field: "ds", chance: "high",
        req: ["3 рекомендации", "GRE/GMAT не обязательны", "Английский: TOEFL/IELTS/Duolingo или справка об обучении на английском (MOI)"],
        deadlines: [{ date: "2027-09-01", label: "Fall 2027 (поздний срок)", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "Data Science MS — сроки", u: "https://grad.admissions.rutgers.edu/GraduateProgram/Detail.aspx?id=a501U0000004gN3QAI" }] }
    ],
    sources: [{ t: "Требования MS", u: "https://www.cs.rutgers.edu/academics/graduate/m-s-program/admission-requirements" }],
    unverified: "Требования к английскому, стоимость."
  },
  {
    id: "arizona", region: "us", city: "Тусон", cityKey: "tucson", country: "США",
    uni: "University of Arizona", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "unknown", deg3Note: "Общего правила нет; College of Information Science принимает 3-летний диплом при 120 кредит-часах. Для CS не найдено.", deg3Src: { t: "Arizona — FAQ", u: "https://grad.arizona.edu/admissions/faqs" },
    requirements: [
      "Типичный минимальный GPA — 3.2",
      "GRE по желанию на осень 2027",
      "Условного зачисления нет"
    ],
    deadlines: [{ date: "2027-01-15", label: "Осень, иностранные заявители", estimate: false }],
    money: "Стоимость на странице не проверена. Оплата — через «Болашак».",
    why: "Без GRE. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Типичный минимум программы — 3.2; условного зачисления нет.",
    sources: [
      { t: "Требования", u: "https://cs.arizona.edu/graduate/prospective-students/admission-requirements" },
      { t: "Сроки", u: "https://cs.arizona.edu/graduate/prospective-students/application-deadlines" }
    ],
    unverified: "Требования к английскому, стоимость."
  },
  {
    id: "msu", region: "us", city: "Ист-Лансинг", cityKey: "eastlansing", country: "США",
    uni: "Michigan State University", top: false,
    programs: [{ name: "MS Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    deg3: "no", deg3Note: "MSU «как правило, не принимает» 3-летний бакалавриат.", deg3Src: { t: "MSU — Quick Tips", u: "https://grad.msu.edu/admissions/apply/international-applicants/quick-tips" },
    requirements: [
      "GPA, как правило, не ниже 3.2",
      "GRE рекомендуется, но не обязателен"
    ],
    deadlines: [],
    money: "Стоимость на странице не проверена. Оплата — через «Болашак».",
    why: "Крупный исследовательский вуз, GRE не обязателен. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Обычный порог программы — 3.2.",
    sources: [{ t: "MS Computer Science", u: "https://engineering.msu.edu/academics/majors-degrees/computer-science-ms" }],
    unverified: "Срок подачи, английский, стоимость."
  },
  {
    id: "ucsc", region: "us", city: "Санта-Крус", cityKey: "santacruz", country: "США",
    uni: "UC Santa Cruz", top: true,
    programs: [{ name: "MS Computer Science and Engineering", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "no", deg3Note: "С 3-летним дипломом нужен ещё постдипломный диплом или магистратура.", deg3Src: { t: "UCSC — иностранцы", u: "https://graduateadmissions.ucsc.edu/help-for-applicants/international-applicant-information/" },
    requirements: [
      "IELTS overall 7 или TOEFL iBT 89",
      "Средний балл и сбор за заявку на официальной странице не проверены"
    ],
    deadlines: [{ date: "2027-01-26", label: "CSE M.S. — срок подачи", estimate: false }],
    money: "Стоимость не проверена. Оплата — через «Болашак».",
    why: "Калифорнийский университет (UC) в Кремниевой долине. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Нужен 4-летний бакалавриат — с 3-летним дипломом AITU напрямую не возьмут. Нужен IELTS 7 до 26.01 — очень сжатые сроки.",
    sources: [
      { t: "Сроки подачи", u: "https://graduateadmissions.ucsc.edu/application-deadlines/" },
      { t: "Требования к тестам", u: "https://graduateadmissions.ucsc.edu/test-score-requirements/" }
    ],
    unverified: "Минимальный балл, сбор за заявку, стоимость."
  },

  // Нидерланды
  {
    id: "leiden", region: "eu", city: "Лейден", cityKey: "leiden", country: "Нидерланды",
    uni: "Leiden University", top: true,
    programs: [{ name: "MSc Computer Science", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Нужен BA/BSc или эквивалент; про срок не сказано.", deg3Src: { t: "Leiden — требования", u: "https://www.universiteitleiden.nl/en/education/admission-and-application/masters/admission-requirements" },
    requirements: [
      "Иностранный бакалавриат по CS: не меньше 90 EC курсов и проектов по CS (если меньше — подавать не советуют)",
      "IELTS Academic 6.5, каждая часть не ниже 6.0",
      "Сбор €100 за заявку (до 3 программ)"
    ],
    deadlines: [{ date: "2027-04-01", label: "Сентябрь, если нужна виза — подать до 1 апреля", estimate: false }],
    money: "2027–2028: €23,300 в год для граждан вне ЕЭЗ. Оплата — через «Болашак».",
    why: "Старейший университет Нидерландов, поздний срок. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Главное условие — 90 EC по CS; профиль подходит, решает приёмная комиссия.",
    sources: [
      { t: "Требования", u: "https://www.universiteitleiden.nl/en/education/study-programmes/master/computer-science/admission-and-application/admission-requirements" },
      { t: "Сроки", u: "https://www.universiteitleiden.nl/en/education/study-programmes/master/computer-science/admission-and-application/application-deadlines" },
      { t: "Стоимость", u: "https://www.universiteitleiden.nl/en/education/study-programmes/master/computer-science/admission-and-application/tuition-fees" }
    ],
    unverified: "Как пересчитают казахстанские кредиты в EC."
  },
  {
    id: "vu", region: "eu", city: "Амстердам", cityKey: "amsterdam", country: "Нидерланды",
    uni: "Vrije Universiteit Amsterdam", top: false,
    programs: [{ name: "MSc Artificial Intelligence", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "yes", deg3Note: "Нужен эквивалент голландского академического бакалавриата (сам он 3-летний); оценка — по Nuffic.", deg3Src: { t: "VU — иностранный диплом", u: "https://vu.nl/en/education/more-about/admissible-non-dutch-diploma-master" },
    requirements: [
      "Бакалавриат по AI или CS, минимум 18 ECTS по AI-предметам",
      "GRE / GMAT не нужны",
      "Сбор €100 за заявку"
    ],
    deadlines: [{ date: "2027-04-01", label: "Граждане вне ЕС, которым нужна виза", estimate: false }],
    money: "Плата за 2027–2028 — в официальной таблице VU (PDF, ссылка ниже). Оплата — через «Болашак».",
    why: "Магистратура по AI в Амстердаме, без GRE. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Нужно набрать 18 ECTS AI-предметов; профиль (CV, ML) подходит.",
    sources: [
      { t: "MSc AI — поступление", u: "https://vu.nl/en/education/master/artificial-intelligence/admissions" },
      { t: "Сроки", u: "https://vu.nl/en/education/more-about/apply-masters-programme" },
      { t: "Стоимость", u: "https://vu.nl/en/education/more-about/tuition-fee-rates-masters" }
    ],
    unverified: "Точная плата для граждан вне ЕЭЗ, баллы IELTS."
  },
  {
    id: "radboud", region: "eu", city: "Неймеген", cityKey: "nijmegen", country: "Нидерланды",
    uni: "Radboud University", top: false,
    programs: [{ name: "MSc Computing Science — Data Science and AI", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Отдельного правила о 3-летних дипломах не найдено.",
    requirements: [
      "Бакалавриат по CS или AI, равный нидерландскому университетскому",
      "Не меньше 12 кредитов математики и 12 кредитов теоретической CS, программирование",
      "Дипломная работа не меньше 10 EC",
      "Программа теоретическая и требует сильной математики"
    ],
    deadlines: [
      { date: "2027-01-31", label: "Срок, если нужна стипендия Radboud", estimate: false },
      { date: "2027-04-01", label: "Сентябрь 2027 — срок подачи", estimate: false }
    ],
    money: "2027–2028: €19,555 в год для граждан вне ЕЭЗ (может измениться). Оплата — через «Болашак».",
    why: "Поздний срок, специализация по данным и AI. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Смотрят прежде всего на математику и CS-курсы в транскрипте.",
    sources: [
      { t: "Поступление", u: "https://www.ru.nl/en/education/masters/data-science-and-ai/admission-and-application" },
      { t: "Стоимость", u: "https://www.ru.nl/en/education/masters/data-science-and-ai/tuition" }
    ],
    unverified: "Баллы IELTS."
  },
  {
    id: "tue", region: "eu", city: "Эйндховен", cityKey: "eindhoven", country: "Нидерланды",
    uni: "Eindhoven University of Technology (TU/e)", top: false,
    programs: [{ name: "MSc Computer Science and Engineering (2 года)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Правило «минимум 4 года» на сайте TU/e указано только для Индии.",
    requirements: [
      "С иностранным дипломом по CS — решение приёмной комиссии",
      "Недостающих кредитов должно быть не больше 15"
    ],
    deadlines: [{ date: "2027-05-01", label: "Старт в сентябре — срок 1 мая (год не указан)", estimate: true }],
    money: "Стоимость не подтверждена. Оплата — через «Болашак».",
    why: "Технический университет с поздним сроком подачи. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Решает комиссия; минимальный балл на проверенных страницах не указан.",
    other: [
      { name: "MSc Data Science and Artificial Intelligence", field: "ds", chance: "mid",
        req: ["Ожидается 4-летний бакалавр", "Нужны матанализ, линейная алгебра, вероятность и статистика, программирование"],
        deadlines: [{ date: "2027-05-01", label: "Подача, старт сентябрь", estimate: false }],
        money: "Платно; покрытие — через «Болашак».",
        src: [{ t: "MSc DS&AI", u: "https://www.tue.nl/en/education/graduate-school/master-data-science-and-artificial-intelligence" }] }
    ],
    sources: [
      { t: "MSc CSE", u: "https://www.tue.nl/en/education/graduate-school/master-computer-science-and-engineering" },
      { t: "Требования", u: "https://educationguide.tue.nl/programs/graduate-school/masters-programs/computer-science-and-engineering/admission/" }
    ],
    unverified: "Минимальный балл, IELTS, стоимость."
  },

  // Австралия
  {
    id: "monash", region: "oc", city: "Мельбурн", cityKey: "melbourne", country: "Австралия",
    uni: "Monash University", top: true,
    programs: [{ name: "Master of Artificial Intelligence (1,5–2 года)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Нужен бакалавр «или эквивалент»; с 3-летним дипломом магистратура может быть длиннее.", deg3Src: { t: "Monash — уровни входа", u: "https://www.monash.edu/admissions/entry-requirements/graduate-courses" },
    requirements: [
      "Уровень 2 (1,5 года): IT-бакалавриат со средним баллом credit (60%)",
      "Уровень 1 (2 года): любой бакалавриат со средним баллом 60%",
      "IELTS Academic 6.5, каждая часть не ниже 6.0"
    ],
    deadlines: [],
    money: "2027: A$60,040 за год обучения. Оплата — через «Болашак».",
    why: "Сильный австралийский вуз; порог 60% — один из самых мягких. Старт в феврале или июле. Есть в списке «Болашака».",
    chance: "high",
    chanceWhy: "Формальный порог 60% и профильный диплом.",
    sources: [{ t: "Master of AI (иностранцы)", u: "https://www.monash.edu/study/courses/find-a-course/artificial-intelligence-c6007?international=true" }],
    unverified: "Срок подачи, перевод казахстанского GPA в проценты."
  },
  {
    id: "unsw", region: "oc", city: "Сидней", cityKey: "sydney", country: "Австралия",
    uni: "UNSW Sydney", top: true,
    programs: [{ name: "Master of Information Technology (2 года)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Нужен признанный бакалавр или эквивалент; для Казахстана правило не опубликовано.",
    requirements: [
      "Бакалавриат по CS / IT / AI со средневзвешенным баллом от 65%",
      "Старт в Term 1, 2 или 3"
    ],
    deadlines: [],
    money: "2026: A$65,500 за первый год, A$136,500 за весь курс (на 2027 не опубликовано). Оплата — через «Болашак».",
    why: "Сильнейший инженерный факультет Австралии; три старта в год. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Порог 65% — пересчёт казахстанского GPA делает вуз.",
    sources: [{ t: "Master of IT", u: "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology?studentType=International" }],
    unverified: "Срок подачи, IELTS, плата на 2027."
  },
  {
    id: "uq", region: "oc", city: "Брисбен", cityKey: "brisbane", country: "Австралия",
    uni: "The University of Queensland", top: false,
    programs: [{ name: "Master of Computer Science (1,5 года)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Нужен бакалавр; эквивалент считают по стране, для Казахстана правило не опубликовано.",
    requirements: [
      "Бакалавриат по CS или software engineering",
      "GPA 5.0 по 7-балльной шкале UQ",
      "IELTS Academic 6.5, каждая часть не ниже 6"
    ],
    deadlines: [
      { date: "2027-07-26", label: "Начало семестра 2 (срок подачи не указан)", estimate: false },
      { date: "2028-01-31", label: "Семестр 1 2028 — срок подачи (31 января года начала)", estimate: false }
    ],
    money: "A$60,952 (сумма на странице программы). Оплата — через «Болашак».",
    why: "Топ-вуз Австралии, старт в феврале 2028 удобен под «Болашак». Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Порог 5.0/7 — пересчёт делает вуз.",
    other: [
      { name: "Master of Data Science", field: "ds", chance: "mid",
        req: ["GPA 5.0 из 7 (UQ пересчитывает по своей шкале)", "Для 1,5 года: 3 курса математики, 2 — статистики, 4 — CS", "IELTS 6.5 (каждая часть ≥6)"],
        deadlines: [{ date: "2027-07-26", label: "Старт 2-го семестра (срок подачи не указан)", estimate: false }],
        money: "A$60 952 (сумма со страницы программы); покрытие — через «Болашак».",
        unverified: "Срок подачи.",
        src: [{ t: "Master of Data Science", u: "https://study.uq.edu.au/study-options/programs/master-data-science-5660" }] }
    ],
    sources: [
      { t: "Master of CS", u: "https://study.uq.edu.au/study-options/programs/master-computer-science-5522" },
      { t: "Требования (my.UQ)", u: "https://programs-courses.uq.edu.au/program.html?acad_prog=5522" }
    ],
    unverified: "Срок подачи на семестр 2, пересчёт GPA."
  },
  {
    id: "unimelb", region: "oc", city: "Мельбурн", cityKey: "melbourne", country: "Австралия",
    uni: "The University of Melbourne", top: true,
    programs: [{ name: "Master of Computer Science (2 года)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
    deg3: "likely", deg3Note: "Нужен бакалавр (AQF 7, в Австралии — 3 года) или эквивалент; для Казахстана правило не опубликовано.",
    requirements: [
      "Профильный бакалавриат со средним баллом WAM 75% (по шкале Мельбурна)",
      "Не менее 25 кредитов университетской математики или статистики",
      "IELTS 6.5, каждая часть не ниже 6.0"
    ],
    deadlines: [],
    money: "2027: A$68,480 за первый год, около A$143,808 за весь курс. Оплата — через «Болашак».",
    why: "№1 вуз Австралии. Есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Высокий порог WAM 75%.",
    other: [
      { name: "Master of Data Science", field: "ds", chance: "mid",
        req: ["Бакалавр в любой области со средним 65% (WAM) или эквивалентом", "Курсы: программирование, Calculus 2, линейная алгебра — есть в транскрипте", "IELTS 6.5 (каждая часть ≥6.0)"],
        deadlines: [{ date: "2027-02-12", label: "Поздняя подача на мартовский поток 2027", estimate: false }],
        money: "AUD 57 984 (индикативно за первый год, 2026); покрытие — через «Болашак».",
        src: [{ t: "Master of Data Science — требования", u: "https://study.unimelb.edu.au/find/courses/graduate/master-of-data-science/entry-requirements/" }] }
    ],
    sources: [
      { t: "Требования", u: "https://study.unimelb.edu.au/find/courses/graduate/master-of-computer-science/entry-requirements/" },
      { t: "Стоимость", u: "https://study.unimelb.edu.au/find/courses/graduate/master-of-computer-science/fees/" }
    ],
    unverified: "Срок подачи на 2028, пересчёт GPA в WAM."
  }
];

// Координаты городов (долгота, широта)
window.CITIES = {
  boston: { name: "Бостон", lon: -71.06, lat: 42.36 },
  nyc: { name: "Нью-Йорк", lon: -74.0, lat: 40.71 },
  syracuse: { name: "Сиракьюс", lon: -76.15, lat: 43.05 },
  fairfax: { name: "Фэрфакс", lon: -77.31, lat: 38.85 },
  chicago: { name: "Чикаго", lon: -87.63, lat: 41.88 },
  bloomington: { name: "Блумингтон", lon: -86.53, lat: 39.17 },
  tempe: { name: "Темпе", lon: -111.94, lat: 33.42 },
  budapest: { name: "Будапешт", lon: 19.04, lat: 47.5 },
  debrecen: { name: "Дебрецен", lon: 21.63, lat: 47.53 },
  padova: { name: "Падуя", lon: 11.88, lat: 45.41 },
  bologna: { name: "Болонья", lon: 11.34, lat: 44.49 },
  pisa: { name: "Пиза", lon: 10.4, lat: 43.72 },
  glasgow: { name: "Глазго", lon: -4.25, lat: 55.86 },
  aachen: { name: "Ахен", lon: 6.08, lat: 50.78 },
  corvallis: { name: "Корваллис", lon: -123.28, lat: 44.56 },
  ames: { name: "Эймс", lon: -93.62, lat: 42.03 },
  lubbock: { name: "Лаббок", lon: -101.85, lat: 33.58 },
  houston: { name: "Хьюстон", lon: -95.37, lat: 29.76 },
  orlando: { name: "Орландо", lon: -81.38, lat: 28.54 },
  baltimore: { name: "Балтимор", lon: -76.61, lat: 39.29 },
  calgary: { name: "Калгари", lon: -114.07, lat: 51.05 },
  londonon: { name: "Лондон (Онт.)", lon: -81.25, lat: 42.98 },
  halifax: { name: "Галифакс", lon: -63.58, lat: 44.65 },
  aberdeen: { name: "Абердин", lon: -2.1, lat: 57.15 },
  dundee: { name: "Данди", lon: -2.97, lat: 56.46 },
  loughborough: { name: "Лафборо", lon: -1.2, lat: 52.77 },
  enschede: { name: "Энсхеде", lon: 6.89, lat: 52.22 },
  helsinki: { name: "Хельсинки", lon: 24.94, lat: 60.17 },
  stockholm: { name: "Стокгольм", lon: 18.07, lat: 59.33 },
  rome: { name: "Рим", lon: 12.5, lat: 41.9 },
  szeged: { name: "Сегед", lon: 20.15, lat: 46.25 },
  perth: { name: "Перт", lon: 115.86, lat: -31.95 },
  auckland: { name: "Окленд", lon: 174.76, lat: -36.85 },
  columbus: { name: "Колумбус", lon: -83.0, lat: 39.96 },
  pittsburgh: { name: "Питтсбург", lon: -79.99, lat: 40.44 },
  newbrunswick: { name: "Нью-Брансуик", lon: -74.45, lat: 40.49 },
  tucson: { name: "Тусон", lon: -110.97, lat: 32.22 },
  eastlansing: { name: "Ист-Лансинг", lon: -84.48, lat: 42.73 },
  santacruz: { name: "Санта-Крус", lon: -122.03, lat: 36.97 },
  leiden: { name: "Лейден", lon: 4.49, lat: 52.16 },
  amsterdam: { name: "Амстердам", lon: 4.9, lat: 52.37 },
  nijmegen: { name: "Неймеген", lon: 5.86, lat: 51.84 },
  eindhoven: { name: "Эйндховен", lon: 5.48, lat: 51.44 },
  melbourne: { name: "Мельбурн", lon: 144.96, lat: -37.81 },
  sydney: { name: "Сидней", lon: 151.21, lat: -33.87 },
  brisbane: { name: "Брисбен", lon: 153.03, lat: -27.47 }
};

window.SCHOLARSHIPS = [
  {
    name: "«Болашак» (магистратура, самостоятельно поступившие)",
    type: "Национальная, Казахстан",
    covers: "Обучение и проживание по нормам расходов, проезд. Взамен — отработка в Казахстане: не менее 5 лет в Астане/Алматы/Шымкенте или 3 лет в регионах; договор залога и/или гарантии.",
    needs: "Безусловное зачисление (кроме финансовых условий) в вуз из списка «Болашака»; сертификат КАЗТЕСТ или Qazaq Resmi Test не ниже B1. Требования по GPA и иностранному языку Правила ставят только для отдельных категорий (сельские, госслужащие и др.).",
    when: "Сроки приёма на 2027 — не подтверждено. Список вузов опубликован «на 2024–2026 годы», на 2027 может обновиться.",
    sources: [
      { t: "Правила № 573", u: "https://adilet.zan.kz/rus/docs/P080000573_" },
      { t: "Требования к претендентам", u: "https://bolashak.gov.kz/kz/pretendentu/zhattardy-tapsyru-erezheli" },
      { t: "Список вузов (PDF)", u: "https://bolashak.gov.kz/kz/zhoo" }
    ]
  },
  {
    name: "Stipendium Hungaricum 2027/28",
    type: "Межгосударственная, Венгрия — Казахстан",
    covers: "Бесплатное обучение, 43 700 HUF/мес, общежитие или 40 000 HUF/мес на жильё, медстраховка.",
    needs: "Заявка на сайте + номинация от казахстанской стороны (до конца февраля 2027). До 2 программ. Выпускникам 2027 года диплом можно загрузить до 01.08.2027 (с декларацией к дедлайну).",
    when: "Дедлайн 15.01.2027, 14:00 CET. Срок казахстанской стороны может отличаться — уточнить.",
    sources: [{ t: "Call for Applications 2027/28 (PDF)", u: "https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/BA_MA_OTM_Call_for_Applications_2027_28.pdf" }]
  },
  {
    name: "Türkiye Bursları",
    type: "Государственная, Турция",
    covers: "Обучение, стипендия (магистратура — 9 500 TL/мес, год не указан), общежитие, страховка, перелёт, год турецкого языка.",
    needs: "Магистратура: до 30 лет, успеваемость от 75%.",
    when: "Ежегодно 10 января — 20 февраля (на 2027 — оценка).",
    sources: [
      { t: "Программы", u: "https://www.turkiyeburslari.gov.tr/fulltimeprograms" },
      { t: "Календарь", u: "https://www.turkiyeburslari.gov.tr/calendar" }
    ]
  },
  {
    name: "Erasmus Mundus Joint Masters",
    type: "ЕС, полная стипендия консорциума",
    covers: "Участие в программе, проезд, виза, ежемесячные выплаты.",
    needs: "У каждого консорциума свои условия. Пример CYBERSURE: IELTS 6.5, MOI не принимается, иностранцы вне ЕС должны приложить диплом к дедлайну.",
    when: "Обычно декабрь—январь; для нас на 2027 шансы низкие. Можно целиться на 2028.",
    sources: [
      { t: "Erasmus Mundus — общие правила", u: "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters-scholarships" },
      { t: "Каталог программ", u: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en" },
      { t: "CYBERSURE — пример условий", u: "https://www.cybersure-master.eu/admission" }
    ]
  },
  {
    name: "Fulbright Foreign Student Program (Казахстан)",
    type: "Межгосударственная, США",
    covers: "Полностью финансируемая магистратура в США.",
    needs: "Конкурс через посольство США.",
    when: "Конкурс 2027–2028 закрыт. Следующий — на 2028–2029 (срок не подтверждён).",
    sources: [{ t: "Fulbright — Казахстан", u: "https://us.fulbrightonline.org/countries/south-and-central-asia/kazakhstan/1614" }]
  },
  {
    name: "Региональные стипендии Италии (DSU)",
    type: "Италия, по доходу семьи",
    covers: "Освобождение от платы, жильё или компенсация, питание, денежная часть.",
    needs: "Документы о доходах семьи, легализованные через посольство Италии.",
    when: "Обычно конец лета — сентябрь (Пиза 2026: 07.09).",
    sources: [{ t: "DSU — Пиза", u: "https://www.unipi.it/en/education/registration/enrolment-and-registration/enrolment-for-international-students/dsu-scholarship-university-of-pisa/" }]
  },
  {
    name: "Global Korea Scholarship (GKS), магистратура",
    type: "Государственная, Южная Корея",
    covers: "Перелёт, обучение, курс корейского языка, ежемесячная стипендия.",
    needs: "Гражданство не Кореи, возраст до 40 лет, средний балл от 80% за последнюю ступень, диплом бакалавра (в правилах — «окончил»).",
    when: "Подача в феврале (год на странице не указан). Для выпускника июня 2027 реальнее цикл на 2028 — не подтверждено.",
    sources: [{ t: "GKS — Study in Korea", u: "https://www.studyinkorea.go.kr/ko/plan/scholarship.do?tab=gks-tab1" }]
  },
  {
    name: "MEXT (стипендия правительства Японии), Research Student",
    type: "Государственная, Япония",
    covers: "Освобождение от платы за обучение и стипендия (суммы не подтверждены).",
    needs: "Рекомендация посольства Японии или японского вуза. Подача бесплатная.",
    when: "Через вуз (university recommendation) для приезда в октябре 2027: вуз подаёт документы 19.02–04.03.2027 — договариваться с японским вузом заранее. Сроки через посольство — не подтверждено.",
    sources: [
      { t: "MEXT — как получить", u: "https://www.mext.go.jp/en/policy/education/highered/title02/detail02/sdetail02/1373897.htm" },
      { t: "MEXT — набор через вузы 2027", u: "https://www.mext.go.jp/a_menu/koutou/ryugaku/1423055_00025.htm" }
    ]
  },
  {
    name: "DAAD",
    type: "Германия",
    covers: "—",
    needs: "—",
    when: "Не подтверждено: официальный сайт не открылся при проверке.",
    sources: [{ t: "DAAD — стипендии", u: "https://www.daad.de/en/study-and-research-in-germany/scholarships/" }]
  }
];

// Ключевые даты вне карточек вузов
window.EXTRA_DATES = [
  { date: "2027-02-20", label: "Türkiye Bursları — конец подачи", estimate: true },
  { date: "2027-02-28", label: "Stipendium Hungaricum — номинация от Казахстана", estimate: false },
  { date: "2027-06-30", label: "Выпуск из бакалавриата", estimate: false },
  { date: "2027-08-01", label: "Stipendium Hungaricum — загрузить диплом", estimate: false }
];

window.PLAN = [
  { month: "Декабрь 2026", items: [
    "Записаться на IELTS Academic на январь (цель 7.0, минимум 6.5)",
    "Запросить в вузе справку MOI на английском и транскрипт на английском",
    "Договориться о 2–3 рекомендациях (научрук, преподаватель ML, руководитель практики)",
    "Выбрать 2 программы Stipendium Hungaricum и начать заявку",
    "Уточнить срок номинации у казахстанской стороны (МНВО / Центр международных программ)",
    "Запросить в AITU справку об объёме программы в ECTS (нужно для NYU Tandon и болонских вузов) и Diploma Supplement",
    "Написать в BU (GRS), Pittsburgh (SCI) и Iowa State: принимают ли 3-летний бакалавриат AITU (Казахстан — участник Болонского процесса)"
  ]},
  { month: "Январь 2027", items: [
    "Сдать IELTS как можно раньше в январе",
    "05.01 — Oregon State (приоритетный срок; если IELTS не готов — уточнить у вуза)",
    "15.01 — Stipendium Hungaricum (ELTE / Debrecen / Szeged, с декларацией о дипломе)",
    "15.01 — Boston University (приоритетный), UIC (рекомендуемый), UCF, Arizona; Houston и Texas Tech (оценка) — у этих вузов правило про 3-летний диплом сначала уточнить",
    "19.01 — University of Helsinki",
    "31.01 — Radboud (если нужна стипендия вуза)",
    "Решить про GRE для UIC; при необходимости сдать до февраля",
    "Зарегистрироваться на КАЗТЕСТ / Qazaq Resmi Test (B1) для «Болашака»",
    "Выложить проекты на GitHub (CV-распознавание, AI-перевод видео) — ссылка в CV"
  ]},
  { month: "Февраль 2027", items: [
    "01.02 — University of Pisa",
    "04.02 — Glasgow, раунд 3",
    "15.02 — UIC (финальный), NYU Tandon, Johns Hopkins; Pittsburgh (оценка)",
    "20.02 — Türkiye Bursları (оценка)"
  ]},
  { month: "Март 2027", items: [
    "01.03 — Indiana University, Padova (Call Two), RWTH",
    "15.03 — Boston University (финальный), George Mason",
    "Сдать КАЗТЕСТ / Qazaq Resmi Test"
  ]},
  { month: "Апрель–май 2027", items: [
    "Ответы вузов; собеседования Stipendium Hungaricum",
    "01.04 — Leiden, VU Amsterdam, Radboud",
    "01.05 — Syracuse; Twente (сначала пройти eligibility check) и TU/e (оценка); 15.05 — Sapienza (оценка)",
    "Подать в Aberdeen и Loughborough (UK, высокие шансы) сразу после IELTS",
    "Собрать безусловные офферы для «Болашака»; уточнить в Центре «Болашак» сроки приёма"
  ]},
  { month: "Июнь 2027", items: [
    "Защита и диплом (30.06)",
    "15.06 — Northeastern (последний срок для подающих из-за рубежа)",
    "Результаты Stipendium Hungaricum; выбор варианта"
  ]},
  { month: "Июль–август 2027", items: [
    "Загрузить диплом в Stipendium Hungaricum до 01.08",
    "01.07 — Curtin (семестр 2); 01.08 — Aberdeen (желательный срок для визы)",
    "Австралия на февраль 2028 (Monash, UNSW, UQ — у UQ срок 31.01.2028), если «Болашак» не успеет к осени",
    "Подача на «Болашак» (сроки уточнить), договор залога/гарантии",
    "Виза, жильё, стипендия DSU (если Италия)"
  ]},
  { month: "Сентябрь 2027", items: [
    "Начало учёбы. Если «Болашак» не успевает к осени — старт в январе 2028 (Dundee) или феврале 2028 (Curtin, Auckland), либо перенос по согласованию с вузом"
  ]}
];
