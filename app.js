(function () {
  'use strict';

  var state = { selectedId: null, months: 1 };

  // ---------- 포맷 ----------
  function maskAccountNumber(no) {
    var d = String(no).replace(/\D/g, '');
    return d.slice(0, 3) + '-****-' + d.slice(-4);
  }

  function formatAmount(n) {
    return n.toLocaleString('ko-KR') + '원';
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatDateTime(date) {
    return date.getFullYear() + '.' + pad(date.getMonth() + 1) + '.' + pad(date.getDate()) +
      ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  // ---------- 날짜 ----------
  function startOfToday() {
    var t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }

  // daysAgo(오늘 기준 N일 전) 또는 monthsAgo + daysOffset(조회 시작일 기준)으로 실제 Date를 만든다.
  function toDate(tx) {
    var d;
    if (tx.monthsAgo != null) {
      d = monthsAgo(tx.monthsAgo);
      d.setDate(d.getDate() - (tx.daysOffset || 0));
    } else {
      d = startOfToday();
      d.setDate(d.getDate() - tx.daysAgo);
    }
    var parts = tx.time.split(':');
    d.setHours(Number(parts[0]), Number(parts[1]));
    return d;
  }

  // 오늘 00:00 기준 N개월 전. 말일 넘침 방지(예: 3/31 → 2/28).
  function monthsAgo(months) {
    var today = startOfToday();
    var target = new Date(today.getFullYear(), today.getMonth() - months, 1);
    var lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    target.setDate(Math.min(today.getDate(), lastDay));
    return target;
  }

  // ---------- 데이터 가공 ----------
  // 최신순 정렬 후, 현재 잔액에서 거꾸로 되돌리며 거래 후 잔액을 붙인다.
  function withBalanceAfter(account) {
    var txs = account.transactions.map(function (tx) {
      return {
        date: toDate(tx),
        description: tx.description,
        type: tx.type,
        amount: tx.amount
      };
    });
    txs.sort(function (a, b) { return b.date - a.date; });

    var balance = account.balance;
    txs.forEach(function (tx) {
      tx.balanceAfter = balance;
      balance += tx.type === 'deposit' ? -tx.amount : tx.amount;
    });
    return txs;
  }

  function filterByPeriod(txs, months) {
    var from = monthsAgo(months);
    return txs.filter(function (tx) { return tx.date >= from; });
  }

  function findAccount(id) {
    for (var i = 0; i < ACCOUNTS.length; i++) {
      if (ACCOUNTS[i].id === id) return ACCOUNTS[i];
    }
    return null;
  }

  // ---------- 렌더링 ----------
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderAccounts() {
    var list = document.getElementById('account-list');
    list.textContent = '';
    ACCOUNTS.forEach(function (acc) {
      var li = document.createElement('li');
      var btn = el('button', 'account-item');
      btn.type = 'button';
      btn.dataset.id = acc.id;
      btn.setAttribute('aria-pressed', String(acc.id === state.selectedId));
      if (acc.id === state.selectedId) btn.classList.add('selected');

      btn.appendChild(el('span', 'product-name', acc.productName));
      btn.appendChild(el('span', 'account-no', maskAccountNumber(acc.accountNumber)));
      btn.appendChild(el('span', 'balance', formatAmount(acc.balance)));

      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function renderPeriod() {
    var btns = document.querySelectorAll('.period-btn');
    Array.prototype.forEach.call(btns, function (b) {
      var active = Number(b.dataset.months) === state.months;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function renderTransactions() {
    var acc = findAccount(state.selectedId);
    var body = document.getElementById('tx-body');
    var table = document.getElementById('tx-table');
    var empty = document.getElementById('tx-empty');
    var label = document.getElementById('selected-account');

    body.textContent = '';
    if (!acc) {
      label.textContent = '';
      table.hidden = true;
      empty.hidden = false;
      return;
    }

    label.textContent = acc.productName + ' · ' + maskAccountNumber(acc.accountNumber);

    var txs = filterByPeriod(withBalanceAfter(acc), state.months);
    if (txs.length === 0) {
      table.hidden = true;
      empty.hidden = false;
      return;
    }

    table.hidden = false;
    empty.hidden = true;
    txs.forEach(function (tx) {
      var isDeposit = tx.type === 'deposit';
      var tr = document.createElement('tr');
      tr.appendChild(el('td', 'date', formatDateTime(tx.date)));
      tr.appendChild(el('td', 'desc', tx.description));
      tr.appendChild(el('td', 'num deposit col-in', isDeposit ? formatAmount(tx.amount) : ''));
      tr.appendChild(el('td', 'num withdrawal col-out', isDeposit ? '' : formatAmount(tx.amount)));
      // 좁은 화면 전용: 입금/출금을 한 열로 합쳐 부호와 색으로 구분
      tr.appendChild(el('td', 'num col-amount ' + (isDeposit ? 'deposit' : 'withdrawal'),
        (isDeposit ? '+' : '-') + formatAmount(tx.amount)));
      tr.appendChild(el('td', 'num', formatAmount(tx.balanceAfter)));
      body.appendChild(tr);
    });
  }

  // ---------- 이벤트 ----------
  function init() {
    if (ACCOUNTS.length > 0) state.selectedId = ACCOUNTS[0].id;

    document.getElementById('account-list').addEventListener('click', function (e) {
      var btn = e.target.closest('.account-item');
      if (!btn) return;
      state.selectedId = btn.dataset.id;
      renderAccounts();
      renderTransactions();
    });

    document.querySelector('.period').addEventListener('click', function (e) {
      var btn = e.target.closest('.period-btn');
      if (!btn) return;
      state.months = Number(btn.dataset.months);
      renderPeriod();
      renderTransactions();
    });

    renderAccounts();
    renderPeriod();
    renderTransactions();
  }

  init();
})();
