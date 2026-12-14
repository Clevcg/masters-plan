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
    funding: "paid", bolashak: true, moi: "yes",
    requirements: [
      "GPA от 3.0 из 4.0",
      "GRE не нужен (test-optional)",
      "IELTS 6.5 / TOEFL 90 — рекомендуемые",
      "Тест можно не сдавать при 4-летнем дипломе вуза с обучением на английском (уточнить у приёмной комиссии)"
    ],
    deadlines: [{ date: "2027-06-15", label: "Fall 2027, для подающих из-за рубежа (rolling)", estimate: false }],
    money: "$1,922 за кредит (2026-27), 32 кредита ≈ $61,500 только обучение. Оплата — через «Болашак».",
    why: "Сильная AI-программа в Бостоне, приём по мере поступления заявок до лета — совпадает с медленным циклом «Болашака». Есть в списке «Болашака».",
    chance: "high",
    chanceWhy: "Профиль проходит по всем формальным требованиям, GRE не нужен, английский может засчитаться по диплому. Проекты по CV и машинному переводу — прямое попадание в AI-трек.",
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
    requirements: [
      "Data Science: GPA от 3.0 за последние 60 часов бакалавриата",
      "CS: GPA от 3.25 за последние 60 часов",
      "IELTS 6.5 / Duolingo 105",
      "Английский можно подтвердить формой MOI и письмом вуза, если обучение было только на английском"
    ],
    deadlines: [{ date: "2026-12-31", label: "Приоритетный (на странице год не указан)", estimate: true }],
    money: "Базовая плата для нерезидентов $29,196 (2026-27, по 9 кредитов в семестр) + сборы. Сбор за заявку $120.",
    why: "Большой инженерный вуз, принимает справку MOI. Последние семестры сильные — это важно, т.к. считают последние 60 часов. Есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Подходит по Data Science; на CS шанс зависит от пересчёта последних 60 часов. Приоритетный срок ближайший — подавать сразу.",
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
      { name: "MSc Artificial Intelligence", best: true },
      { name: "MSc Data Science" },
      { name: "MSc Computer Science" }
    ],
    funding: "full", bolashak: false, moi: "likely",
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
    sources: [
      { t: "MSc AI — подача", u: "https://www.inf.elte.hu/en/artificial-intelligence-msc-apply" },
      { t: "MSc Data Science", u: "https://www.inf.elte.hu/en/data-science-msc-elte" },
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
    requirements: [
      "Требования к английскому и вступительным — не подтверждено (страница программы не проверена)",
      "Платная подача: сбор 150 USD + вступительный экзамен 350 USD"
    ],
    deadlines: [{ date: "2027-01-15", label: "Stipendium Hungaricum (14:00 CET)", estimate: false }],
    money: "По Stipendium Hungaricum — бесплатно + стипендия. Платно — 7 500 USD в год (2027/28).",
    why: "Единственный венгерский вуз с AI-магистратурой, который есть и в программе Stipendium Hungaricum, и в списке «Болашака».",
    chance: "high",
    chanceWhy: "Менее конкурентный, чем Будапешт; два независимых способа финансирования.",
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
    requirements: [
      "Английский B2: IELTS, Cambridge, TOEFL или Trinity",
      "Приём MOI на странице не упомянут"
    ],
    deadlines: [{ date: "2027-02-01", label: "Подача 2027/28 (EU и non-EU)", estimate: false }],
    money: "Для иностранцев до 2 900 € в год + региональный налог 140 €. Стипендия DSU Toscana по доходу: бесплатное обучение, жильё, питание, деньги (срок в 2026 — 07.09; на 2027 — оценка).",
    why: "Сильная AI-программа инженерного факультета; бесплатно при стипендии по доходу или через «Болашак».",
    chance: "mid",
    chanceWhy: "Подача открытая, но обязателен сертификат B2 к сроку.",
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
    requirements: [
      "Сертификат по английскому — если требуется программой (уровень не подтверждён)",
      "Отбор — академическая комиссия; до 2 программ на заявителя, сбор 60 €"
    ],
    deadlines: [{ date: "2027-03-01", label: "Call Two (какой этап для этих программ — уточнить)", estimate: true }],
    money: "Для иностранцев 2 990 € в год (2026-27). Padua International Excellence Scholarship: 8 000 € в год + освобождение от платы (в основном по первому этапу, уже закрыт). Региональная стипендия по доходу.",
    why: "Один из сильнейших итальянских вузов, есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Отбор по документам; на стипендию Excellence шанс ниже, т.к. первый этап прошёл.",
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
    requirements: ["Не подтверждено: страница программы на 2027/28 не открылась"],
    deadlines: [],
    money: "Плата зависит от программы (не подтверждено). Для граждан стран вне ОЭСР с доходом только за рубежом — сниженная фиксированная плата. Региональная стипендия ER.GO.",
    why: "Старейший университет Европы с англоязычной AI-магистратурой; есть в списке «Болашака».",
    chance: "mid",
    chanceWhy: "Оценка предварительная — требования не удалось проверить.",
    sources: [
      { t: "Магистратуры Болоньи", u: "https://www.unibo.it/en/study/second-cycle-degree" },
      { t: "Стипендии", u: "https://www.unibo.it/en/study/study-grants-and-subsidies/scholarships-and-funding-opportunities" }
    ],
    unverified: "Всё по программе: сроки, требования, MOI."
  },
  {
    id: "glasgow", region: "eu", city: "Глазго", cityKey: "glasgow", country: "Великобритания",
    uni: "University of Glasgow", top: false,
    programs: [{ name: "MSc Computing Science (1 год)", best: true }],
    funding: "paid", bolashak: true, moi: "no",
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
    sources: [{ t: "Программа, сроки и стоимость", u: "https://www.gla.ac.uk/postgraduate/taught/computingscience/" }],
    unverified: "Эквивалент 2:1 для дипломов Казахстана."
  },
  {
    id: "rwth", region: "eu", city: "Ахен", cityKey: "aachen", country: "Германия",
    uni: "RWTH Aachen University", top: false,
    programs: [{ name: "MSc Data Science / Computer Science (на английском)", best: true }],
    funding: "paid", bolashak: true, moi: "unknown",
    requirements: ["Не подтверждено: страница программы не проверена"],
    deadlines: [{ date: "2027-03-01", label: "Магистратура без NC, другие страны (1 дек — 1 мар; год не указан)", estimate: true }],
    money: "Обучение в государственных вузах Германии почти бесплатное; жизнь — через «Болашак». Точные суммы — не подтверждено.",
    why: "Один из сильнейших технических вузов Германии; есть в списке «Болашака».",
    chance: "low",
    chanceWhy: "Высокий конкурс, требования не проверены.",
    sources: [{ t: "Сроки подачи", u: "https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/~bsottx/Bewerbungs-und-Einschreibefrist/lidx/1/" }],
    unverified: "Программа, требования, MOI."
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
  aachen: { name: "Ахен", lon: 6.08, lat: 50.78 }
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
    "Arizona State: подать до приоритетного срока 31.12 (если успеваете)"
  ]},
  { month: "Январь 2027", items: [
    "Сдать IELTS",
    "15.01 — Stipendium Hungaricum (с декларацией о дипломе)",
    "15.01 — Boston University (приоритетный), UIC (рекомендуемый)",
    "Решить про GRE для UIC; при необходимости сдать до февраля",
    "Зарегистрироваться на КАЗТЕСТ / Qazaq Resmi Test (B1) для «Болашака»",
    "Выложить проекты на GitHub (CV-распознавание, AI-перевод видео) — ссылка в CV"
  ]},
  { month: "Февраль 2027", items: [
    "01.02 — University of Pisa",
    "04.02 — Glasgow, раунд 3",
    "15.02 — UIC (финальный), NYU Tandon",
    "20.02 — Türkiye Bursları (оценка)"
  ]},
  { month: "Март 2027", items: [
    "01.03 — Indiana University, Padova (Call Two), RWTH (оценка)",
    "15.03 — Boston University (финальный), George Mason",
    "Сдать КАЗТЕСТ / Qazaq Resmi Test"
  ]},
  { month: "Апрель–май 2027", items: [
    "Ответы вузов; собеседования Stipendium Hungaricum",
    "01.05 — Syracuse",
    "Собрать безусловные офферы для «Болашака»; уточнить в Центре «Болашак» сроки приёма"
  ]},
  { month: "Июнь 2027", items: [
    "Защита и диплом (30.06)",
    "15.06 — Northeastern (последний срок для подающих из-за рубежа)",
    "Результаты Stipendium Hungaricum; выбор варианта"
  ]},
  { month: "Июль–август 2027", items: [
    "Загрузить диплом в Stipendium Hungaricum до 01.08",
    "Подача на «Болашак» (сроки уточнить), договор залога/гарантии",
    "Виза, жильё, стипендия DSU (если Италия)"
  ]},
  { month: "Сентябрь 2027", items: [
    "Начало учёбы. Если «Болашак» не успевает к осени — перенос старта на январь/сентябрь 2028 по согласованию с вузом"
  ]}
];
