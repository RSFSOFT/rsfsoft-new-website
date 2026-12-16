/* RSF Soft — Multi-Currency Pricing Switcher */
(function () {
  'use strict';

  var RATES = {
    USD: { symbol: '$', rate: 1, code: 'USD' },
    GBP: { symbol: '\u00A3', rate: 0.79, code: 'GBP' },
    EUR: { symbol: '\u20AC', rate: 0.92, code: 'EUR' },
    AED: { symbol: 'AED ', rate: 3.67, code: 'AED' },
    PKR: { symbol: 'Rs ', rate: 278, code: 'PKR' }
  };

  function formatPrice(usd, cur) {
    var cfg = RATES[cur] || RATES.USD;
    var val = Math.round(usd * cfg.rate);
    return cfg.symbol + val.toLocaleString('en-US');
  }

  function applyCurrency(cur) {
    if (!RATES[cur]) cur = 'USD';
    try { localStorage.setItem('rsf_currency', cur); } catch (e) {}

    document.querySelectorAll('[data-usd]').forEach(function (el) {
      var usd = parseFloat(el.getAttribute('data-usd'));
      if (!isNaN(usd)) {
        el.textContent = formatPrice(usd, cur);
      }
    });

    document.querySelectorAll('.currency-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-currency') === cur;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.currency-btn');
    if (btn) {
      applyCurrency(btn.getAttribute('data-currency'));
    }
  });

  function init() {
    var saved = 'USD';
    try { saved = localStorage.getItem('rsf_currency') || 'USD'; } catch (e) {}
    applyCurrency(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
