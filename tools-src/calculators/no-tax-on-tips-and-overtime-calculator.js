/* No Tax on Tips and Overtime Calculator. IRS Schedule 1-A, tax years 2025 to 2028. */
(function () {
  'use strict';
  var form = document.getElementById('no-tax-on-tips-and-overtime-calculator-form');
  if (!form) return;

  var errorEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-error');
  var ledeEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-lede');
  var tracked = false;

  function trackUse() {
    if (!tracked && window.ToolVerseTools && typeof window.ToolVerseTools.track === 'function') {
      tracked = true;
      window.ToolVerseTools.track('no-tax-on-tips-and-overtime-calculator', 'calculators', 'tool_use');
    }
  }
  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }
  function hideError() {
    if (!errorEl) return;
    errorEl.hidden = true;
    errorEl.textContent = '';
  }
  function fmtMoney(value) {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  }

  var statusEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-status');
  var magiEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-magi');
  var tipsEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-tips');
  var overtimeEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-overtime');
  var totalEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-total');
  var tipsOutEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-tips-out');
  var overtimeOutEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-overtime-out');
  var phaseOutEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-phase-out');
  var totalOutEl = document.getElementById('no-tax-on-tips-and-overtime-calculator-total-out');

  function calculate() {
    hideError();
    var status = statusEl.value;
    var magi = parseFloat(magiEl.value);
    var tips = parseFloat(tipsEl.value);
    var overtime = parseFloat(overtimeEl.value);
    if (isNaN(magi) || magi < 0) { showError('Enter a valid MAGI (0 or more).'); return; }
    if (isNaN(tips) || tips < 0) { showError('Enter valid qualified tips (0 or more).'); return; }
    if (isNaN(overtime) || overtime < 0) { showError('Enter a valid qualified overtime premium (0 or more).'); return; }

    var joint = status === 'joint';
    var threshold = joint ? 300000 : 150000;
    var overtimeCap = joint ? 25000 : 12500;
    var steps = magi > threshold ? Math.floor((magi - threshold) / 1000) : 0;
    var reduction = steps * 100;
    var tipsDeduction = Math.max(0, Math.min(tips, 25000) - reduction);
    var overtimeDeduction = Math.max(0, Math.min(overtime, overtimeCap) - reduction);
    if (status === 'mfs') { tipsDeduction = 0; overtimeDeduction = 0; }
    var total = tipsDeduction + overtimeDeduction;

    totalEl.textContent = fmtMoney(total);
    tipsOutEl.textContent = fmtMoney(tipsDeduction);
    overtimeOutEl.textContent = fmtMoney(overtimeDeduction);
    phaseOutEl.textContent = status === 'mfs' ? 'Not eligible' : fmtMoney(reduction);
    totalOutEl.textContent = fmtMoney(total);
    if (status === 'mfs') {
      ledeEl.textContent = 'Married filing separately cannot claim the tips or overtime deduction, so the estimated deduction is $0.';
    } else {
      ledeEl.textContent = 'With ' + fmtMoney(tips) + ' of qualified tips and ' + fmtMoney(overtime) +
        ' of qualified overtime premium, your estimated deduction is ' + fmtMoney(total) + '.';
    }
    trackUse();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    calculate();
  });
  [statusEl, magiEl, tipsEl, overtimeEl].forEach(function (el) {
    el.addEventListener('input', calculate);
    el.addEventListener('change', calculate);
  });
  calculate();
})();
