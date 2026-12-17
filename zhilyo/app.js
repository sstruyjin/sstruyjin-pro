(() => {
  const USD_RATE = 3.04;

  const CITIES = [
    { id: 'minsk', name: 'Минск', oneRoom: 270000, twoRoom: 350000, rent1: 1250, gssShare: 0.50, note: 'В Минске порог ГосСЖСС — 50%. Реальные сделки обычно на 15–20% ниже цен в объявлениях.' },
    { id: 'grodno', name: 'Гродно', oneRoom: 130000, twoRoom: 185000, rent1: 800, gssShare: 0.30, note: 'В Гродно для ГосСЖСС достаточно 30%, а вторичка стоит в 2 раза дешевле Минска.' },
    { id: 'gomel', name: 'Гомель', oneRoom: 115000, twoRoom: 160000, rent1: 650, gssShare: 0.30, note: 'Гомель — один из самых доступных областных центров по соотношению цены м² к доходу.' },
    { id: 'brest', name: 'Брест', oneRoom: 145000, twoRoom: 215000, rent1: 850, gssShare: 0.30, note: 'Брест — самый дорогой из областных центров; аренда 1-к держится около 850 BYN/мес.' },
    { id: 'vitebsk', name: 'Витебск', oneRoom: 108000, twoRoom: 152000, rent1: 680, gssShare: 0.30, note: 'В Витебске порог входа по 1-к вторичке начинается около 95–115 тыс. BYN.' },
    { id: 'mogilev', name: 'Могилёв', oneRoom: 115000, twoRoom: 165000, rent1: 600, gssShare: 0.30, note: 'В Могилёве высокая доля сделок ЖБ (~22% рынка), из-за чего периодически вводятся квоты.' },
    { id: 'bobruisk', name: 'Бобруйск', oneRoom: 92000, twoRoom: 130000, rent1: 520, gssShare: 0.30, note: 'Доступная вторичка; действует региональный порог ГосСЖСС 30%.' },
    { id: 'novopolotsk', name: 'Новополоцк / Полоцк', oneRoom: 95000, twoRoom: 135000, rent1: 550, gssShare: 0.30, note: 'Региональный рынок с умеренными ценами сделок и аренды.' }
  ];

  const SCENARIOS = {
    renter: { city: 'minsk', price: 270000, income: 4800, savings: 25000, comfort: 2100, rent: 1250, term: 12, status: 'employed', hint: 'Снимаете в Минске: проверьте, как бюджет выдерживает либо скачок банковского платежа с 3-го года, либо двойную нагрузку (аренда + взнос) на этапе накопления.' },
    family: { city: 'grodno', price: 185000, income: 4200, savings: 30000, comfort: 1800, rent: 800, term: 12, status: 'employed', hint: 'Семья в Гродно (двушка): сравните реальный платёж после грейса и отправьте карточку расчёта второму взрослому.' },
    ip: { city: 'gomel', price: 145000, income: 5000, savings: 25000, comfort: 2000, rent: 650, term: 10, status: 'ip', hint: 'ИП / переменный доход: банки часто режут одобряемую сумму по декларациям, поэтому рядом показана альтернатива без справок о доходах.' },
    compare: { city: 'minsk', price: 270000, income: 6200, savings: 60000, comfort: 2700, rent: 0, term: 15, status: 'employed', hint: 'Чистое сравнение с кредитом: если банк одобряет нужную сумму с комфортным платежом после грейса, кредит часто проще и даёт собственность сразу.' }
  };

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
    inflation: 5.0
  };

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
    summaryMain: document.getElementById('summaryMain'),
    summaryNote: document.getElementById('summaryNote'),
    pathsGrid: document.getElementById('pathsGrid'),
    timelineChart: document.getElementById('timelineChart'),
    compareTableBody: document.getElementById('compareTableBody'),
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

    const bankSafePay = Math.min(state.comfort, state.income * 0.42);
    const maxBankPrice = state.status === 'rejected'
      ? 0
      : state.savings + maxLoanFromPayment(bankSafePay, 14.4, 240);

    const jbMonthlyRate = 0.5 / 100;
    const jbAffordableLoan = state.comfort * (1 - Math.pow(1 + jbMonthlyRate, -totalMonths)) / jbMonthlyRate;
    const maxJbPrice = state.savings + jbAffordableLoan * 0.92;

    const targetPrice = state.mode === 'property'
      ? state.price
      : Math.max(80000, Math.round(Math.min(Math.max(maxJbPrice, city.oneRoom), 450000) / 5000) * 5000);

    // 1. Беларусбанк «Ипотека Экспресс» (грейс 6% 1-6 мес -> 12% 7-30 мес -> 14,4% с 31 мес, 20 лет)
    const bankMonths = 240;
    const bankLoan = Math.max(0, targetPrice - state.savings);
    const bankGrace6 = annuity(bankLoan, 6.0, bankMonths);
    const bankGrace12 = annuity(bankLoan, 12.0, bankMonths);
    const bankBasePay = annuity(bankLoan, 14.4, bankMonths);
    const bankTotalPay = state.savings + bankGrace6 * 6 + bankGrace12 * 24 + bankBasePay * (bankMonths - 30);
    const bankPdn = state.income > 0 ? (bankBasePay / state.income) * 100 : 100;
    let bankStatus = 'ok';
    let bankAlert = '';
    if (state.status === 'rejected') {
      bankStatus = 'no';
      bankAlert = 'Вы указали отказ банка — в текущей ситуации требуется созаёмщик или альтернативный маршрут.';
    } else if (state.status === 'ip' || bankPdn > 45) {
      bankStatus = 'warn';
      bankAlert = bankPdn > 45
        ? `После грейса платёж займёт ${Math.round(bankPdn)}% дохода семьи — высокий риск отказа по ПДН.`
        : 'Для ИП банки оценивают доход по декларациям за 6–12 мес и часто режут лимит.';
    } else if (bankBasePay > state.comfort) {
      bankStatus = 'warn';
      bankAlert = `После грейса платёж вырастет на ${fmt(bankBasePay - bankGrace12)} BYN и превысит комфортный бюджет.`;
    }

    // 2. ГосСЖСС (38 мес накопление, 10,25% кредит 10 лет)
    const gssSaveMonths = 38;
    const gssTargetSave = targetPrice * city.gssShare;
    const gssNeedToSave = Math.max(0, gssTargetSave - state.savings);
    const gssSaveMonthly = gssNeedToSave > 0 ? gssNeedToSave / (gssSaveMonths * 1.12) : 0;
    const gssDoubleLoad = gssSaveMonthly + state.rent;
    const gssLoan = Math.max(0, targetPrice - Math.max(state.savings, gssTargetSave));
    const gssCreditPayment = annuity(gssLoan, 10.25, 120);
    const gssTotalPay = state.savings + gssSaveMonthly * gssSaveMonths + state.rent * gssSaveMonths + gssCreditPayment * 120;
    let gssStatus = 'ok';
    let gssAlert = '';
    if (state.status === 'rejected') {
      gssStatus = 'no';
      gssAlert = 'Через 38 месяцев банк всё равно проведёт полную проверку ПДН при выдаче кредита.';
    } else if (gssDoubleLoad > state.comfort) {
      gssStatus = 'warn';
      gssAlert = `Двойная нагрузка (аренда + вклад = ${fmt(gssDoubleLoad)} BYN/мес) выше бюджета все 38 мес.`;
    } else if (city.id === 'minsk') {
      gssAlert = 'Для Минска действует обязательный порог накопления 50%.';
    }

    // 3. ПК «Жилищный баланс» (форма «Ц»)
    const jbEntryFee = targetPrice * 0.005;
    const jbTargetAccum = targetPrice * 0.26;
    const jbMonthlySaveBudget = Math.max(350, state.comfort - state.rent);
    const jbEffectiveStart = Math.max(0, state.savings - jbEntryFee);
    const jbMissingAccum = Math.max(0, jbTargetAccum - jbEffectiveStart);

    let jbWaitMonths = jbMissingAccum > 0 ? Math.ceil(jbMissingAccum / (jbMonthlySaveBudget * 1.015)) : 7;
    jbWaitMonths = Math.max(7, Math.min(jbWaitMonths, 60));

    const jbAccumAtBuy = jbEffectiveStart + jbMonthlySaveBudget * jbWaitMonths;
    const jbDeficit = Math.max(0, targetPrice - jbAccumAtBuy);
    const jbOneTimeFee = jbDeficit * 0.05;
    const jbDebtAfterBuy = jbDeficit + jbOneTimeFee;
    const jbBuyoutMonths = Math.max(24, totalMonths - jbWaitMonths);
    const jbBaseBuyoutPayment = annuity(jbDebtAfterBuy, 6.0, jbBuyoutMonths);
    const jbDoubleLoad = jbMonthlySaveBudget + state.rent;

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
      jbAlert = `Платёж после заселения (${fmt(jbBaseBuyoutPayment)} BYN) выше комфортного. Увеличьте срок до 15 лет или снизьте бюджет объекта.`;
    } else if (state.rent > 0 && jbDoubleLoad > state.comfort) {
      jbStatus = 'warn';
      jbAlert = `Во время накопления (~${jbWaitMonths} мес) придётся совмещать аренду и взнос (${fmt(jbDoubleLoad)} BYN/мес).`;
    } else {
      jbAlert = `Ожидание ~${jbWaitMonths} мес (срок не гарантирован). При ИПЦ ${state.inflation}% платёж к концу срока вырастет до ~${fmt(jbPaymentLastYear)} BYN.`;
    }

    // 4. Аренда + копить самому
    const selfSaveMonthly = Math.max(200, state.comfort - state.rent);
    const selfMissing = Math.max(0, targetPrice - state.savings);
    const selfMonths = selfMissing > 0 ? Math.min(240, Math.ceil(selfMissing / (selfSaveMonthly * 1.03))) : 0;
    const selfTotalRentLost = state.rent * selfMonths;
    const selfTotalPay = targetPrice + selfTotalRentLost;

    return {
      city, targetPrice, maxBankPrice, maxJbPrice,
      bank: { loan: bankLoan, grace6: bankGrace6, grace12: bankGrace12, basePay: bankBasePay, totalPay: bankTotalPay, pdn: bankPdn, status: bankStatus, alert: bankAlert },
      gss: { share: city.gssShare, saveMonths: gssSaveMonths, saveMonthly: gssSaveMonthly, doubleLoad: gssDoubleLoad, creditPayment: gssCreditPayment, totalPay: gssTotalPay, status: gssStatus, alert: gssAlert },
      jb: { entryFee: jbEntryFee, oneTimeFee: jbOneTimeFee, waitMonths: jbWaitMonths, saveMonthly: jbMonthlySaveBudget, doubleLoad: jbDoubleLoad, baseBuyoutPayment: jbBaseBuyoutPayment, paymentLastYear: jbPaymentLastYear, totalPay: jbTotalPay, status: jbStatus, alert: jbAlert },
      self: { months: selfMonths, saveMonthly: selfSaveMonthly, rentLost: selfTotalRentLost, totalPay: selfTotalPay }
    };
  }

  function renderTimeline(m) {
    const years = Math.min(12, Math.max(6, state.termYears));
    const data = [];
    for (let y = 1; y <= years; y++) {
      let bankVal = 0;
      if (state.status !== 'rejected') {
        bankVal = y === 1 ? (m.bank.grace6 + m.bank.grace12) / 2 : (y === 2 ? m.bank.grace12 : m.bank.basePay);
      }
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

    const maxVal = Math.max(state.comfort * 1.25, ...data.flatMap((d) => [d.bank, d.jb, d.gss]));
    const W = 860, H = 230, padL = 56, padR = 16, padT = 18, padB = 34;
    const chartW = W - padL - padR, chartH = H - padT - padB;
    const groupW = chartW / years, barW = Math.min(18, (groupW - 14) / 3);
    const yPos = (v) => padT + chartH - (v / maxVal) * chartH;
    const limitY = yPos(state.comfort);

    let barsSvg = '';
    data.forEach((d, idx) => {
      const gx = padL + idx * groupW + (groupW - barW * 3 - 6) / 2;
      const items = [
        { val: d.bank, color: '#26598F', x: gx },
        { val: d.jb, color: d.jb > state.comfort ? '#B42318' : '#0F5C55', x: gx + barW + 3 },
        { val: d.gss, color: '#B07A1E', x: gx + (barW + 3) * 2 }
      ];
      items.forEach((it) => {
        if (it.val <= 0) return;
        const h = (it.val / maxVal) * chartH;
        const y = padT + chartH - h;
        barsSvg += `<rect x="${it.x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="3" fill="${it.color}" opacity="0.92"><title>Год ${d.year}: ${fmt(it.val)} BYN/мес</title></rect>`;
      });
      const labelX = padL + idx * groupW + groupW / 2;
      barsSvg += `<text x="${labelX.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="#646D7A">${d.year} г.</text>`;
    });

    const ticks = [0, 0.5, 1].map((k) => {
      const val = maxVal * k;
      const y = yPos(val);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#E6E1D9" stroke-width="1"/><text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#646D7A">${fmt(val)}</text>`;
    }).join('');

    el.timelineChart.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:600px;display:block;">
        ${ticks}
        ${barsSvg}
        <line x1="${padL}" y1="${limitY.toFixed(1)}" x2="${W - padR}" y2="${limitY.toFixed(1)}" stroke="#D95D39" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="${W - padR - 4}" y="${(limitY - 6).toFixed(1)}" text-anchor="end" font-size="11" font-weight="700" fill="#D95D39">Комфорт: ${fmt(state.comfort)} BYN</text>
      </svg>
    `;
  }

  function renderLeadPreview(m) {
    const recipients = Array.from(document.querySelectorAll('input[name="recipient"]:checked')).map((cb) => cb.value);
    const statusMap = { employed: 'Официальная ЗП', ip: 'ИП / переменный доход', rejected: 'Отказ банка' };
    const text = [
      `Город: ${m.city.name}`,
      `Квартира: ${fmt(m.targetPrice)} BYN (${fmtUsd(m.targetPrice)})`,
      `Доход семьи: ${fmt(state.income)} BYN/мес (${statusMap[state.status]})`,
      `Накопления: ${fmt(state.savings)} BYN (${fmtUsd(state.savings)})`,
      `Аренда: ${fmt(state.rent)} BYN/мес | Комфорт: ${fmt(state.comfort)} BYN/мес`,
      `---`,
      `Беларусбанк: грейс ${fmt(m.bank.grace6)} / ${fmt(m.bank.grace12)} → с 3-го года ${fmt(m.bank.basePay)} BYN/мес`,
      `ГосСЖСС (${Math.round(m.gss.share * 100)}%, 38 мес): ${fmt(m.gss.creditPayment)} BYN/мес после накопления`,
      `ЖБ «Ц»: ожидание ~${m.jb.waitMonths} мес, выкуп от ${fmt(m.jb.baseBuyoutPayment)} BYN/мес (ИПЦ ${state.inflation}%)`,
      `Аренда + копить: ~${(m.self.months / 12).toFixed(1)} лет`,
      `---`,
      `Получатели: ${recipients.length ? recipients.join('; ') : 'не выбраны'}`
    ].join('\n');
    el.leadCardPreview.textContent = text;
    return text;
  }

  function render() {
    const city = getCity();
    const m = computeModels();

    el.cityHint.textContent = city.note;
    el.priceBadge.textContent = `${fmt(state.price)} BYN (${fmtUsd(state.price)})`;
    el.incomeBadge.textContent = `${fmt(state.income)} BYN/мес`;
    el.savingsBadge.textContent = `${fmt(state.savings)} BYN (${fmtUsd(state.savings)})`;
    el.comfortBadge.textContent = `${fmt(state.comfort)} BYN/мес`;
    el.rentBadge.textContent = `${fmt(state.rent)} BYN/мес`;
    el.termBadge.textContent = `${state.termYears} лет`;
    el.inflationBadge.textContent = `${state.inflation.toFixed(1)}%`;
    el.propertyPriceWrap.style.display = state.mode === 'property' ? 'block' : 'none';

    if (state.mode === 'budget') {
      el.summaryMain.textContent = `Доступный бюджет в г. ${city.name}: ~${fmt(m.targetPrice)} BYN (${fmtUsd(m.targetPrice)})`;
      const bankNote = state.status === 'rejected'
        ? 'Банковский кредит сейчас ограничен отказом.'
        : `Через банк (14,4%, 20 лет) доступно до ~${fmt(m.maxBankPrice)} BYN.`;
      el.summaryNote.textContent = `${bankNote} Через ПК «Жилищный баланс» (на ${state.termYears} лет) — до ~${fmt(m.maxJbPrice)} BYN.`;
    } else {
      el.summaryMain.textContent = `Сравнение на квартире в г. ${city.name}: ${fmt(m.targetPrice)} BYN (${fmtUsd(m.targetPrice)})`;
      el.summaryNote.textContent = `Свои накопления покрывают ${Math.round((state.savings / m.targetPrice) * 100)}% цены. Обратите внимание на скачок платежа после грейс-периода у банка.`;
    }

    const bankHtml = `
      <div class="path-card ${m.bank.status === 'ok' && m.bank.basePay <= state.comfort ? 'is-best' : ''}">
        <div class="path-top">
          <div class="path-title">Беларусбанк «Ипотека Экспресс»</div>
          <span class="badge ${m.bank.status === 'ok' ? 'badge-ok' : (m.bank.status === 'warn' ? 'badge-warn' : 'badge-no')}">${m.bank.status === 'ok' ? 'Проходит по доходу' : (m.bank.status === 'warn' ? 'Риск после грейса' : 'Отказ / сложно')}</span>
        </div>
        <div class="two-tier-box">
          <div>
            <div class="tier-label">1–6 мес (6%) / 7–30 мес (12%)</div>
            <div class="tier-val">${state.status === 'rejected' ? '—' : fmt(m.bank.grace6) + ' / ' + fmt(m.bank.grace12)} BYN</div>
          </div>
          <div>
            <div class="tier-label">С 31-го месяца (14,4%)</div>
            <div class="tier-val is-jump">${state.status === 'rejected' ? 'Нет одобрения' : fmt(m.bank.basePay) + ' BYN/мес'}</div>
          </div>
        </div>
        <div class="path-stats">
          <div><div class="stat-label">Заселение</div><div class="stat-val">Сразу (1–2 мес)</div></div>
          <div><div class="stat-label">Собственность</div><div class="stat-val">Сразу (в залоге)</div></div>
          <div><div class="stat-label">Доля в доходе</div><div class="stat-val">${Math.round(m.bank.pdn)}%</div></div>
          <div><div class="stat-label">Всего выплат (20 лет)</div><div class="stat-val">${fmt(m.bank.totalPay)} BYN</div></div>
        </div>
        ${m.bank.alert ? `<div class="path-alert ${m.bank.status === 'no' ? 'danger' : 'warn'}">${m.bank.alert}</div>` : ''}
      </div>
    `;

    const otherCards = [
      {
        title: 'ПК «Жилищный баланс» (форма «Ц»)',
        badgeClass: m.jb.status === 'ok' ? 'badge-ok' : 'badge-warn',
        badgeText: m.jb.status === 'ok' ? 'Без справок о доходе' : 'Нужна настройка',
        figure: `${fmt(m.jb.baseBuyoutPayment)} BYN/мес`,
        sub: `Старт выкупа · ожидание ~${m.jb.waitMonths} мес`,
        stats: [
          ['ЕЧВ 5% при покупке', `${fmt(m.jb.oneTimeFee)} BYN`],
          ['Собственность', 'После полной выплаты'],
          ['К концу срока (ИПЦ ' + state.inflation + '%)', `~${fmt(m.jb.paymentLastYear)} BYN/мес`],
          ['Итого с арендой', `~${fmt(m.jb.totalPay)} BYN`]
        ],
        alert: m.jb.alert,
        alertType: m.jb.status === 'warn' ? 'warn' : '',
        best: m.bank.status !== 'ok' && m.jb.status === 'ok'
      },
      {
        title: `ГосСЖСС Беларусбанка (${Math.round(m.gss.share * 100)}%)`,
        badgeClass: m.gss.status === 'ok' ? 'badge-ok' : (m.gss.status === 'warn' ? 'badge-warn' : 'badge-no'),
        badgeText: m.gss.status === 'ok' ? 'Ставка 10,25%' : (m.gss.status === 'warn' ? 'Тяжёлый старт' : 'Риск ПДН'),
        figure: `${fmt(m.gss.creditPayment)} BYN/мес`,
        sub: `Кредит после 38 мес накопления`,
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
        badgeText: m.self.months <= 60 ? 'Свобода денег' : 'Долгий срок',
        figure: `${(m.self.months / 12).toFixed(1)} лет`,
        sub: `Откладывая по ${fmt(m.self.saveMonthly)} BYN/мес`,
        stats: [
          ['Уйдёт на аренду', `${fmt(m.self.rentLost)} BYN`],
          ['Собственность', 'Сразу после покупки'],
          ['Переплата банку', '0 BYN'],
          ['Итого с арендой', `${fmt(m.self.totalPay)} BYN`]
        ],
        alert: state.rent > 0 ? `На аренду за время накопления уйдёт ~${fmt(m.self.rentLost)} BYN.` : 'Без расходов на аренду накопление сохраняет полную свободу средств.',
        alertType: '',
        best: false
      }
    ].map((c) => `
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

    el.pathsGrid.innerHTML = bankHtml + otherCards;

    const rows = [
      ['Платёж в 1–2 год', `${fmt(m.bank.grace6)} / ${fmt(m.bank.grace12)} BYN (грейс)`, `${fmt(m.gss.doubleLoad)} BYN (вклад + аренда)`, `${fmt(m.jb.doubleLoad)} BYN (взнос + аренда)`, `${fmt(state.comfort)} BYN (копилка + аренда)`],
      ['Платёж с 3-го года', `${fmt(m.bank.basePay)} BYN/мес (14,4%)`, `${fmt(m.gss.creditPayment)} BYN/мес (с 39-го мес)`, `От ${fmt(m.jb.baseBuyoutPayment)} до ~${fmt(m.jb.paymentLastYear)} BYN/мес`, '0 BYN после покупки'],
      ['Срок до заселения', '1–2 месяца', 'Жёстко 38 мес', `Ориентир ~${m.jb.waitMonths} мес (не гарантирован)`, `~${(m.self.months / 12).toFixed(1)} лет`],
      ['Справки и ИП', 'Строгий ПДН; ИП — декларации', 'Строгий ПДН через 38 мес', 'Без справок о доходах и поручителей', 'Не требуется'],
      ['Собственность', 'Сразу ваша (в залоге)', 'Ваша после покупки (в залоге)', 'У кооператива до полного расчёта', 'Сразу ваша'],
      ['Главный риск', 'Скачок платежа после грейса / отказ', 'Жёсткий срок + рост цен на жильё', 'Индексация УП по ИПЦ, штраф 0,875%', 'Рост цен на квартиры обгоняет вклад']
    ];
    el.compareTableBody.innerHTML = rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('');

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
    document.querySelectorAll('.city-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyCity(btn.dataset.city, true);
        document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.mode = btn.dataset.mode;
        render();
      });
    });

    document.querySelectorAll('.scenario-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = SCENARIOS[btn.dataset.scenario];
        if (!sc) return;
        document.querySelectorAll('.scenario-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.cityId = sc.city; state.price = sc.price; state.income = sc.income;
        state.savings = sc.savings; state.comfort = sc.comfort; state.rent = sc.rent;
        state.termYears = sc.term; state.status = sc.status;
        el.citySelect.value = sc.city; el.priceRange.value = sc.price; el.incomeRange.value = sc.income;
        el.savingsRange.value = sc.savings; el.comfortRange.value = sc.comfort; el.rentRange.value = sc.rent;
        el.termRange.value = sc.term; el.statusSelect.value = sc.status;
        el.scenarioHint.textContent = sc.hint;
        updateCityPresets();
        render();
      });
    });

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

    el.copyCalcBtn.addEventListener('click', async () => {
      const text = renderLeadPreview(computeModels());
      try {
        await navigator.clipboard.writeText(text);
        el.copyCalcBtn.textContent = 'Скопировано для семьи';
        setTimeout(() => { el.copyCalcBtn.textContent = 'Скопировать для семьи'; }, 2500);
      } catch {
        el.copyCalcBtn.textContent = 'Выделите текст ниже';
      }
    });

    el.leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('userName').value.trim();
      const contact = document.getElementById('userContact').value.trim();
      el.submitResult.hidden = false;
      el.submitResult.textContent = `Расчёт для ${name} (${contact}) готов. В боевой версии карточка сразу уходит выбранным партнёрам и в Telegram-бот.`;
    });

    updateCityPresets();
    render();
  }

  init();
})();
