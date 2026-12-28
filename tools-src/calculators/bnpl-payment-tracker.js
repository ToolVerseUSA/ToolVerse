/* BNPL Payment Tracker, ToolVerse.
   Loans are stored only in this browser (localStorage). Nothing is
   uploaded. Schedule math is date-based; no random numbers are used.
   Monthly payments fall on the same calendar day each month, clamped
   to the last day of a shorter month (Jan 31, then Feb 28, then Mar 31).
   The schedule always totals the amount left: when the installments do
   not add up to the balance, the final payment is adjusted and a
   warning is shown. */
(function () {
  'use strict';
  var form = document.getElementById('bnpl-form');
  if (!form) return; // not on this page, safe global include

  var STORE_KEY = 'tv-bnpl-loans-v1';
  var DAY = 24 * 60 * 60 * 1000;
  var MAX_COUNT = 520;

  var providerEl = document.getElementById('bnpl-provider');
  var amountEl = document.getElementById('bnpl-amount');
  var installmentEl = document.getElementById('bnpl-installment');
  var countEl = document.getElementById('bnpl-count');
  var freqEl = document.getElementById('bnpl-frequency');
  var dueEl = document.getElementById('bnpl-due');
  var clearBtn = document.getElementById('bnpl-clear');
  var errorEl = document.getElementById('bnpl-error');
  var ledeEl = document.getElementById('bnpl-lede');
  var totalEl = document.getElementById('bnpl-total');
  var weekEl = document.getElementById('bnpl-week');
  var monthEl = document.getElementById('bnpl-month');
  var loansEl = document.getElementById('bnpl-loans');
  var nextDateEl = document.getElementById('bnpl-next-date');
  var nextProviderEl = document.getElementById('bnpl-next-provider');
  var nextAmountEl = document.getElementById('bnpl-next-amount');
  var warnEl = document.getElementById('bnpl-warning');
  var amountWarnEl = document.getElementById('bnpl-amount-warning');
  var scheduleCountEl = document.getElementById('bnpl-schedule-count');
  var scheduleEl = document.getElementById('bnpl-schedule');
  var listEl = document.getElementById('bnpl-list');
  var tracked = false;
  var idCounter = 0;

  function trackUse() {
    if (!tracked && window.ToolVerseTools && typeof window.ToolVerseTools.track === 'function') {
      tracked = true;
      window.ToolVerseTools.track('bnpl-payment-tracker', 'calculators', 'tool_use');
    }
  }

  function money(n) {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function dateStr(d) {
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function parseDate(s) {
    var parts = String(s || '').split('-');
    if (parts.length !== 3) return null;
    var d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    return isNaN(d.getTime()) ? null : d;
  }
  function addDays(d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  }
  // Same calendar day, `months` months after `d`. The day is clamped to
  // the last day of a shorter month, and because each date is worked out
  // from the original due date, Jan 31 gives Feb 28 then Mar 31 again.
  function addMonthsClamped(d, months) {
    var target = new Date(d.getFullYear(), d.getMonth() + months, 1);
    var lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), lastDay));
  }
  function roundCents(n) {
    return Math.round(n * 100) / 100;
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function save(loans) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(loans)); } catch (e) { /* storage full/blocked, tracker still works for this visit */ }
  }

  // All installments for one loan, starting at its next due date.
  // Frequency 30 is the stored value for monthly (kept so saved loans
  // still work); monthly now means the same calendar day, not 30 days.
  // The final payment is adjusted so the schedule totals the amount
  // left, even when count times installment does not match it.
  function loanSchedule(loan) {
    var out = [];
    var start = parseDate(loan.due);
    if (!start) return out;
    var monthly = loan.frequency === 30;
    var remaining = roundCents(loan.amount);
    var count = Math.min(MAX_COUNT, Math.max(1, Math.round(loan.count) || 1));
    for (var i = 0; i < count && remaining > 0; i++) {
      var isLast = i === count - 1;
      var amt = isLast ? remaining : Math.min(loan.installment, remaining);
      amt = roundCents(amt);
      if (amt <= 0) break;
      out.push({
        date: monthly ? addMonthsClamped(start, i) : addDays(start, 14 * i),
        amount: amt,
        provider: loan.provider
      });
      remaining = roundCents(remaining - amt);
    }
    return out;
  }

  // Warning text when installments do not add up to the balance, else ''.
  function amountWarning(loan, schedule) {
    var planned = roundCents(loan.installment * loan.count);
    if (Math.abs(planned - loan.amount) < 0.01) return '';
    var last = schedule.length ? schedule[schedule.length - 1].amount : 0;
    if (planned < loan.amount) {
      return 'Check the amounts for ' + loan.provider + ': ' + loan.count + ' payments of ' +
        money(loan.installment) + ' add up to ' + money(planned) + ', but the amount left is ' +
        money(loan.amount) + '. The final payment has been adjusted to ' + money(last) +
        ' so the schedule totals ' + money(loan.amount) + '.';
    }
    return 'Check the amounts for ' + loan.provider + ': ' + loan.count + ' payments of ' +
      money(loan.installment) + ' add up to ' + money(planned) + ', more than the ' +
      money(loan.amount) + ' left. The schedule ends after ' + schedule.length +
      ' payment' + (schedule.length === 1 ? '' : 's') + ' with a final payment of ' +
      money(last) + ', totaling ' + money(loan.amount) + '.';
  }

  function render() {
    var loans = load();
    var now = new Date();
    now.setHours(0, 0, 0, 0);
    var in7 = new Date(now.getTime() + 7 * DAY);
    var in30 = new Date(now.getTime() + 30 * DAY);

    var total = 0;
    var due7 = 0;
    var due30 = 0;
    var all = [];
    var warnings = [];
    loans.forEach(function (loan) {
      total += loan.amount;
      var schedule = loanSchedule(loan);
      var warning = amountWarning(loan, schedule);
      if (warning) warnings.push(warning);
      schedule.forEach(function (p) {
        all.push(p);
        if (p.date <= in7) due7 += p.amount;
        if (p.date <= in30) due30 += p.amount;
      });
    });
    all.sort(function (a, b) { return a.date - b.date; });

    if (amountWarnEl) {
      amountWarnEl.textContent = warnings.join(' ');
      amountWarnEl.hidden = warnings.length === 0;
    }

    if (loans.length === 0) {
      ledeEl.textContent = 'No loans added yet. Add your first loan above.';
      totalEl.textContent = '-'; weekEl.textContent = '-'; monthEl.textContent = '-';
      loansEl.textContent = '0';
      nextDateEl.textContent = '-'; nextProviderEl.textContent = '-'; nextAmountEl.textContent = '-';
      warnEl.hidden = true;
      if (scheduleCountEl) scheduleCountEl.textContent = '';
      scheduleEl.innerHTML = '';
      listEl.innerHTML = '';
      return;
    }

    totalEl.textContent = money(total);
    weekEl.textContent = money(due7);
    monthEl.textContent = money(due30);
    loansEl.textContent = String(loans.length);
    if (all.length > 0) {
      nextDateEl.textContent = dateStr(all[0].date);
      nextProviderEl.textContent = all[0].provider;
      nextAmountEl.textContent = money(all[0].amount);
      ledeEl.textContent = 'You owe ' + money(total) + ' across ' + loans.length + ' BNPL loan' + (loans.length > 1 ? 's' : '') + '. Your next payment is ' + money(all[0].amount) + ' to ' + all[0].provider + ' on ' + dateStr(all[0].date) + '.';
    }

    // Warning: two payments within 3 days of each other in the next 30 days.
    var crowded = false;
    for (var i = 1; i < all.length; i++) {
      if (all[i].date <= in30 && (all[i].date - all[i - 1].date) <= 3 * DAY) { crowded = true; break; }
    }
    warnEl.hidden = !crowded;

    // Show every upcoming payment, not just the first few.
    if (scheduleCountEl) {
      scheduleCountEl.textContent = 'Showing all ' + all.length + ' upcoming payment' +
        (all.length === 1 ? '' : 's') + ', totaling ' + money(total) + '.';
    }
    var schedHtml = '';
    all.forEach(function (p) {
      schedHtml += '<li>' + dateStr(p.date) + ', ' + escapeHtml(p.provider) + ', ' + money(p.amount) + '</li>';
    });
    scheduleEl.innerHTML = schedHtml;

    var listHtml = '';
    loans.forEach(function (loan) {
      var due = parseDate(loan.due);
      listHtml += '<li>' + escapeHtml(loan.provider) + ', ' + money(loan.amount) + ' left, ' + money(loan.installment) + ' x ' + loan.count + ', next due ' + (due ? dateStr(due) : 'date not set') +
        ' <button type="button" data-remove="' + escapeHtml(loan.id) + '">Remove</button></li>';
    });
    listEl.innerHTML = listHtml;
  }

  listEl.addEventListener('click', function (ev) {
    var id = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-remove') : null;
    if (!id) return;
    var loans = load().filter(function (l) { return String(l.id) !== id; });
    save(loans);
    render();
  });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var amount = parseFloat(amountEl.value);
    var installment = parseFloat(installmentEl.value);
    var count = parseInt(countEl.value, 10);
    var due = dueEl.value;
    function fail(message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
    if (!isFinite(amount) || amount <= 0) {
      fail('Enter the amount left to pay (more than $0).');
      return;
    }
    if (!isFinite(installment) || installment <= 0) {
      fail('Enter the payment per installment (more than $0).');
      return;
    }
    if (!isFinite(count) || count < 1 || count > MAX_COUNT) {
      fail('Enter installments left, from 1 to ' + MAX_COUNT + '.');
      return;
    }
    if (!due || !parseDate(due)) {
      fail('Pick the next due date.');
      return;
    }
    errorEl.hidden = true;
    trackUse();
    var loans = load();
    idCounter += 1;
    loans.push({
      id: 'loan-' + Date.now() + '-' + idCounter,
      provider: providerEl.value,
      amount: roundCents(amount),
      installment: roundCents(installment),
      count: count,
      frequency: parseInt(freqEl.value, 10),
      due: due
    });
    save(loans);
    form.reset();
    countEl.value = '4';
    render();
  });

  clearBtn.addEventListener('click', function () {
    save([]);
    render();
  });

  // Back button and bfcache restore: re-render from saved loans so the
  // schedule on screen always matches the stored data.
  window.addEventListener('pageshow', render);
  render();
})();
