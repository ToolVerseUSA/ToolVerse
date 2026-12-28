/* Debt Snowball vs Avalanche Calculator.
   Minimum payment model, matching the formula shown on the page:
   each month a debt's minimum is that month's interest plus 1% of the
   balance, at least $25, and never more than the balance owed.
   Debt names are written with textContent only, never innerHTML, so a
   name containing HTML is shown as plain text and cannot inject markup. */
(function () {
  'use strict';
  var form = document.getElementById('debt-snowball-vs-avalanche-calculator-form');
  if (!form) return;

  var prefix = 'debt-snowball-vs-avalanche-calculator-';
  var MAX_MONTHS = 600; // 50 years
  var tracked = false;

  function fmt(v) {
    return v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  }
  function el(id) { return document.getElementById(prefix + id); }
  function setText(id, text) { el(id).textContent = text; }

  // Returns a number, or null when the field is empty, negative or not a number.
  function readAmount(id) {
    var raw = String(el(id).value || '').trim();
    if (raw === '') return null;
    var n = Number(raw);
    if (!isFinite(n) || n < 0) return null;
    return n;
  }
  function debtName(id, fallback) {
    var nameEl = el(id);
    var name = nameEl ? String(nameEl.value || '').trim() : '';
    return name || fallback;
  }

  function clearOutputs() {
    setText('total', '-');
    setText('lede', '');
    setText('out-snowMonths', '-');
    setText('out-snowInterest', '-');
    setText('out-avalMonths', '-');
    setText('out-avalInterest', '-');
    setText('out-saved', '-');
    setText('out-snowOrder', '-');
    setText('out-avalOrder', '-');
  }
  function showError(message) {
    clearOutputs();
    var errorEl = el('error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = !message;
    }
  }

  function simulate(order, budget, inputDebts) {
    var debts = inputDebts.map(function (d) {
      return { name: d.name, b: d.b, r: d.r / 100, recorded: false };
    });
    var initialTotal = debts.reduce(function (sum, d) { return sum + d.b; }, 0);
    // Stop early once the balance has clearly run away, instead of
    // compounding for 600 months into an absurd interest figure.
    var runawayCap = Math.max(initialTotal * 5, initialTotal + 1000000);
    var months = 0;
    var interest = 0;
    var payoffOrder = [];
    var firstMonthInterest = debts.reduce(function (sum, d) {
      return sum + (d.b > 0 ? d.b * d.r / 12 : 0);
    }, 0);

    function totalBalance() {
      return debts.reduce(function (sum, d) { return sum + Math.max(0, d.b); }, 0);
    }
    function recordPaidOff() {
      debts.forEach(function (d) {
        if (d.b <= 0.01 && !d.recorded) { d.recorded = true; payoffOrder.push(d.name); }
      });
    }
    recordPaidOff();

    while (totalBalance() > 0.01 && months < MAX_MONTHS) {
      months += 1;
      var remaining = budget;
      var monthInterest = debts.map(function (d) {
        if (d.b <= 0) return 0;
        var i = d.b * d.r / 12;
        interest += i;
        d.b += i;
        return i;
      });
      var idx = debts.map(function (d, i) { return i; })
        .filter(function (i) { return debts[i].b > 0.01; });
      idx.sort(function (a, b) {
        return order === 'snow' ? debts[a].b - debts[b].b : debts[b].r - debts[a].r;
      });
      // Minimums first: interest plus 1% of balance, at least $25.
      idx.forEach(function (i) {
        var minimum = Math.min(debts[i].b, Math.max(25, monthInterest[i] + debts[i].b * 0.01));
        var pay = Math.min(remaining, minimum);
        debts[i].b -= pay;
        remaining -= pay;
      });
      // Extra budget goes to the target debt, then the next one.
      for (var k = 0; k < idx.length && remaining > 0; k++) {
        var extra = Math.min(remaining, debts[idx[k]].b);
        debts[idx[k]].b -= extra;
        remaining -= extra;
      }
      recordPaidOff();
      if (totalBalance() > runawayCap) break;
    }

    var remainingBalance = totalBalance();
    var paidOff = remainingBalance <= 0.01;
    return {
      paidOff: paidOff,
      months: months,
      interest: interest,
      order: payoffOrder,
      remainingBalance: remainingBalance,
      // True when the budget does not even cover monthly interest, or
      // the balance ended higher than it started: it keeps growing.
      growing: !paidOff && (budget <= firstMonthInterest || remainingBalance > initialTotal),
      firstMonthInterest: firstMonthInterest
    };
  }

  function monthsText(result) {
    if (result.paidOff) return result.months + ' months';
    return result.growing ? 'Never at this budget' : 'Over 50 years';
  }
  function interestText(result) {
    if (result.paidOff) return fmt(result.interest);
    return result.growing ? 'Balance keeps growing' : 'Not shown, over 50 years';
  }

  function calculate() {
    var budget = readAmount('budget');
    var balances = [readAmount('b1'), readAmount('b2'), readAmount('b3')];
    var rates = [readAmount('r1'), readAmount('r2'), readAmount('r3')];

    if (budget === null || budget <= 0 || budget > 1000000) {
      showError('Enter a total monthly debt budget of more than $0.');
      return;
    }
    for (var i = 0; i < 3; i++) {
      if (balances[i] === null || balances[i] > 10000000) {
        showError('Enter Debt ' + (i + 1) + ' balance as $0 or more. Use $0 if you have no such debt.');
        return;
      }
      if (rates[i] === null || rates[i] > 100) {
        showError('Enter Debt ' + (i + 1) + ' APR from 0% to 100%.');
        return;
      }
    }
    if (balances[0] + balances[1] + balances[2] <= 0) {
      showError('Enter at least one debt balance of more than $0.');
      return;
    }
    var errorEl = el('error');
    if (errorEl) { errorEl.textContent = ''; errorEl.hidden = true; }

    var inputDebts = [0, 1, 2].map(function (n) {
      return {
        name: debtName('name' + (n + 1), 'Debt ' + (n + 1)),
        b: balances[n],
        r: rates[n]
      };
    }).filter(function (d) { return d.b > 0; });

    var snow = simulate('snow', budget, inputDebts);
    var aval = simulate('aval', budget, inputDebts);

    setText('out-snowMonths', monthsText(snow));
    setText('out-snowInterest', interestText(snow));
    setText('out-avalMonths', monthsText(aval));
    setText('out-avalInterest', interestText(aval));
    // textContent only: names are shown as text, never parsed as HTML.
    setText('out-snowOrder', snow.order.join(', ') || '-');
    setText('out-avalOrder', aval.order.join(', ') || '-');

    if (!snow.paidOff || !aval.paidOff) {
      setText('total', '-');
      setText('out-saved', '-');
      if (snow.growing || aval.growing) {
        setText('lede', 'At ' + fmt(budget) + ' a month, these debts will not be paid off. ' +
          'The budget does not cover the monthly interest (about ' + fmt(snow.firstMonthInterest) +
          ' in the first month) and the minimum payments, so the balances keep growing. ' +
          'Increase the monthly budget above the monthly interest and try again.');
      } else {
        setText('lede', 'At ' + fmt(budget) + ' a month, these debts are not paid off within 50 years (600 months), ' +
          'so no interest total is shown. Increase the monthly budget to see a payoff date.');
      }
    } else {
      var saved = Math.max(0, snow.interest - aval.interest);
      setText('total', fmt(saved));
      setText('out-saved', fmt(saved));
      setText('lede', 'Avalanche usually saves interest. Snowball can be easier to stick with because the first debt disappears sooner.');
    }

    if (!tracked && window.ToolVerseTools && typeof window.ToolVerseTools.track === 'function') {
      tracked = true;
      window.ToolVerseTools.track('debt-snowball-vs-avalanche-calculator', 'calculators', 'tool_use');
    }
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  ['budget', 'b1', 'r1', 'b2', 'r2', 'b3', 'r3', 'name1', 'name2', 'name3'].forEach(function (id) {
    var field = el(id);
    if (field) {
      field.addEventListener('input', calculate);
      field.addEventListener('change', calculate);
    }
  });
  // Back button and bfcache restore can bring back edited inputs with a
  // stale result. Recalculate from the inputs now on screen.
  window.addEventListener('pageshow', calculate);
  calculate();
})();
