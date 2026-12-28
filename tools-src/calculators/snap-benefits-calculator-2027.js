/* SNAP Benefits Calculator FY 2027. */
(function () {
  'use strict';
  var form = document.getElementById('snap-benefits-calculator-2027-form');
  if (!form) return;

  var prefix = 'snap-benefits-calculator-2027-';
  var sizeEl = document.getElementById(prefix + 'size');
  var netEl = document.getElementById(prefix + 'net');
  var grossEl = document.getElementById(prefix + 'gross');
  var errorEl = document.getElementById(prefix + 'error');
  var tracked = false;

  function fmt(v) {
    return v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  }
  function setText(id, text) {
    document.getElementById(prefix + id).textContent = text;
  }
  function clearOutputs() {
    setText('total', '-');
    setText('lede', '');
    setText('out-max', '-');
    setText('out-benefit', '-');
    setText('out-netLimit', '-');
    setText('out-grossLimit', '-');
  }
  function showError(message) {
    clearOutputs();
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = !message;
    }
  }
  // Returns a number, or null when the field is empty, negative or not a number.
  function readAmount(el) {
    var raw = String(el.value || '').trim();
    if (raw === '') return null;
    var n = Number(raw);
    if (!isFinite(n) || n < 0) return null;
    return n;
  }

  function calculate() {
    var size = readAmount(sizeEl);
    var net = readAmount(netEl);
    var gross = readAmount(grossEl);

    if (size === null || Math.round(size) !== size || size < 1 || size > 50) {
      showError('Enter a household size from 1 to 50.');
      return;
    }
    if (net === null || net > 1000000) {
      showError('Enter net monthly income of $0 or more.');
      return;
    }
    if (gross === null || gross > 1000000) {
      showError('Enter gross monthly income of $0 or more.');
      return;
    }
    if (errorEl) { errorEl.textContent = ''; errorEl.hidden = true; }

    var maxTable = [0, 306, 562, 808, 1023, 1217, 1463, 1616, 1841];
    var max = size <= 8 ? maxTable[size] : Math.min(3887, 1841 + 225 * (size - 8));
    var netTable = [0, 1330, 1804, 2277, 2750, 3224, 3697, 4170, 4644];
    var netLimit = size <= 8 ? netTable[size] : 4644 + 474 * (size - 8);
    var grossLimit = Math.round(netLimit * 1.3);

    var overGross = gross > grossLimit;
    var overNet = net > netLimit;
    var benefit = Math.max(0, max - Math.ceil(net * 0.30));
    if (overGross || overNet) {
      // Over an income limit, the federal estimate is no benefit.
      benefit = 0;
    } else if (size <= 2 && benefit > 0 && benefit < 25) {
      benefit = 25;
    }

    var lede;
    if (overGross) {
      lede = 'Your gross monthly income of ' + fmt(gross) + ' is above the federal gross income limit of ' +
        fmt(grossLimit) + ' for a household of ' + size + ', so this estimate shows no benefit. ' +
        'Some states use broader eligibility rules, so check with your state agency. Estimate only.';
    } else if (overNet) {
      lede = 'Your net monthly income of ' + fmt(net) + ' is above the federal net income limit of ' +
        fmt(netLimit) + ' for a household of ' + size + ', so this estimate shows no benefit. ' +
        'Some states use broader eligibility rules, so check with your state agency. Estimate only.';
    } else {
      lede = 'Estimate only. Your state agency decides eligibility and the final amount.';
    }

    setText('total', fmt(benefit));
    setText('lede', lede);
    setText('out-max', fmt(max));
    setText('out-benefit', fmt(benefit));
    setText('out-netLimit', fmt(netLimit));
    setText('out-grossLimit', fmt(grossLimit));

    if (!tracked && window.ToolVerseTools && typeof window.ToolVerseTools.track === 'function') {
      tracked = true;
      window.ToolVerseTools.track('snap-benefits-calculator-2027', 'calculators', 'tool_use');
    }
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  [sizeEl, netEl, grossEl].forEach(function (el) {
    el.addEventListener('input', calculate);
    el.addEventListener('change', calculate);
  });
  // Back button and bfcache restore can bring back edited inputs with a
  // stale result. Recalculate from the inputs now on screen.
  window.addEventListener('pageshow', calculate);
  calculate();
})();
