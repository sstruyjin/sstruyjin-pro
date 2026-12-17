(() => {
  const USD_RATE = 3.04;

  const CITIES = [
    {
      id: 'minsk',
      name: 'Минск',
      oneRoom: 270000,
      twoRoom: 350000,
      rent1: 1250,
      gssShare: 0.50,
      jbDeals: '60–70 кв/мес',
      note: 'В Минске для ГосСЖСС действует обязательный порог накопления 50%. Лимит ЖБ: 1к до ~140 УП, 2к до ~200 УП.'
    },
    {
      id: 'grodno',
      name: 'Гродно',
      oneRoom: 130000,
      twoRoom: 185000,
      rent1: 800,
      gssShare: 0.30,
      jbDeals: '18–30 кв/мес',
      note: 'В Гродно куплено 1 000+ квартир через ЖБ. Лимит ЖБ: 1к до ~70 УП, 2к до ~120 УП.'
    },
    {
      id: 'gomel',
      name: 'Гомель',
      oneRoom: 115000,
      twoRoom: 160000,
      rent1: 650,
      gssShare: 0.30,
      jbDeals: '20–25 кв/мес',
      note: 'Вторичка в Гомеле остаётся одной из самых доступных среди областных центров. Лимит ЖБ: 1к до ~65 УП.'
    },
    {
      id: 'brest',
      name: 'Брест',
      oneRoom: 145000,
      twoRoom: 215000,
      rent1: 850,
      gssShare: 0.30,
      jbDeals: '15–20 кв/мес',
      note: 'Брест — самый дорогой из областных центров. Лимит ЖБ: 1к до ~70 УП, 2к до ~120 УП.'
    },
    {
      id: 'vitebsk',
      name: 'Витебск',
      oneRoom: 108000,
      twoRoom: 152000,
      rent1: 680,
      gssShare: 0.30,
      jbDeals: '14–17 кв/мес',
      note: 'Один из лучших городов по доступности квадратного метра к зарплате. Лимит ЖБ: 1к до ~65 УП.'
    },
    {
      id: 'mogilev',
      name: 'Могилёв',
      oneRoom: 115000,
      twoRoom: 165000,
      rent1: 600,
      gssShare: 0.30,
      jbDeals: '33–40 кв/мес',
      note: 'Головной офис ЖБ; из-за высокой доли на местном рынке периодически вводятся квоты на приём новых участников.'
    },
    {
      id: 'bobruisk',
      name: 'Бобруйск',
      oneRoom: 92000,
      twoRoom: 130000,
      rent1: 520,
      gssShare: 0.30,
      jbDeals: '3–6 кв/мес',
      note: 'Действующий филиал ЖБ. Для ГосСЖСС в регионе действует порог накопления от 30%.'
    },
    {
      id: 'novopolotsk',
      name: 'Новополоцк / Полоцк',
      oneRoom: 95000,
      twoRoom: 135000,
      rent1: 550,
      gssShare: 0.30,
      jbDeals: '2–3 кв/мес',
      note: 'Действующий филиал ЖБ, обслуживание Полоцка, Новополоцка и соседних районов.'
    }
  ];

  const SCENARIOS = {
    renter: {
      label: 'Снимаю квартиру',
      city: 'minsk',
      price: 270000,
      income: 4500,
      savings: 25000,
      comfort: 2100,
      rent: 1250,
      term: 12,
      status: 'employed',
      hint: 'Сценарий арендатора: главное проверить, выдерживает ли семейный бюджет двойную нагрузку (аренда + накопление) до покупки квартиры.'
    },
    family: {
      label: 'Семье стало тесно',
      city: 'grodno',
      price: 185000,
      income: 4200,
      savings: 30000,
      comfort: 1800,
      rent: 800,
      term: 12,
      status: 'employed',
      hint: 'Семейный сценарий: сравните двушку нужной площади и отправьте расчёт второму взрослому, чтобы обсудить стресс-сценарий на случай декрета или просадки дохода.'
    },
    ip: {
      label: 'ИП / банк отказал',
      city: 'gomel',
      price: 145000,
      income: 5000,
      savings: 25000,
      comfort: 2000,
      rent: 650,
      term: 10,
      status: 'ip',
      hint: 'Сценарий ИП: кооператив не требует справки о стабильном окладе и поручителей, но дисциплина платежей и резерв на 3–6 месяцев всё равно обязательны.'
    },
    compare: {
      label: 'Сравниваю с кредитом',
      city: 'minsk',
      price: 270000,
      income: 6000,
      savings: 60000,
      comfort: 2600,
      rent: 0,
      term: 15,
      status: 'employed',
      hint: 'Сценарий сравнения: если банк одобряет нужную сумму с комфортным платежом, кредит часто оказывается проще и даёт право собственности сразу.'
    }
  };

  const FAQ_ITEMS = [
    {
      q: 'Это финансовая пирамида или легальный кооператив?',
      a: 'ПК «Жилищный баланс» работает с 2014 года по ст. 116 Гражданского кодекса РБ. За 12 лет куплено более 7 400 реальных квартир и домов, в которых живут семьи. При этом скорость очереди зависит от дисциплины текущих выплат и притока новых участников, а вкладов в госстраховке (как в банках) здесь нет — это реальный риск кооперативной модели, который нужно учитывать.'
    },
    {
      q: 'На кого оформлена квартира, пока я её выплачиваю?',
      a: 'До последнего платежа собственником объекта остаётся кооператив — это защищает общий паевой фонд остальных участников. Вы заселяетесь по бессрочному договору найма, прописываете семью и платите стандартные ЖКУ. Сдавать квартиру в субаренду до выкупа нельзя, а имущественный налоговый вычет доступен только после перехода права собственности.'
    },
    {
      q: 'Откуда берутся переплаты, если это рассрочка?',
      a: 'По форме «Ц» есть три составляющие: вступительный взнос (ориентир 0,5% от стоимости жилья), единовременный членский взнос 5% от суммы дофинансирования в момент покупки и ежемесячно 0,5% от невыкупленного остатка (0,475% членский взнос + 0,025% за пользование). Плюс остаток долга индексируется через учётный пай по официальной инфляции (ИПЦ Белстата).'
    },
    {
      q: 'Почему не взять партнёрский кредит под 1% или «Ипотеку Экспресс»?',
      a: 'Кредиты под 1–6% действуют только на льготный грейс-период (6–24 месяца) и часто привязаны к конкретному застройщику; дальше ставка поднимается до 14,2–16%. Если банк одобряет нужную сумму и платёж после грейса комфортен, банк действительно может быть лучше. ЖБ рассматривают, когда банк отказал, одобрил мало или нужна вторичка без справок о доходах.'
    },
    {
      q: 'Сколько реально ждать заселения? Можно ли за 7 месяцев?',
      a: 'Минимальный порог по правилам — не ранее 6 месяцев от первого платежа (на практике называют от 7 месяцев), но для этого нужен крупный стартовый взнос (ориентир от 40–50% стоимости) и короткий срок выкупа. В среднем участники с умеренным стартом копят 1,5–2,5 года. Точный срок договором не гарантируется.'
    },
    {
      q: 'Как работает индексация учётного пая? Есть ли привязка к доллару?',
      a: 'Прямой привязки к доллару или евро нет. Стоимость учётного пая меняется каждый месяц вслед за официальным индексом потребительских цен (ИПЦ Белстата — около 5% в год на конец 2026 года) с корректирующим коэффициентом правления. На этапе накопления это защищает ваши деньги, а на этапе выкупа платёж в рублях постепенно растёт.'
    },
    {
      q: 'Что будет, если я потеряю работу и не смогу платить?',
      a: 'На этапе накопления штрафов нет — просто сдвигается срок покупки. На этапе выкупа автоматических каникул нет: при документально подтверждённой уважительной причине (сокращение, тяжёлая болезнь, инвалидность) можно запросить у правления отсрочку на 1–12 месяцев. Без отсрочки при просрочке взнос вырастает до штрафных 0,875% в месяц, а при длительной неуплате договор найма расторгается.'
    },
    {
      q: 'Как выйти из кооператива и забрать деньги?',
      a: 'До покупки квартиры — по заявлению в офисе, паевые накопления возвращают в течение 30 календарных дней по текущему курсу учётного пая (вступительный взнос обычно не возвращается, с разницы сверх внесённой суммы удерживается подоходный налог). После покупки квартиры выйти можно только через замену участника либо полный выкуп и последующую продажу объекта.'
    }
  ];

  // State
  const state = {
    mode: 'budget',
    cityId: 'grodno',
    price: 130000,
    income: 4000,
    savings: 20000,
    comfort: 1600,
    rent: 800,
    termYears: 12,
    status: 'employed',
    inflation: 5.0,
    jbForm: 'C'
  };

  // DOM
  const el = {
    citySelect: document.getElementById('citySelect'),
    cityHint: document.getElementById('cityHint'),
    propertyPriceWrap: document.getElementById('propertyPriceWrap'),
    priceRange: document.getElementById('priceRange'),
    priceBadge: document.getElementById('priceBadge'),
    pricePresets: document.getElementById('pricePresets'),
    incomeRange: document.getElementById('incomeRange'),
    incomeBadge: document.getElementById('incomeBadge'),
    savingsRange: document.getElementById('savingsRange'),
    savingsBadge: document.getElementById('savingsBadge'),
    comfortRange: document.getElementById('comfortRange'),
    comfortBadge: document.getElementById('comfortBadge'),
    rentRange: document.getElementById('rentRange'),
    rentBadge: document.getElementById('rentBadge'),
    termRange: document.getElementById('termRange'),
    termBadge: document.getElementById('termBadge'),
    statusSelect: document.getElementById('statusSelect'),
    inflationRange: document.getElementById('inflationRange'),
    inflationBadge: document.getElementById('inflationBadge'),
    summaryKicker: document.getElementById('summaryKicker'),
    summaryMain: document.getElementById('summaryMain'),
    summaryNote: document.getElementById('summaryNote'),
    pathsGrid: document.getElementById('pathsGrid'),
    timelineChart: document.getElementById('timelineChart'),
    compareTableBody: document.getElementById('compareTableBody'),
    jbFormContent: document.getElementById('jbFormContent'),
    citiesGrid: document.getElementById('citiesGrid'),
    faqList: document.getElementById('faqList'),
    leadCardPreview: document.getElementById('leadCardPreview'),
    leadForm: document.getElementById('leadForm'),
    submitResult: document.getElementById('submitResult'),
    scenarioHint: document.getElementById('scenarioHint'),
    copyCalcBtn: document.getElementById('copyCalcBtn')
  };

  const fmt = (n) => Math.round(n).toLocaleString('ru-RU');
  const fmtUsd = (byn) => '$' + Math.round(byn / USD_RATE).toLocaleString('ru-RU');

  function annuity(principal, annualRate, months) {
    if (principal <= 0) return 0;
    const r = annualRate / 12 / 100;
    if (r === 0) return principal / months;
    return (principal * r) / (1 - Math.pow(1 + r, -months));
  }

  function maxLoanFromPayment(payment, annualRate, months) {
    if (payment <= 0) return 0;
    const r = annualRate / 12 / 100;
    return payment * (1 - Math.pow(1 + r, -months)) / r;
  }

  function getCity() {
    return CITIES.find((c) => c.id === state.cityId) || CITIES[0];
  }

  function computeModels() {
    const city = getCity();
    const totalMonths = state.termYears * 12;

    // 1. Определение базовой стоимости квартиры для сравнения
    // В режиме "от бюджета" оцениваем реалистичную стоимость, доступную семье через ЖБ/банк
    const bankSafePay = Math.min(state.comfort, state.income * 0.42);
    const maxBankPrice = state.status === 'rejected'
      ? 0
      : state.savings + maxLoanFromPayment(bankSafePay, 14.4, 240);

    // Доступная стоимость через ЖБ (с учётом ЕЧВ 5% и ПЧВ 0,5%/мес)
    const jbMonthlyRate = 0.5 / 100;
    const jbAffordableLoan = state.comfort * (1 - Math.pow(1 + jbMonthlyRate, -totalMonths)) / jbMonthlyRate;
    const maxJbPrice = state.savings + jbAffordableLoan * 0.92;

    const targetPrice = state.mode === 'property'
      ? state.price
      : Math.max(80000, Math.round(Math.min(Math.max(maxJbPrice, city.oneRoom), 450000) / 5000) * 5000);

    // --- Модель 1: Банковский кредит (Беларусбанк 14,4% на 20 лет) ---
    const bankMonths = 240;
    const bankLoan = Math.max(0, targetPrice - state.savings);
    const bankPayment = annuity(bankLoan, 14.4, bankMonths);
    const bankTotalPay = bankPayment * bankMonths + state.savings;
    const bankPdn = state.income > 0 ? (bankPayment / state.income) * 100 : 100;
    let bankStatus = 'ok';
    let bankAlert = '';
    if (state.status === 'rejected') {
      bankStatus = 'no';
      bankAlert = 'Вы указали отказ банка — в текущем сценарии требуется созаёмщик или альтернативный путь.';
    } else if (state.status === 'ip' || bankPdn > 45) {
      bankStatus = 'warn';
      bankAlert = bankPdn > 45
        ? `Платёж занимает ${Math.round(bankPdn)}% дохода семьи — высокий риск отказа по ПДН.`
        : 'Для ИП банки оценивают доход строже (нужны декларации за 6–12 мес и часто поручители).';
    } else if (bankPayment > state.comfort) {
      bankStatus = 'warn';
      bankAlert = `Платёж выше комфортного бюджета на ${fmt(bankPayment - state.comfort)} BYN/мес.`;
    }

    // --- Модель 2: ГосСЖСС Беларусбанка (38 мес накопление, 10,25% кредит 10 лет) ---
    const gssSaveMonths = 38;
    const gssTargetSave = targetPrice * city.gssShare;
    const gssNeedToSave = Math.max(0, gssTargetSave - state.savings);
    // Вклад ~7,25% + премия ~0,925% => эффективная ставка накопления ~8%
    const gssSaveMonthly = gssNeedToSave > 0 ? gssNeedToSave / (gssSaveMonths * 1.12) : 0;
    const gssDoubleLoad = gssSaveMonthly + state.rent;
    const gssLoan = Math.max(0, targetPrice - Math.max(state.savings, gssTargetSave));
    const gssCreditMonths = 120;
    const gssCreditPayment = annuity(gssLoan, 10.25, gssCreditMonths);
    const gssTotalPay = state.savings + gssSaveMonthly * gssSaveMonths + state.rent * gssSaveMonths + gssCreditPayment * gssCreditMonths;
    let gssStatus = 'ok';
    let gssAlert = '';
    if (state.status === 'rejected') {
      gssStatus = 'no';
      gssAlert = 'На этапе выдачи кредита через 38 месяцев банк всё равно проводит полную проверку ПДН.';
    } else if (gssDoubleLoad > state.comfort) {
      gssStatus = 'warn';
      gssAlert = `Двойная нагрузка (аренда + вклад = ${fmt(gssDoubleLoad)} BYN/мес) выше комфортного бюджета все 38 мес.`;
    } else if (city.id === 'minsk') {
      gssAlert = 'Для Минска обязателен порог накопления 50% стоимости квартиры.';
    }

    // --- Модель 3: ПК «Жилищный баланс» (форма «Ц») ---
    const jbEntryFee = targetPrice * 0.005; // ВВ ориентир 0,5%
    const jbTargetAccum = targetPrice * 0.26; // ориентир 24–26% для покрытия порога 20% после ЕЧВ 5%
    const jbMonthlySaveBudget = Math.max(350, state.comfort - state.rent);
    const jbEffectiveStart = Math.max(0, state.savings - jbEntryFee);
    const jbMissingAccum = Math.max(0, jbTargetAccum - jbEffectiveStart);

    let jbWaitMonths = jbMissingAccum > 0 ? Math.ceil(jbMissingAccum / (jbMonthlySaveBudget * 1.015)) : 7;
    jbWaitMonths = Math.max(7, Math.min(jbWaitMonths, 60));

    const jbAccumAtBuy = jbEffectiveStart + jbMonthlySaveBudget * jbWaitMonths;
    const jbDeficit = Math.max(0, targetPrice - jbAccumAtBuy);
    const jbOneTimeFee = jbDeficit * 0.05; // ЕЧВ 5% от дофинансирования
    const jbDebtAfterBuy = jbDeficit + jbOneTimeFee;
    const jbBuyoutMonths = Math.max(24, totalMonths - jbWaitMonths);

    // Базовый платёж на этапе выкупа в текущих ценах (в УП, ставка 0,5%/мес = 6% годовых к остатку)
    const jbBaseBuyoutPayment = annuity(jbDebtAfterBuy, 6.0, jbBuyoutMonths);
    const jbDoubleLoad = jbMonthlySaveBudget + state.rent;

    // Суммарные выплаты с учётом индексации УП по выбранному прогнозу ИПЦ
    let jbIndexedBuyoutSum = 0;
    const monthlyInf = Math.pow(1 + state.inflation / 100, 1 / 12) - 1;
    for (let m = 1; m <= jbBuyoutMonths; m++) {
      jbIndexedBuyoutSum += jbBaseBuyoutPayment * Math.pow(1 + monthlyInf, m);
    }
    const jbPaymentLastYear = jbBaseBuyoutPayment * Math.pow(1 + state.inflation / 100, jbBuyoutMonths / 12);
    const jbTotalPay = state.savings + jbMonthlySaveBudget * jbWaitMonths + state.rent * jbWaitMonths + jbIndexedBuyoutSum;

    let jbStatus = 'ok';
    let jbAlert = '';
    if (jbBaseBuyoutPayment > state.comfort * 1.1) {
      jbStatus = 'warn';
      jbAlert = `Платёж после заселения (${fmt(jbBaseBuyoutPayment)} BYN) выше комфортного. Увеличьте срок до 15 лет или снизьте цену объекта.`;
    } else if (state.rent > 0 && jbDoubleLoad > state.comfort) {
      jbStatus = 'warn';
      jbAlert = `Во время накопления (~${jbWaitMonths} мес) потребуется совмещать аренду и взнос (${fmt(jbDoubleLoad)} BYN/мес).`;
    } else {
      jbAlert = `Ориентир ожидания ~${jbWaitMonths} мес (диапазон ${Math.max(7, jbWaitMonths - 4)}–${jbWaitMonths + 6} мес). С учётом ИПЦ ${state.inflation}% платёж к концу срока вырастет до ~${fmt(jbPaymentLastYear)} BYN.`;
    }

    // --- Модель 4: Аренда + копить самому ---
    const selfSaveMonthly = Math.max(200, state.comfort - state.rent);
    const selfMissing = Math.max(0, targetPrice - state.savings);
    // Условно вклад 7% годовых против роста цен жилья ~4% => чистый темп ~3%
    const selfMonths = selfMissing > 0 ? Math.min(240, Math.ceil(selfMissing / (selfSaveMonthly * 1.03))) : 0;
    const selfTotalRentLost = state.rent * selfMonths;
    const selfTotalPay = targetPrice + selfTotalRentLost;

    return {
      city,
      targetPrice,
      maxBankPrice,
      maxJbPrice,
      totalMonths,
      bank: {
        loan: bankLoan,
        payment: bankPayment,
        totalPay: bankTotalPay,
        pdn: bankPdn,
        status: bankStatus,
        alert: bankAlert
      },
      gss: {
        share: city.gssShare,
        saveMonths: gssSaveMonths,
        saveMonthly: gssSaveMonthly,
        doubleLoad: gssDoubleLoad,
        creditPayment: gssCreditPayment,
        totalPay: gssTotalPay,
        status: gssStatus,
        alert: gssAlert
      },
      jb: {
        entryFee: jbEntryFee,
        oneTimeFee: jbOneTimeFee,
        waitMonths: jbWaitMonths,
        saveMonthly: jbMonthlySaveBudget,
        doubleLoad: jbDoubleLoad,
        baseBuyoutPayment: jbBaseBuyoutPayment,
        paymentLastYear: jbPaymentLastYear,
        buyoutMonths: jbBuyoutMonths,
        totalPay: jbTotalPay,
        status: jbStatus,
        alert: jbAlert
      },
      self: {
        months: selfMonths,
        saveMonthly: selfSaveMonthly,
        rentLost: selfTotalRentLost,
        totalPay: selfTotalPay
      }
    };
  }

  function renderTimeline(m) {
    const years = Math.min(12, Math.max(6, state.termYears));
    const data = [];
    for (let y = 1; y <= years; y++) {
      const bankVal = state.status === 'rejected' ? 0 : m.bank.payment;
      const jbInWait = y * 12 <= m.jb.waitMonths;
      const jbVal = jbInWait
        ? m.jb.saveMonthly + state.rent
        : m.jb.baseBuyoutPayment * Math.pow(1 + state.inflation / 100, Math.max(0, y - m.jb.waitMonths / 12));
      const gssInWait = y * 12 <= m.gss.saveMonths;
      const gssVal = state.status === 'rejected'
        ? 0
        : (gssInWait ? m.gss.saveMonthly + state.rent : m.gss.creditPayment);

      data.push({ year: y, bank: bankVal, jb: jbVal, gss: gssVal });
    }

    const maxVal = Math.max(
      state.comfort * 1.25,
      ...data.flatMap((d) => [d.bank, d.jb, d.gss])
    );

    const W = 860;
    const H = 230;
    const padL = 56;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const groupW = chartW / years;
    const barW = Math.min(18, (groupW - 14) / 3);

    const yPos = (v) => padT + chartH - (v / maxVal) * chartH;
    const limitY = yPos(state.comfort);

    let barsSvg = '';
    data.forEach((d, idx) => {
      const gx = padL + idx * groupW + (groupW - barW * 3 - 6) / 2;
      const items = [
        { val: d.bank, color: '#4D69AE', x: gx },
        { val: d.jb, color: d.jb > state.comfort ? '#CF2E2E' : '#80B564', x: gx + barW + 3 },
        { val: d.gss, color: '#439FDE', x: gx + (barW + 3) * 2 }
      ];
      items.forEach((it) => {
        if (it.val <= 0) return;
        const h = (it.val / maxVal) * chartH;
        const y = padT + chartH - h;
        barsSvg += `<rect x="${it.x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="3" fill="${it.color}" opacity="0.9"><title>Год ${d.year}: ${fmt(it.val)} BYN/мес</title></rect>`;
      });
      const labelX = padL + idx * groupW + groupW / 2;
      barsSvg += `<text x="${labelX.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="#57606f">${d.year} г.</text>`;
    });

    const ticks = [0, 0.5, 1].map((k) => {
      const val = maxVal * k;
      const y = yPos(val);
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e6eae7" stroke-width="1"/>
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#57606f">${fmt(val)}</text>
      `;
    }).join('');

    el.timelineChart.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:600px;display:block;">
        ${ticks}
        ${barsSvg}
        <line x1="${padL}" y1="${limitY.toFixed(1)}" x2="${W - padR}" y2="${limitY.toFixed(1)}" stroke="#b91c1c" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="${W - padR - 4}" y="${(limitY - 6).toFixed(1)}" text-anchor="end" font-size="11" font-weight="600" fill="#b91c1c">Комфорт: ${fmt(state.comfort)} BYN</text>
      </svg>
    `;
  }

  function renderJbForm() {
    if (state.jbForm === 'C') {
      el.jbFormContent.innerHTML = `
        <h3>Форма «Ц» (целевая) — основной маршрут покупки жилья</h3>
        <p class="muted">Подходит для тех, кто планирует заселиться в ближайшие 1–3 года. Общий срок договора — до 180 месяцев (15 лет).</p>
        <div class="steps-grid">
          <div class="step-box">
            <div class="step-num">Этап 1 · Старт</div>
            <div class="step-title">Договор и вступительный взнос</div>
            <div class="step-desc">Стартовый ПВ — от 0 BYN. Ориентир вступительного взноса — 0,5% от целевой стоимости жилья.</div>
          </div>
          <div class="step-box">
            <div class="step-num">Этап 2 · Накопление</div>
            <div class="step-title">Рост рейтинга и +1,5% ИР</div>
            <div class="step-desc">Взносы индексируются по ИПЦ + начисляется 1,5% годовых. Покупка возможна от 6–7 мес при накоплении ≥20–24% СЦН и подходящем рейтинге.</div>
          </div>
          <div class="step-box">
            <div class="step-num">Этап 3 · Покупка</div>
            <div class="step-title">Проверка объекта и ЕЧВ 5%</div>
            <div class="step-desc">Вы выбираете квартиру на рынке. Кооператив проверяет и покупает её; списывается 5% от суммы дофинансирования.</div>
          </div>
          <div class="step-box">
            <div class="step-num">Этап 4 · Выкуп</div>
            <div class="step-title">Найм, 0,5%/мес и собственность</div>
            <div class="step-desc">Вы живёте и прописываетесь по договору найма, платите по графику (0,5%/мес от остатка + индексация УП). После последнего платежа квартира ваша.</div>
          </div>
        </div>
      `;
    } else {
      el.jbFormContent.innerHTML = `
        <h3>Форма «Д» («Копилка на квартиру») — для несрочной цели</h3>
        <p class="muted">Отдельный продукт для тех, кто копит на будущее (например, детям) и не спешит с заселением. Доступна физлицам и юрлицам.</p>
        <div class="steps-grid">
          <div class="step-box">
            <div class="step-num">Условие 1</div>
            <div class="step-title">Вступительный взнос — 0 BYN</div>
            <div class="step-desc">Нет стартового вступительного взноса. Можно копить комфортными суммами в своём темпе.</div>
          </div>
          <div class="step-box">
            <div class="step-num">Условие 2</div>
            <div class="step-title">Тройная рента +4,5% годовых</div>
            <div class="step-desc">На учётные накопления ежемесячно начисляется 0,375% (4,5% годовых) сверх индексации по ИПЦ Белстата.</div>
          </div>
          <div class="step-box">
            <div class="step-num">Условие 3</div>
            <div class="step-title">Покупка при 90–100% накопления</div>
            <div class="step-desc">Рейтинг не используется. Физлица выходят на покупку при накоплении от 90% стоимости (в течение последних 3 мес), юрлица — при 100%.</div>
          </div>
          <div class="step-box">
            <div class="step-num">Условие 4</div>
            <div class="step-title">Переход с «Д» на «Ц»</div>
            <div class="step-desc">Возможен не ранее чем через 6 месяцев: удерживается ВВ 0,5%, а рейтинг по форме «Ц» начинает считаться заново.</div>
          </div>
        </div>
      `;
    }
  }

  function renderLeadPreview(m) {
    const recipients = Array.from(document.querySelectorAll('input[name="recipient"]:checked'))
      .map((cb) => cb.value);
    const statusMap = {
      employed: 'Официальная ЗП',
      ip: 'ИП / переменный доход',
      rejected: 'Отказ банка'
    };
    const text = [
      `Город: ${m.city.name}`,
      `Квартира: ${fmt(m.targetPrice)} BYN (${fmtUsd(m.targetPrice)})`,
      `Доход семьи: ${fmt(state.income)} BYN/мес (${statusMap[state.status]})`,
      `Накопления: ${fmt(state.savings)} BYN (${fmtUsd(state.savings)})`,
      `Аренда сейчас: ${fmt(state.rent)} BYN/мес | Комфорт: ${fmt(state.comfort)} BYN/мес`,
      `Горизонт: ${state.termYears} лет | Прогноз ИПЦ: ${state.inflation}%`,
      `---`,
      `Банк (14,4%, 20 лет): ${state.status === 'rejected' ? 'высокий риск отказа' : fmt(m.bank.payment) + ' BYN/мес'}`,
      `ГосСЖСС (${Math.round(m.gss.share * 100)}%, 38 мес): ${fmt(m.gss.creditPayment)} BYN/мес после накопления`,
      `ЖБ «Ц»: ожидание ~${m.jb.waitMonths} мес, выкуп от ${fmt(m.jb.baseBuyoutPayment)} BYN/мес`,
      `Аренда + копить: ~${Math.round(m.self.months / 12 * 10) / 10} лет`,
      `---`,
      `Получатели: ${recipients.length ? recipients.join('; ') : 'не выбраны'}`
    ].join('\n');
    el.leadCardPreview.textContent = text;
    return text;
  }

  function render() {
    const city = getCity();
    const m = computeModels();

    // Sync badges
    el.cityHint.textContent = city.note;
    el.priceBadge.textContent = `${fmt(state.price)} BYN (${fmtUsd(state.price)})`;
    el.incomeBadge.textContent = `${fmt(state.income)} BYN/мес`;
    el.savingsBadge.textContent = `${fmt(state.savings)} BYN (${fmtUsd(state.savings)})`;
    el.comfortBadge.textContent = `${fmt(state.comfort)} BYN/мес`;
    el.rentBadge.textContent = `${fmt(state.rent)} BYN/мес`;
    el.termBadge.textContent = `${state.termYears} лет`;
    el.inflationBadge.textContent = `${state.inflation.toFixed(1)}%`;

    el.propertyPriceWrap.style.display = state.mode === 'property' ? 'block' : 'none';

    // Summary box
    if (state.mode === 'budget') {
      if (el.summaryKicker) el.summaryKicker.textContent = `Доступный бюджет семьи · ${city.name}`;
      el.summaryMain.textContent = `Доступный бюджет в г. ${city.name}: ~${fmt(m.targetPrice)} BYN (${fmtUsd(m.targetPrice)})`;
      const bankText = state.status === 'rejected'
        ? 'Банковский кредит сейчас ограничен отказом.'
        : `Через банк (14,4% на 20 лет) доступно до ~${fmt(m.maxBankPrice)} BYN.`;
      el.summaryNote.textContent = `${bankText} Через ПК «Жилищный баланс» (на ${state.termYears} лет) — до ~${fmt(m.maxJbPrice)} BYN. Ниже сравнение всех четырёх путей на квартире за ${fmt(m.targetPrice)} BYN.`;
    } else {
      if (el.summaryKicker) el.summaryKicker.textContent = `Сравнение на квартире · ${city.name}`;
      el.summaryMain.textContent = `Сравнение на квартире в г. ${city.name}: ${fmt(m.targetPrice)} BYN (${fmtUsd(m.targetPrice)})`;
      el.summaryNote.textContent = `Стартовые накопления покрывают ${Math.round((state.savings / m.targetPrice) * 100)}% стоимости. Меняйте ползунки слева (в том числе инфляцию ИПЦ), чтобы увидеть, при каких условиях меняется выгодный вариант.`;
    }

    // 4 Path cards
    const cards = [
      {
        title: 'Банковский кредит (14,4%)',
        badgeClass: m.bank.status === 'ok' ? 'badge-ok' : (m.bank.status === 'warn' ? 'badge-warn' : 'badge-no'),
        badgeText: m.bank.status === 'ok' ? 'Доступно' : (m.bank.status === 'warn' ? 'Есть риски' : 'Отказ / сложно'),
        figure: state.status === 'rejected' ? 'Нет одобрения' : `${fmt(m.bank.payment)} BYN/мес`,
        sub: `Срок 20 лет · кредит ${fmt(m.bank.loan)} BYN`,
        stats: [
          ['Заселение', 'Сразу (1–2 мес)'],
          ['Собственность', 'Сразу (в залоге)'],
          ['Доля в доходе', `${Math.round(m.bank.pdn)}%`],
          ['Всего выплат', `${fmt(m.bank.totalPay)} BYN`]
        ],
        alert: m.bank.alert,
        alertType: m.bank.status === 'no' ? 'danger' : (m.bank.status === 'warn' ? 'warn' : ''),
        best: m.bank.status === 'ok' && m.bank.payment <= state.comfort
      },
      {
        title: 'ПК «Жилищный баланс» (Ц)',
        badgeClass: m.jb.status === 'ok' ? 'badge-ok' : 'badge-warn',
        badgeText: m.jb.status === 'ok' ? 'Подходит по бюджету' : 'Нужна настройка',
        figure: `${fmt(m.jb.baseBuyoutPayment)} BYN/мес`,
        sub: `Старт выкупа · ожидание ~${m.jb.waitMonths} мес`,
        stats: [
          ['ЕЧВ 5% при покупке', `${fmt(m.jb.oneTimeFee)} BYN`],
          ['Собственность', 'После полной выплаты'],
          ['Справки / ИП', 'Не требуются'],
          ['Итог с ИПЦ ' + state.inflation + '%', `~${fmt(m.jb.totalPay)} BYN`]
        ],
        alert: m.jb.alert,
        alertType: m.jb.status === 'warn' ? 'warn' : '',
        best: m.bank.status !== 'ok' && m.jb.status === 'ok'
      },
      {
        title: `ГосСЖСС Беларусбанка (${Math.round(m.gss.share * 100)}%)`,
        badgeClass: m.gss.status === 'ok' ? 'badge-ok' : (m.gss.status === 'warn' ? 'badge-warn' : 'badge-no'),
        badgeText: m.gss.status === 'ok' ? 'Низкая ставка' : (m.gss.status === 'warn' ? 'Тяжёлый старт' : 'Риск по ПДН'),
        figure: `${fmt(m.gss.creditPayment)} BYN/мес`,
        sub: `Кредит 10,25% после ${m.gss.saveMonths} мес накопления`,
        stats: [
          ['Вклад в мес', `${fmt(m.gss.saveMonthly)} BYN`],
          ['Аренда + вклад', `${fmt(m.gss.doubleLoad)} BYN`],
          ['Заселение', 'Жёстко 38 мес'],
          ['Всего + аренда', `~${fmt(m.gss.totalPay)} BYN`]
        ],
        alert: m.gss.alert,
        alertType: m.gss.status === 'no' ? 'danger' : (m.gss.status === 'warn' ? 'warn' : ''),
        best: false
      },
      {
        title: 'Аренда + копить самому',
        badgeClass: m.self.months <= 60 ? 'badge-ok' : 'badge-warn',
        badgeText: m.self.months <= 60 ? 'Реалистично' : 'Долгий срок',
        figure: `${(m.self.months / 12).toFixed(1)} лет`,
        sub: `Откладывая по ${fmt(m.self.saveMonthly)} BYN/мес`,
        stats: [
          ['Уйдёт на аренду', `${fmt(m.self.rentLost)} BYN`],
          ['Собственность', 'После покупки'],
          ['Гибкость денег', 'Максимальная'],
          ['Итого с арендой', `${fmt(m.self.totalPay)} BYN`]
        ],
        alert: state.rent > 0
          ? `За время накопления на аренду уйдёт около ${fmt(m.self.rentLost)} BYN без учёта возможного роста цен на жильё.`
          : 'Без расходов на аренду самостоятельное накопление сохраняет полную свободу денег.',
        alertType: '',
        best: false
      }
    ];

    el.pathsGrid.innerHTML = cards.map((c) => `
      <div class="path-card ${c.best ? 'is-best' : ''}">
        <div class="path-top">
          <div class="path-title">${c.title}</div>
          <span class="badge ${c.badgeClass}">${c.badgeText}</span>
        </div>
        <div>
          <div class="path-figure">${c.figure}</div>
          <div class="path-sub">${c.sub}</div>
        </div>
        <div class="path-stats">
          ${c.stats.map(([l, v]) => `<div><div class="stat-label">${l}</div><div class="stat-val">${v}</div></div>`).join('')}
        </div>
        ${c.alert ? `<div class="path-alert ${c.alertType}">${c.alert}</div>` : ''}
      </div>
    `).join('');

    // Table
    const rows = [
      ['Стартовые деньги', `${fmt(state.savings)} BYN`, `${fmt(state.savings)} BYN (докопить до ${Math.round(m.gss.share * 100)}%)`, `${fmt(state.savings)} BYN (ВВ ориентир ${fmt(m.jb.entryFee)} BYN)`, `${fmt(state.savings)} BYN`],
      ['Срок до заселения', '1–2 месяца', `Жёстко ${m.gss.saveMonths} мес`, `Ориентир ~${m.jb.waitMonths} мес (не гарантирован)`, `~${(m.self.months / 12).toFixed(1)} лет`],
      ['Двойная нагрузка (аренда + взнос)', 'Нет', `${fmt(m.gss.doubleLoad)} BYN/мес (${m.gss.saveMonths} мес)`, `${fmt(m.jb.doubleLoad)} BYN/мес (~${m.jb.waitMonths} мес)`, `${fmt(state.comfort)} BYN/мес`],
      ['Платёж после заселения', `${fmt(m.bank.payment)} BYN/мес (14,4%)`, `${fmt(m.gss.creditPayment)} BYN/мес (10,25%)`, `От ${fmt(m.jb.baseBuyoutPayment)} до ~${fmt(m.jb.paymentLastYear)} BYN/мес`, '0 BYN'],
      ['Проверка дохода и ИП', 'Строгий скоринг, ПДН, часто поручители', 'Строгий скоринг на этапе выдачи кредита', 'Без справок о доходах и поручителей', 'Не требуется'],
      ['Собственность', 'Сразу ваша (в залоге у банка)', 'Ваша после покупки (в залоге)', 'У кооператива до полного расчёта', 'Сразу ваша'],
      ['Главный риск', 'Отказ банка, рост СР, высокая переплата', 'Долгое ожидание 38 мес + рост цен жилья', 'Индексация УП по ИПЦ, собственность позже, штраф 0,875%', 'Рост цен на квартиры обгоняет накопления']
    ];
    el.compareTableBody.innerHTML = rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('');

    // Cities active state
    document.querySelectorAll('.city-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.city === state.cityId);
    });

    renderTimeline(m);
    renderLeadPreview(m);
  }

  function updateCityPresets() {
    const city = getCity();
    el.pricePresets.innerHTML = `
      <button type="button" class="preset-chip" data-price="${city.oneRoom}">1-комн (~${fmt(city.oneRoom)})</button>
      <button type="button" class="preset-chip" data-price="${city.twoRoom}">2-комн (~${fmt(city.twoRoom)})</button>
    `;
    el.pricePresets.querySelectorAll('.preset-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.price = Number(btn.dataset.price);
        el.priceRange.value = state.price;
        render();
      });
    });
  }

  function applyCity(cityId, updateDefaults = true) {
    state.cityId = cityId;
    el.citySelect.value = cityId;
    const city = getCity();
    if (updateDefaults) {
      state.price = city.oneRoom;
      state.rent = city.rent1;
      el.priceRange.value = state.price;
      el.rentRange.value = state.rent;
    }
    updateCityPresets();
    render();
  }

  function init() {
    // Populate cities select & cards
    el.citySelect.innerHTML = CITIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
    el.citySelect.value = state.cityId;

    el.citiesGrid.innerHTML = CITIES.map((c) => `
      <button type="button" class="city-card" data-city="${c.id}">
        <div class="city-name">${c.name}</div>
        <div class="city-meta">
          <span>1-к вторичка: <strong>${fmt(c.oneRoom)} BYN</strong> (${fmtUsd(c.oneRoom)})</span>
          <span>2-к вторичка: ${fmt(c.twoRoom)} BYN</span>
          <span>Аренда 1-к: ~${fmt(c.rent1)} BYN/мес</span>
          <span>Сделок ЖБ: ${c.jbDeals}</span>
        </div>
      </button>
    `).join('');

    el.citiesGrid.querySelectorAll('.city-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyCity(btn.dataset.city, true);
        document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // FAQ
    el.faqList.innerHTML = FAQ_ITEMS.map((item, i) => `
      <details class="faq-item" ${i === 0 ? 'open' : ''}>
        <summary>${item.q}</summary>
        <div class="faq-answer">${item.a}</div>
      </details>
    `).join('');

    // Mode tabs
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.mode = btn.dataset.mode;
        render();
      });
    });

    // Life situation scenario pills
    document.querySelectorAll('.scenario-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = SCENARIOS[btn.dataset.scenario];
        if (!sc) return;
        document.querySelectorAll('.scenario-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.cityId = sc.city;
        state.price = sc.price;
        state.income = sc.income;
        state.savings = sc.savings;
        state.comfort = sc.comfort;
        state.rent = sc.rent;
        state.termYears = sc.term;
        state.status = sc.status;

        el.citySelect.value = sc.city;
        el.priceRange.value = sc.price;
        el.incomeRange.value = sc.income;
        el.savingsRange.value = sc.savings;
        el.comfortRange.value = sc.comfort;
        el.rentRange.value = sc.rent;
        el.termRange.value = sc.term;
        el.statusSelect.value = sc.status;
        if (el.scenarioHint) el.scenarioHint.textContent = sc.hint;
        updateCityPresets();
        render();
      });
    });

    // JB Form switch
    document.querySelectorAll('.form-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.form-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.jbForm = btn.dataset.form;
        renderJbForm();
      });
    });

    // Inputs listeners
    el.citySelect.addEventListener('change', (e) => applyCity(e.target.value, true));
    el.priceRange.addEventListener('input', (e) => { state.price = Number(e.target.value); render(); });
    el.incomeRange.addEventListener('input', (e) => { state.income = Number(e.target.value); render(); });
    el.savingsRange.addEventListener('input', (e) => { state.savings = Number(e.target.value); render(); });
    el.comfortRange.addEventListener('input', (e) => { state.comfort = Number(e.target.value); render(); });
    el.rentRange.addEventListener('input', (e) => { state.rent = Number(e.target.value); render(); });
    el.termRange.addEventListener('input', (e) => { state.termYears = Number(e.target.value); render(); });
    el.statusSelect.addEventListener('change', (e) => { state.status = e.target.value; render(); });
    el.inflationRange.addEventListener('input', (e) => { state.inflation = Number(e.target.value); render(); });

    document.querySelectorAll('input[name="recipient"]').forEach((cb) => {
      cb.addEventListener('change', () => renderLeadPreview(computeModels()));
    });

    if (el.copyCalcBtn) {
      el.copyCalcBtn.addEventListener('click', async () => {
        const text = renderLeadPreview(computeModels());
        try {
          await navigator.clipboard.writeText(text);
          el.copyCalcBtn.textContent = 'Расчёт скопирован — можно отправить семье';
          setTimeout(() => { el.copyCalcBtn.textContent = 'Скопировать расчёт для семьи'; }, 2500);
        } catch {
          el.copyCalcBtn.textContent = 'Выделите текст расчёта справа';
        }
      });
    }

    el.leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('userName').value.trim();
      const contact = document.getElementById('userContact').value.trim();
      el.submitResult.hidden = false;
      el.submitResult.textContent = `Карточка для ${name} (${contact}) сформирована. В боевой версии этот JSON автоматически уходит в Bitrix24 / выбранным партнёрам и в Telegram-бот.`;
    });

    updateCityPresets();
    renderJbForm();
    render();
  }

  init();
})();
