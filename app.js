/* =========================================================
   무료 견적서·거래명세표 PDF 생성기 — app.js
   100% 브라우저 동작 (외부 전송 없음, localStorage 임시저장)
   ========================================================= */
(function () {
  "use strict";

  var STORAGE_KEY = "invoice_maker_state_v1";
  var VAT_RATE = 0.1;

  var SUP_FIELDS = { name: "supName", ceo: "supCeo", biz: "supBiz", addr: "supAddr", tel: "supTel", email: "supEmail" };
  var CLI_FIELDS = { name: "cliName", ceo: "cliCeo", biz: "cliBiz", addr: "cliAddr", tel: "cliTel", email: "cliEmail" };
  var META_FIELDS = { number: "metaNumber", date: "metaDate", validUntil: "metaValid", payment: "metaPayment", notes: "metaNotes" };

  var $ = function (id) { return document.getElementById(id); };
  function t(key, params) { return window.t ? window.t(key, params) : key; }
  function isEn() { return !!(window.RTTP_I18N && window.RTTP_I18N.isEn && window.RTTP_I18N.isEn()); }

  function uid() {
    return "it_" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function addDaysISO(iso, days) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    var d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
    d.setDate(d.getDate() + days);
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function emptyItem() {
    return { id: uid(), name: "", spec: "", qty: "", price: "", note: "" };
  }

  var DOC_TYPES = { quote: true, statement: true, po: true, invoice: true };
  var TYPE_BTN = { quote: "btnTypeQuote", statement: "btnTypeStatement", po: "btnTypePo", invoice: "btnTypeInvoice" };
  var TYPE_LABELS = {
    quote: {
      number: "견적번호", date: "작성일", valid: "견적 유효기간", payment: "결제조건", notes: "비고 / 특약사항",
      supLegend: "공급자 정보 (내 회사)", cliLegend: "공급받는자 정보 (거래처)",
      numberPh: "Q-2026-001", notesPh: "예: 운송비 포함, 상기 금액은 부가세 별도입니다.", exampleBtn: "예시 채우기"
    },
    statement: {
      number: "거래번호", date: "작성일", valid: "납품일 / 거래일", payment: "결제조건", notes: "비고 / 특약사항",
      supLegend: "공급자 정보 (내 회사)", cliLegend: "공급받는자 정보 (거래처)",
      numberPh: "2026-001", notesPh: "예: 운송비 포함, 상기 금액은 부가세 별도입니다.", exampleBtn: "예시 채우기"
    },
    po: {
      number: "발주번호", date: "발주일", valid: "납기요청일", payment: "결제조건", notes: "비고 / 납품장소·특약사항",
      supLegend: "발주자 정보 (내 회사·당사)", cliLegend: "공급자 정보 (거래처·수신처)",
      numberPh: "PO-2026-001", notesPh: "예: 납품장소: 서울특별시 ... / 운송비 포함, 상기 금액은 부가세 별도입니다.", exampleBtn: "예시 채우기"
    },
    invoice: {
      number: "Invoice No.", date: "Issue Date", valid: "Due Date", payment: "Payment Terms", notes: "Notes",
      supLegend: "From (내 회사 · 공급자)", cliLegend: "Bill To (거래처 · 고객)",
      numberPh: "INV-2026-001", notesPh: "e.g. FOB Busan. Payment by bank transfer within 30 days.", exampleBtn: "영문 예시 채우기"
    }
  };
  var PARTY_LABELS_KO = { name: "상호", ceo: "대표자", biz: "사업자등록번호", addr: "주소", tel: "연락처", email: "이메일" };
  var PARTY_LABELS_EN = { name: "Company", ceo: "Representative", biz: "Business No.", addr: "Address", tel: "Phone", email: "Email" };

  var TYPE_LABELS_EN = {
    quote: {
      number: "Quote No.", date: "Issue Date", valid: "Valid Until", payment: "Payment Terms", notes: "Notes / Special Terms",
      supLegend: "Supplier Information (My Company)", cliLegend: "Customer Information (Client)",
      numberPh: "Q-2026-001", notesPh: "e.g. Shipping included. Prices exclude VAT.", exampleBtn: "Fill example"
    },
    statement: {
      number: "Statement No.", date: "Issue Date", valid: "Delivery / Transaction Date", payment: "Payment Terms", notes: "Notes / Special Terms",
      supLegend: "Supplier Information (My Company)", cliLegend: "Customer Information (Client)",
      numberPh: "2026-001", notesPh: "e.g. Shipping included. Prices exclude VAT.", exampleBtn: "Fill example"
    },
    po: {
      number: "PO No.", date: "Order Date", valid: "Requested Delivery Date", payment: "Payment Terms", notes: "Notes / Delivery Location & Terms",
      supLegend: "Buyer Information (My Company)", cliLegend: "Supplier Information (Vendor)",
      numberPh: "PO-2026-001", notesPh: "e.g. Delivery to: Seoul ... / Shipping included. Prices exclude VAT.", exampleBtn: "Fill example"
    },
    invoice: {
      number: "Invoice No.", date: "Issue Date", valid: "Due Date", payment: "Payment Terms", notes: "Notes",
      supLegend: "From (My Company · Supplier)", cliLegend: "Bill To (Client · Customer)",
      numberPh: "INV-2026-001", notesPh: "e.g. FOB Busan. Payment by bank transfer within 30 days.", exampleBtn: "Fill English example"
    }
  };

  var PAPER_LABELS_KO = {
    quote: { title: "견 적 서", supHead: "공 급 자", cliHead: "공급받는자", notesTitle: "비고 / 특약사항", closing: "상기와 같이 견적합니다.", stampLabel: "공급자", stampCaption: "공급자 서명·날인", stampAlt: "공급자 도장" },
    statement: { title: "거 래 명 세 표", supHead: "공 급 자", cliHead: "공급받는자", notesTitle: "비고 / 특약사항", closing: "위와 같이 거래명세표를 발행합니다.", stampLabel: "공급자", stampCaption: "공급자 서명·날인", stampAlt: "공급자 도장" },
    po: { title: "발 주 서", supHead: "발주자 (당사)", cliHead: "공급자 (수신처)", notesTitle: "비고 / 납품장소·특약사항", closing: "위와 같이 발주합니다.", stampLabel: "발주자", stampCaption: "발주자 서명·날인", stampAlt: "발주자 도장" },
    invoice: { title: "INVOICE", supHead: "From", cliHead: "Bill To", notesTitle: "Notes", closing: "Thank you for your business.", stampLabel: "SIGN", stampCaption: "Authorized Signature", stampAlt: "Authorized signature stamp" }
  };
  var PAPER_LABELS_EN = {
    quote: { title: "QUOTATION", supHead: "SUPPLIER", cliHead: "CUSTOMER", notesTitle: "Notes / Special Terms", closing: "We hereby quote as above.", stampLabel: "SUPPLIER", stampCaption: "Supplier Signature / Seal", stampAlt: "Supplier stamp" },
    statement: { title: "STATEMENT", supHead: "SUPPLIER", cliHead: "CUSTOMER", notesTitle: "Notes / Special Terms", closing: "We hereby issue this statement as above.", stampLabel: "SUPPLIER", stampCaption: "Supplier Signature / Seal", stampAlt: "Supplier stamp" },
    po: { title: "PURCHASE ORDER", supHead: "BUYER (MY COMPANY)", cliHead: "SUPPLIER (RECIPIENT)", notesTitle: "Notes / Delivery Location & Terms", closing: "We hereby place the order as above.", stampLabel: "BUYER", stampCaption: "Buyer Signature / Seal", stampAlt: "Buyer stamp" },
    invoice: { title: "INVOICE", supHead: "From", cliHead: "Bill To", notesTitle: "Notes", closing: "Thank you for your business.", stampLabel: "SIGN", stampCaption: "Authorized Signature", stampAlt: "Authorized signature stamp" }
  };

  function defaultState() {
    return {
      docType: "quote",
      currency: "KRW",
      supplier: { name: "", ceo: "", biz: "", addr: "", tel: "", email: "" },
      client: { name: "", ceo: "", biz: "", addr: "", tel: "", email: "" },
      meta: { number: "", date: todayISO(), validUntil: "", payment: "", notes: "" },
      vatIncluded: false,
      items: [emptyItem()],
      stamp: { data: "", text: "" }
    };
  }

  function str(v) { return typeof v === "string" ? v : (v == null ? "" : String(v)); }

  function normalizeState(raw) {
    var base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    base.docType = DOC_TYPES[raw.docType] ? raw.docType : "quote";
    base.currency = raw.currency === "USD" ? "USD" : "KRW";
    ["supplier", "client"].forEach(function (group) {
      var src = (raw[group] && typeof raw[group] === "object") ? raw[group] : {};
      Object.keys(base[group]).forEach(function (k) { base[group][k] = str(src[k]).slice(0, 300); });
    });
    var metaSrc = (raw.meta && typeof raw.meta === "object") ? raw.meta : {};
    Object.keys(base.meta).forEach(function (k) { base.meta[k] = str(metaSrc[k]).slice(0, 2000); });
    base.vatIncluded = !!raw.vatIncluded;
    if (Array.isArray(raw.items) && raw.items.length) {
      base.items = raw.items.slice(0, 200).map(function (it) {
        it = (it && typeof it === "object") ? it : {};
        return {
          id: str(it.id) || uid(),
          name: str(it.name).slice(0, 200),
          spec: str(it.spec).slice(0, 200),
          qty: str(it.qty).slice(0, 30),
          price: str(it.price).slice(0, 30),
          note: str(it.note).slice(0, 200)
        };
      });
    }
    var st = (raw.stamp && typeof raw.stamp === "object") ? raw.stamp : {};
    base.stamp = {
      data: (typeof st.data === "string" && st.data.indexOf("data:image/") === 0 && st.data.length < 900000) ? st.data : "",
      text: str(st.text).slice(0, 60)
    };
    return base;
  }

  var state = defaultState();
  var saveTimer = null;

  /* ---------------- 숫자/금액 포맷 ---------------- */
  function parseNum(v) {
    if (typeof v === "number") return isFinite(v) ? v : 0;
    var n = parseFloat(String(v == null ? "" : v).replace(/[^0-9.\-]/g, ""));
    return isFinite(n) && n > 0 ? n : 0;
  }

  function fmtInt(n) {
    var neg = n < 0;
    var s = Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "-" : "") + s;
  }

  function fmtQty(v) {
    var n = parseNum(v);
    if (!n) return "";
    if (Math.abs(n - Math.round(n)) < 1e-9) return fmtInt(n);
    return String(Math.round(n * 10000) / 10000).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function won(n) { return "₩ " + fmtInt(n); }

  /* USD는 센트 단위 정수로 계산·표기 (소수점 2자리) */
  function fmtDec(minor) {
    var neg = minor < 0;
    var abs = Math.round(Math.abs(minor));
    var whole = Math.floor(abs / 100);
    var cents = abs % 100;
    return (neg ? "-" : "") + fmtInt(whole) + "." + pad2(cents);
  }

  function fmtAmount(minor, currency) {
    return currency === "USD" ? fmtDec(minor) : fmtInt(minor);
  }

  function money(minor, currency) {
    return currency === "USD" ? "$ " + fmtDec(minor) : "₩ " + fmtInt(minor);
  }

  function numberToEnglish(num) {
    num = Math.floor(Math.abs(num));
    if (!isFinite(num) || num <= 0) return "zero";
    var ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
      "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
    var tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
    var scales = ["", "thousand", "million", "billion", "trillion"];
    function underThousand(x) {
      var out = [];
      var h = Math.floor(x / 100);
      var r = x % 100;
      if (h) out.push(ones[h] + " hundred");
      if (r) {
        if (r < 20) out.push(ones[r]);
        else out.push(tens[Math.floor(r / 10)] + (r % 10 ? "-" + ones[r % 10] : ""));
      }
      return out.join(" ");
    }
    var groups = [];
    while (num > 0) { groups.push(num % 1000); num = Math.floor(num / 1000); }
    var parts = [];
    for (var i = groups.length - 1; i >= 0; i--) {
      if (!groups[i]) continue;
      parts.push(underThousand(groups[i]) + (scales[i] ? " " + scales[i] : ""));
    }
    return parts.join(" ");
  }
  function numberToKorean(num) {
    num = Math.round(num);
    if (!isFinite(num) || num <= 0) return "영";
    if (num >= 1e16) return fmtInt(num);
    var digits = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
    var smallUnits = ["", "십", "백", "천"];
    var bigUnits = ["", "만", "억", "조"];
    var out = "";
    var groupIdx = 0;
    while (num > 0) {
      var group = num % 10000;
      num = Math.floor(num / 10000);
      if (group > 0) {
        var part = "";
        var g = group;
        var pos = 0;
        while (g > 0) {
          var d = g % 10;
          if (d > 0) part = digits[d] + smallUnits[pos] + part;
          g = Math.floor(g / 10);
          pos++;
        }
        out = part + bigUnits[groupIdx] + " " + out;
      }
      groupIdx++;
    }
    return out.replace(/\s+/g, " ").trim();
  }

  /* ---------------- 계산 ---------------- */
  function effectiveCurrency() {
    return state.docType === "invoice" && state.currency === "USD" ? "USD" : "KRW";
  }

  function calcLine(item, vatIncluded, currency) {
    var scale = currency === "USD" ? 100 : 1;
    var qty = parseNum(item.qty);
    var price = parseNum(item.price);
    var raw = Math.round(qty * price * scale);
    if (!vatIncluded) {
      var tax = Math.round(raw * VAT_RATE);
      return { supply: raw, tax: tax, total: raw + tax };
    }
    var supply = Math.round(raw / (1 + VAT_RATE));
    var incTax = raw - supply;
    return { supply: supply, tax: incTax, total: raw };
  }

  function calcAll(currency) {
    var supply = 0, tax = 0, total = 0;
    state.items.forEach(function (it) {
      var c = calcLine(it, state.vatIncluded, currency);
      supply += c.supply;
      tax += c.tax;
      total += c.total;
    });
    return { supply: supply, tax: tax, total: total };
  }

  /* ---------------- 에디터 ↔ 상태 ---------------- */
  function readEditorToState() {
    ["supplier", "client"].forEach(function (group) {
      var map = group === "supplier" ? SUP_FIELDS : CLI_FIELDS;
      Object.keys(map).forEach(function (k) {
        var el = $(map[k]);
        if (el) state[group][k] = el.value;
      });
    });
    Object.keys(META_FIELDS).forEach(function (k) {
      var el = $(META_FIELDS[k]);
      if (el) state.meta[k] = el.value;
    });
    var vatEl = $("vatIncluded");
    if (vatEl) state.vatIncluded = !!vatEl.checked;
    var curEl = $("metaCurrency");
    if (curEl) state.currency = curEl.value === "USD" ? "USD" : "KRW";
  }

  function readItemsFromEditor() {
    var rows = document.querySelectorAll("#itemsEditor tr[data-id]");
    var list = [];
    rows.forEach(function (tr) {
      var item = {
        id: tr.getAttribute("data-id") || uid(),
        name: (tr.querySelector(".it-name") || {}).value || "",
        spec: (tr.querySelector(".it-spec") || {}).value || "",
        qty: (tr.querySelector(".it-qty") || {}).value || "",
        price: (tr.querySelector(".it-price") || {}).value || "",
        note: (tr.querySelector(".it-note") || {}).value || ""
      };
      list.push(item);
    });
    if (list.length) state.items = list;
  }

  function syncEditorFromState() {
    ["supplier", "client"].forEach(function (group) {
      var map = group === "supplier" ? SUP_FIELDS : CLI_FIELDS;
      Object.keys(map).forEach(function (k) {
        var el = $(map[k]);
        if (el) el.value = state[group][k] || "";
      });
    });
    Object.keys(META_FIELDS).forEach(function (k) {
      var el = $(META_FIELDS[k]);
      if (el) el.value = state.meta[k] || "";
    });
    $("vatIncluded").checked = !!state.vatIncluded;
    if ($("metaCurrency")) $("metaCurrency").value = state.currency === "USD" ? "USD" : "KRW";
    $("stampText").value = state.stamp.text || "";
    renderItemsEditor();
    renderStampPreview();
  }

  function renderItemsEditor() {
    var tbody = $("itemsEditor");
    tbody.innerHTML = "";
    if (!state.items.length) state.items.push(emptyItem());
    state.items.forEach(function (it) {
      var tr = document.createElement("tr");
      tr.setAttribute("data-id", it.id);
      tr.innerHTML =
        '<td><input type="text" class="it-name" placeholder="' + t('품명') + '" aria-label="' + t('품명') + '"></td>' +
        '<td><input type="text" class="it-spec" placeholder="' + t('규격') + '" aria-label="' + t('규격') + '"></td>' +
        '<td class="num"><input type="number" class="it-qty" min="0" step="any" inputmode="decimal" placeholder="0" aria-label="' + t('수량') + '"></td>' +
        '<td class="num"><input type="number" class="it-price" min="0" step="1" inputmode="numeric" placeholder="0" aria-label="' + t('단가') + '"></td>' +
        '<td class="calc js-supply">0</td>' +
        '<td class="calc js-tax">0</td>' +
        '<td><input type="text" class="it-note" placeholder="' + t('비고') + '" aria-label="' + t('비고') + '"></td>' +
        '<td><button type="button" class="row-del" title="' + t('행 삭제') + '" aria-label="' + t('행 삭제') + '">×</button></td>';
      tr.querySelector(".it-name").value = it.name || "";
      tr.querySelector(".it-spec").value = it.spec || "";
      tr.querySelector(".it-qty").value = it.qty || "";
      tr.querySelector(".it-price").value = it.price || "";
      tr.querySelector(".it-note").value = it.note || "";
      tbody.appendChild(tr);
    });
    updateRowCalcs();
  }

  function updateRowCalcs() {
    var vatIncluded = state.vatIncluded;
    var cur = effectiveCurrency();
    document.querySelectorAll("#itemsEditor tr[data-id]").forEach(function (tr, idx) {
      var it = state.items[idx] || { qty: "", price: "" };
      var c = calcLine(it, vatIncluded, cur);
      var s = tr.querySelector(".js-supply");
      var t = tr.querySelector(".js-tax");
      if (s) s.textContent = fmtAmount(c.supply, cur);
      if (t) t.textContent = fmtAmount(c.tax, cur);
    });
  }

  /* ---------------- A4 미리보기 렌더 ---------------- */
  function setText(id, value, placeholder) {
    var el = $(id);
    if (!el) return;
    var v = (value == null ? "" : String(value)).trim();
    if (v) {
      el.textContent = v;
      el.classList.remove("empty-cell");
    } else {
      el.textContent = placeholder || "-";
      el.classList.add("empty-cell");
    }
  }

  function renderPaper() {
    var docType = state.docType;
    var isInvoice = docType === "invoice";
    var en = isEn();
    var paperEn = en || isInvoice;
    var cur = effectiveCurrency();
    var scale = cur === "USD" ? 100 : 1;

    var paper = $("paper");
    if (paper) paper.classList.toggle("lang-en", paperEn);

    var TL = (en ? TYPE_LABELS_EN : TYPE_LABELS)[docType] || (en ? TYPE_LABELS_EN.quote : TYPE_LABELS.quote);
    var PL = (paperEn ? PAPER_LABELS_EN : PAPER_LABELS_KO)[docType] || (paperEn ? PAPER_LABELS_EN.quote : PAPER_LABELS_KO.quote);
    if (isInvoice) PL = PAPER_LABELS_EN.invoice;

    $("pDocTitle").textContent = PL.title;
    $("pNumberLabel").textContent = TL.number;
    $("pNumber").textContent = state.meta.number || "-";
    $("pDateLabel").textContent = TL.date;
    $("pValidLabel").textContent = TL.valid;
    $("pPaymentLabel").textContent = TL.payment;
    $("pDate").textContent = state.meta.date || "-";
    $("pValid").textContent = state.meta.validUntil || "-";
    $("pPayment").textContent = state.meta.payment || "-";

    $("pSupHead").textContent = PL.supHead;
    $("pCliHead").textContent = PL.cliHead;
    var partyLabels = paperEn ? PARTY_LABELS_EN : PARTY_LABELS_KO;
    document.querySelectorAll(".party-table th[data-role]").forEach(function (th) {
      var role = th.getAttribute("data-role");
      if (partyLabels[role]) th.textContent = partyLabels[role];
    });

    setText("pSupName", state.supplier.name);
    setText("pSupCeo", state.supplier.ceo);
    setText("pSupBiz", state.supplier.biz);
    setText("pSupAddr", state.supplier.addr);
    setText("pSupTel", state.supplier.tel);
    setText("pSupEmail", state.supplier.email);

    setText("pCliName", state.client.name);
    setText("pCliCeo", state.client.ceo);
    setText("pCliBiz", state.client.biz);
    setText("pCliAddr", state.client.addr);
    setText("pCliTel", state.client.tel);
    setText("pCliEmail", state.client.email);

    $("pThName").textContent = paperEn ? "Description" : "품명";
    $("pThSpec").textContent = paperEn ? "Spec" : "규격";
    $("pThQty").textContent = paperEn ? "Qty" : "수량";
    $("pThPrice").textContent = paperEn ? "Unit Price" : "단가";
    $("pThSupply").textContent = paperEn ? "Amount" : "공급가액";
    $("pThTax").textContent = paperEn ? "Tax" : "세액";
    $("pThNote").textContent = paperEn ? "Note" : "비고";

    var tbody = $("pItems");
    tbody.innerHTML = "";
    var shown = 0;
    state.items.forEach(function (it) {
      var hasAny = [it.name, it.spec, it.qty, it.price, it.note].some(function (v) { return String(v || "").trim() !== ""; });
      if (!hasAny) return;
      shown++;
      var c = calcLine(it, state.vatIncluded, cur);
      var tr = document.createElement("tr");
      var tdNo = document.createElement("td"); tdNo.className = "c"; tdNo.textContent = String(shown);
      var tdName = document.createElement("td"); tdName.className = "item-name"; tdName.textContent = it.name || "";
      var tdSpec = document.createElement("td"); tdSpec.textContent = it.spec || "";
      var tdQty = document.createElement("td"); tdQty.className = "c"; tdQty.textContent = fmtQty(it.qty);
      var tdPrice = document.createElement("td"); tdPrice.className = "r"; tdPrice.textContent = fmtAmount(Math.round(parseNum(it.price) * scale), cur);
      var tdSupply = document.createElement("td"); tdSupply.className = "r"; tdSupply.textContent = fmtAmount(c.supply, cur);
      var tdTax = document.createElement("td"); tdTax.className = "r"; tdTax.textContent = fmtAmount(c.tax, cur);
      var tdNote = document.createElement("td"); tdNote.textContent = it.note || "";
      [tdNo, tdName, tdSpec, tdQty, tdPrice, tdSupply, tdTax, tdNote].forEach(function (td) { tr.appendChild(td); });
      tbody.appendChild(tr);
    });
    if (!shown) {
      var trEmpty = document.createElement("tr");
      trEmpty.className = "empty-row";
      trEmpty.innerHTML = '<td colspan="8">' + (paperEn ? "No items yet." : "품목을 입력해 주세요.") + '</td>';
      tbody.appendChild(trEmpty);
    }

    var totals = calcAll(cur);
    $("pSumSupply").textContent = fmtAmount(totals.supply, cur);
    $("pSumTax").textContent = fmtAmount(totals.tax, cur);
    $("pVatNote").textContent = paperEn
      ? (state.vatIncluded ? "Included (10%)" : "Excluded (10%)")
      : (state.vatIncluded ? "포함 (10%)" : "별도 (10%)");
    $("pLabSupply").textContent = paperEn ? "Subtotal" : "공급가액 합계";
    $("pLabTax").textContent = paperEn ? "Tax / VAT" : "세액 합계";
    $("pLabVat").textContent = paperEn ? "VAT" : "부가세";
    $("pGrandLabel").textContent = paperEn ? "TOTAL" : "합계금액";
    $("pGrand").textContent = money(totals.total, cur);

    var wordText;
    if (paperEn) {
      if (cur === "USD") {
        if (totals.total <= 0) {
          wordText = "SAY TOTAL: USD 0.00";
        } else {
          var whole = Math.floor(totals.total / 100);
          var cents = totals.total % 100;
          wordText = "SAY TOTAL: USD " + numberToEnglish(whole).toUpperCase() + " AND " + pad2(cents) + "/100 ONLY";
        }
      } else {
        wordText = totals.total > 0 ? "SAY TOTAL: KRW " + numberToEnglish(totals.total).toUpperCase() + " ONLY" : "SAY TOTAL: KRW 0";
      }
    } else {
      wordText = "금 " + numberToKorean(totals.total) + " 원정" + (totals.total > 0 && state.vatIncluded ? " (부가세 포함)" : (totals.total > 0 ? " (부가세 별도)" : ""));
    }
    $("pGrandWord").textContent = wordText;

    $("pNotesTitle").textContent = PL.notesTitle;
    $("pNotes").textContent = state.meta.notes && state.meta.notes.trim() ? state.meta.notes : (paperEn ? "—" : "특이사항 없음");
    $("pClosing").textContent = PL.closing;

    $("pStampLabel").textContent = PL.stampLabel;
    $("pStampCaption").textContent = PL.stampCaption;

    var img = $("pStampImg");
    img.alt = PL.stampAlt;
    if (state.stamp.data) {
      img.src = state.stamp.data;
      img.hidden = false;
    } else {
      img.hidden = true;
      img.removeAttribute("src");
    }

    var supName = (state.supplier.name || "").trim();
    var supBiz = (state.supplier.biz || "").trim();
    $("pFootLeft").textContent = supName
      ? (supName + (supBiz ? (paperEn ? " · Business No. " : " · 사업자등록번호 ") + supBiz : ""))
      : (paperEn ? "Created with Free Quote Maker" : "무료 견적서·거래명세표 메이커에서 작성");
    $("pFootRight").textContent = state.meta.number
      ? TL.number + " " + state.meta.number
      : "";

    fitPreview();
  }

  function fitPreview() {
    var stage = $("previewStage");
    var sizer = $("previewSizer");
    var paper = $("paper");
    var info = $("fitInfo");
    if (!stage || !paper) return;
    var paperW = paper.offsetWidth;
    var paperH = paper.offsetHeight;
    if (!paperW || !paperH) return;
    var avail = stage.clientWidth;
    var scale = Math.min(1, avail / paperW);
    paper.style.transform = "scale(" + scale + ")";
    sizer.style.height = Math.ceil(paperH * scale) + "px";
    if (info) info.textContent = t("화면 배율 {n}%", { n: Math.round(scale * 100) });
  }

  /* ---------------- 도장/직인 ---------------- */
  function renderStampPreview() {
    var box = $("stampPreview");
    if (!box) return;
    box.innerHTML = "";
    if (state.stamp.data) {
      var img = document.createElement("img");
      img.src = state.stamp.data;
      img.alt = t("도장 미리보기");
      box.appendChild(img);
    } else {
      var span = document.createElement("span");
      span.className = "empty";
      span.innerHTML = isEn() ? "No<br>stamp" : "도장<br>없음";
      box.appendChild(span);
    }
  }

  function makeTextStamp(name) {
    var clean = String(name || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    var c = document.createElement("canvas");
    c.width = 360; c.height = 360;
    var x = c.getContext("2d");
    var red = "#c62828";
    x.clearRect(0, 0, 360, 360);
    x.strokeStyle = red;
    x.lineWidth = 16;
    x.beginPath(); x.arc(180, 180, 158, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 5;
    x.beginPath(); x.arc(180, 180, 136, 0, Math.PI * 2); x.stroke();

    x.fillStyle = red;
    x.textAlign = "center";
    x.textBaseline = "middle";
    var chars = Array.from(clean.replace(/ /g, ""));
    var lines;
    if (chars.length <= 5) {
      lines = [clean];
    } else if (chars.length <= 10) {
      var mid = Math.ceil(chars.length / 2);
      lines = [chars.slice(0, mid).join(""), chars.slice(mid).join("")];
    } else {
      lines = [chars.slice(0, 5).join(""), chars.slice(5, 10).join(""), chars.slice(10, 15).join("")];
    }
    var fontStack = '"Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
    var fontSize = lines.length === 1 ? (lines[0].length <= 3 ? 84 : 68) : (lines.length === 2 ? 58 : 46);
    x.font = "800 " + fontSize + "px " + fontStack;
    var lineGap = fontSize * 1.12;
    var startY = 180 - ((lines.length - 1) * lineGap) / 2;
    lines.forEach(function (line, i) {
      x.fillText(line, 180, startY + i * lineGap, 228);
    });
    return c.toDataURL("image/png");
  }

  function loadStampImage(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { showToast(t("이미지 파일(PNG/JPG)만 업로드할 수 있습니다.")); return; }
    if (file.size > 6 * 1024 * 1024) { showToast(t("이미지는 6MB 이하만 업로드할 수 있습니다.")); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 360;
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        var ratio = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w * ratio));
        c.height = Math.max(1, Math.round(h * ratio));
        var x = c.getContext("2d");
        x.drawImage(img, 0, 0, c.width, c.height);
        var url;
        try { url = c.toDataURL("image/png"); } catch (e) { url = reader.result; }
        state.stamp.data = url;
        renderStampPreview();
        renderPaper();
        scheduleSave();
        showToast(t("도장 이미지를 적용했습니다."));
      };
      img.onerror = function () { showToast(t("이미지를 읽지 못했습니다. 다른 파일을 시도해 주세요.")); };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------------- 저장/불러오기 ---------------- */
  function showToast(msg) {
    var t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  var saveState = { kind: "auto", time: "" };

  function renderSaveStatus() {
    var el = $("saveStatus");
    if (!el) return;
    var text, ok = false;
    if (saveState.kind === "saved") { text = t("저장됨 {time}", { time: saveState.time }); ok = true; }
    else if (saveState.kind === "fail") { text = t("저장 실패 (저장 공간 부족)"); }
    else if (saveState.kind === "reset") { text = t("초기화됨"); }
    else { text = t("자동 임시저장 켜짐"); }
    el.textContent = text;
    el.classList.toggle("on", ok);
  }

  function setSaveStatus(kind, time) {
    saveState.kind = kind;
    saveState.time = time || "";
    renderSaveStatus();
  }

  function nowTime() {
    var d = new Date();
    return pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds());
  }

  function saveNow(silent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSaveStatus("saved", nowTime());
      if (!silent) showToast(t("현재 내용을 임시저장했습니다."));
    } catch (e) {
      setSaveStatus("fail");
      if (!silent) showToast(t("브라우저 저장 공간이 부족해 저장하지 못했습니다."));
    }
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { saveNow(true); }, 450);
  }

  function loadFromStorage(showMsg) {
    var raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { raw = null; }
    if (!raw) {
      if (showMsg) showToast(t("저장된 임시저장 내용이 없습니다."));
      return false;
    }
    try {
      state = normalizeState(JSON.parse(raw));
    } catch (e) {
      if (showMsg) showToast(t("저장된 데이터를 읽지 못했습니다."));
      return false;
    }
    syncEditorFromState();
    applyDocTypeUI();
    renderPaper();
    if (showMsg) showToast(t("임시저장 내용을 불러왔습니다."));
    return true;
  }

  function exportJSON() {
    readEditorToState();
    readItemsFromEditor();
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var d = new Date();
    var namePrefix = isEn()
      ? ({ quote: "quote", statement: "statement", po: "purchase-order", invoice: "invoice" }[state.docType] || "quote")
      : ({ quote: "견적서", statement: "거래명세표", po: "발주서", invoice: "영문인보이스" }[state.docType] || "견적서");
    var datePart = d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate());
    var name = isEn()
      ? t("{p}_임시저장_{date}.json", { p: namePrefix, date: datePart })
      : namePrefix + "_임시저장_" + datePart + ".json";
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    showToast(t("JSON 파일로 내보냈습니다: {name}", { name: name }));
  }

  function importJSON(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || ""));
        state = normalizeState(parsed);
        syncEditorFromState();
        applyDocTypeUI();
        renderPaper();
        saveNow(true);
        showToast(t("JSON 파일을 불러왔습니다."));
      } catch (e) {
        showToast(t("JSON 파일을 읽지 못했습니다. 이 도구에서 내보낸 파일인지 확인하세요."));
      }
    };
    reader.readAsText(file);
  }

  /* ---------------- 문서 종류 UI ---------------- */
  function applyDocTypeUI() {
    var docType = state.docType;
    Object.keys(TYPE_BTN).forEach(function (k) {
      var b = $(TYPE_BTN[k]);
      if (!b) return;
      var on = k === docType;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var L = (isEn() ? TYPE_LABELS_EN : TYPE_LABELS)[docType] || (isEn() ? TYPE_LABELS_EN.quote : TYPE_LABELS.quote);
    var setLabel = function (id, text) { var el = $(id); if (el) el.textContent = text; };
    setLabel("metaNumberLabel", L.number);
    setLabel("metaDateLabel", L.date);
    setLabel("metaValidLabel", L.valid);
    setLabel("metaPaymentLabel", L.payment);
    setLabel("metaNotesLabel", L.notes);
    setLabel("supLegend", L.supLegend);
    setLabel("cliLegend", L.cliLegend);
    var mn = $("metaNumber"); if (mn) mn.placeholder = L.numberPh;
    var notesEl = $("metaNotes"); if (notesEl) notesEl.placeholder = L.notesPh;
    var exBtn = $("btnExample"); if (exBtn) exBtn.textContent = L.exampleBtn;

    var isInvoice = docType === "invoice";
    var curField = $("fieldCurrency");
    if (curField) curField.hidden = !isInvoice;
    var cur = effectiveCurrency();
    var thPrice = $("thItemPrice");
    if (thPrice) thPrice.textContent = isEn()
      ? (cur === "USD" ? "Unit price ($)" : "Unit price (₩)")
      : (isInvoice ? (cur === "USD" ? "단가($)" : "단가(₩)") : "단가(원)");
    document.querySelectorAll("#itemsEditor .it-price").forEach(function (el) {
      el.setAttribute("step", cur === "USD" ? "any" : "1");
    });
    var paper = $("paper");
    if (paper) paper.classList.toggle("lang-en", isEn() || isInvoice);
  }

  function setDocType(type) {
    readEditorToState();
    readItemsFromEditor();
    state.docType = DOC_TYPES[type] ? type : "quote";
    applyDocTypeUI();
    updateRowCalcs();
    renderPaper();
    scheduleSave();
  }

  /* ---------------- 예시/초기화 ---------------- */
  function fillExample() {
    var docType = state.docType;
    var en = isEn();
    var ex = defaultState();
    ex.docType = docType;
    if (docType === "invoice") {
      ex.currency = "USD";
      ex.supplier = {
        name: "Daehan Precision Co., Ltd.", ceo: "Gildong Hong", biz: "123-45-67890",
        addr: "123 Sanup-ro, Danwon-gu, Ansan-si, Gyeonggi-do, Korea", tel: "+82-31-123-4567", email: "sales@daehan.example"
      };
      ex.client = {
        name: "Happy Manufacturing Inc.", ceo: "John Kim", biz: "234-56-78901",
        addr: "45 Gasan Digital 1-ro, Geumcheon-gu, Seoul, Korea", tel: "+82-2-123-4567", email: "buyer@happy.example"
      };
      ex.meta = {
        number: "INV-2026-001",
        date: todayISO(),
        validUntil: addDaysISO(todayISO(), 14),
        payment: "Net 30 days from invoice date",
        notes: "FOB Busan. Shipping cost included.\nPlease remit payment by bank transfer within 30 days."
      };
      ex.vatIncluded = false;
      ex.items = [
        { id: uid(), name: "Aluminum Bracket", spec: "AL6061, t=5mm", qty: "20", price: "12.50", note: "Drawing No.1" },
        { id: uid(), name: "Stainless Steel Shaft", spec: "SUS304, Ø12×200", qty: "10", price: "18.00", note: "" },
        { id: uid(), name: "Hex Bolt Set", spec: "M8×30 (nut & washer incl.)", qty: "100", price: "0.35", note: "" }
      ];
      ex.stamp = { data: makeTextStamp("Daehan"), text: "Daehan" };
    } else if (en) {
      ex.currency = "KRW";
      ex.supplier = {
        name: "Daehan Precision Co., Ltd.", ceo: "Gildong Hong", biz: "123-45-67890",
        addr: "123 Sanup-ro, Danwon-gu, Ansan-si, Gyeonggi-do, Korea", tel: "+82-31-123-4567", email: "sales@daehan.example"
      };
      ex.client = {
        name: "Happy Manufacturing Inc.", ceo: "John Kim", biz: "234-56-78901",
        addr: "45 Gasan Digital 1-ro, Geumcheon-gu, Seoul, Korea", tel: "+82-2-123-4567", email: "buyer@happy.example"
      };
      ex.meta = {
        number: docType === "po" ? "PO-2026-001" : "Q-2026-001",
        date: todayISO(),
        validUntil: addDaysISO(todayISO(), 14),
        payment: "Net 30 days after delivery",
        notes: docType === "po"
          ? "Delivery to: 123 Sanup-ro, Danwon-gu, Ansan-si, Gyeonggi-do (Daehan Precision Plant 1)\nShipping included. Prices exclude VAT.\nDelivery: within 7 days of order."
          : "Shipping included. Prices exclude VAT.\nDelivery: within 7 days of order."
      };
      ex.vatIncluded = false;
      ex.items = [
        { id: uid(), name: "Aluminum Bracket", spec: "AL6061, t=5mm", qty: "20", price: "12500", note: "Drawing No.1" },
        { id: uid(), name: "Stainless Steel Shaft", spec: "SUS304, Ø12×200", qty: "10", price: "18000", note: "" },
        { id: uid(), name: "Hex Bolt Set", spec: "M8×30 (nut & washer incl.)", qty: "100", price: "350", note: "" }
      ];
      ex.stamp = { data: makeTextStamp("Daehan Precision"), text: "Daehan Precision" };
    } else {
      ex.currency = "KRW";
      ex.supplier = {
        name: "대한정밀(주)", ceo: "홍길동", biz: "123-45-67890",
        addr: "경기도 안산시 단원구 산업로 123", tel: "031-123-4567", email: "sales@daehan.example"
      };
      ex.client = {
        name: "행복제조(주)", ceo: "김거래", biz: "234-56-78901",
        addr: "서울특별시 금천구 가산디지털1로 45", tel: "02-123-4567", email: "buyer@happy.example"
      };
      ex.meta = {
        number: docType === "po" ? "PO-2026-001" : "Q-2026-001",
        date: todayISO(),
        validUntil: addDaysISO(todayISO(), 14),
        payment: "납품 후 30일 이내 현금 결제",
        notes: docType === "po"
          ? "납품장소: 경기도 안산시 단원구 산업로 123 (대한정밀 1공장)\n운송비 포함. 상기 금액은 부가세 별도 기준입니다.\n납기: 발주일로부터 7일 이내."
          : "운송비 포함. 상기 금액은 부가세 별도 기준입니다.\n납기: 발주 후 7일 이내."
      };
      ex.vatIncluded = false;
      ex.items = [
        { id: uid(), name: "알루미늄 브래킷", spec: "AL6061, t=5mm", qty: "20", price: "12500", note: "도면 1번" },
        { id: uid(), name: "스테인리스 샤프트", spec: "SUS304, Ø12×200", qty: "10", price: "18000", note: "" },
        { id: uid(), name: "육각볼트 세트", spec: "M8×30 (너트·와셔 포함)", qty: "100", price: "350", note: "" }
      ];
      ex.stamp = { data: makeTextStamp("대한정밀"), text: "대한정밀" };
    }
    state = ex;
    syncEditorFromState();
    applyDocTypeUI();
    renderPaper();
    saveNow(true);
    showToast(docType === "invoice"
      ? t("영문 인보이스 예시를 입력했습니다. 자유롭게 수정해 보세요.")
      : (docType === "po" ? t("발주서 예시를 입력했습니다. 자유롭게 수정해 보세요.") : t("예시 데이터를 입력했습니다. 자유롭게 수정해 보세요.")));
  }

  function resetAll() {
    if (!window.confirm(t("입력한 모든 내용을 지우고 처음 상태로 초기화할까요?"))) return;
    state = defaultState();
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    syncEditorFromState();
    applyDocTypeUI();
    renderPaper();
    setSaveStatus("reset");
    showToast(t("모든 내용을 초기화했습니다."));
  }

  function refreshAfterLangChange() {
    readEditorToState();
    readItemsFromEditor();
    syncEditorFromState();
    applyDocTypeUI();
    renderPaper();
    renderSaveStatus();
  }

  /* ---------------- 이벤트 연결 ---------------- */
  function bindEvents() {
    // 모든 텍스트/날짜 입력 → 상태 반영 + 미리보기 + 자동저장
    var editor = document.querySelector(".editor");
    editor.addEventListener("input", function (e) {
      var target = e.target;
      if (!target) return;
      if (target.closest("#itemsEditor")) {
        readItemsFromEditor();
        updateRowCalcs();
        renderPaper();
        scheduleSave();
        return;
      }
      if (target.id === "stampText") {
        state.stamp.text = target.value;
        scheduleSave();
        return;
      }
      if (target.id === "vatIncluded") return;
      readEditorToState();
      renderPaper();
      scheduleSave();
    });
    editor.addEventListener("change", function (e) {
      var target = e.target;
      if (!target) return;
      if (target.id === "vatIncluded") {
        readItemsFromState();
        updateRowCalcs();
        renderPaper();
        scheduleSave();
        return;
      }
      if (target.id === "metaCurrency") {
        readEditorToState();
        applyDocTypeUI();
        updateRowCalcs();
        renderPaper();
        scheduleSave();
      }
    });

    // 품목 행 추가/삭제 (이벤트 위임)
    $("itemsEditor").addEventListener("click", function (e) {
      var btn = e.target.closest(".row-del");
      if (!btn) return;
      readItemsFromEditor();
      var tr = btn.closest("tr[data-id]");
      var id = tr && tr.getAttribute("data-id");
      state.items = state.items.filter(function (it) { return it.id !== id; });
      if (!state.items.length) state.items.push(emptyItem());
      renderItemsEditor();
      renderPaper();
      scheduleSave();
    });

    $("btnAddRow").addEventListener("click", function () {
      readItemsFromEditor();
      state.items.push(emptyItem());
      renderItemsEditor();
      renderPaper();
      scheduleSave();
      var inputs = document.querySelectorAll("#itemsEditor .it-name");
      if (inputs.length) inputs[inputs.length - 1].focus();
    });

    // 문서 종류 전환
    $("btnTypeQuote").addEventListener("click", function () { setDocType("quote"); });
    $("btnTypeStatement").addEventListener("click", function () { setDocType("statement"); });
    $("btnTypePo").addEventListener("click", function () { setDocType("po"); });
    $("btnTypeInvoice").addEventListener("click", function () { setDocType("invoice"); });

    // 도구 버튼
    $("btnPrint").addEventListener("click", function () {
      readEditorToState();
      readItemsFromEditor();
      renderPaper();
      saveNow(true);
      setTimeout(function () { window.print(); }, 60);
    });
    $("btnSave").addEventListener("click", function () {
      readEditorToState();
      readItemsFromEditor();
      saveNow(false);
    });
    $("btnLoad").addEventListener("click", function () {
      if (loadFromStorage(true)) saveNow(true);
    });
    $("btnExport").addEventListener("click", exportJSON);
    $("fileImport").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      importJSON(f);
      e.target.value = "";
    });
    $("btnExample").addEventListener("click", fillExample);
    $("btnReset").addEventListener("click", resetAll);

    // 도장
    $("btnMakeStamp").addEventListener("click", function () {
      var name = $("stampText").value.trim();
      if (!name) { showToast(t("직인에 새길 이름을 먼저 입력해 주세요.")); $("stampText").focus(); return; }
      state.stamp.text = name;
      state.stamp.data = makeTextStamp(name);
      renderStampPreview();
      renderPaper();
      scheduleSave();
      showToast(t("텍스트 직인을 만들었습니다."));
    });
    $("fileStamp").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      loadStampImage(f);
      e.target.value = "";
    });
    $("btnRemoveStamp").addEventListener("click", function () {
      state.stamp.data = "";
      renderStampPreview();
      renderPaper();
      scheduleSave();
      showToast(t("도장을 제거했습니다."));
    });

    document.addEventListener("rttp:langchange", refreshAfterLangChange);

    // 창 크기 변경 시 미리보기 배율 재계산
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(fitPreview, 80);
    });
    if (window.ResizeObserver) {
      try {
        new ResizeObserver(function () { fitPreview(); }).observe($("previewStage"));
      } catch (e) {}
    }
    window.addEventListener("beforeprint", fitPreview);
  }

  /* 보조: vatIncluded 변경 시 상태 동기화 (input 대신 change에서 사용) */
  function readItemsFromState() {
    var vatEl = $("vatIncluded");
    state.vatIncluded = !!(vatEl && vatEl.checked);
  }

  function init() {
    bindEvents();
    var restored = loadFromStorage(false);
    if (!restored) {
      syncEditorFromState();
      applyDocTypeUI();
      renderPaper();
    }
    setSaveStatus("auto");
    // 폰트 로딩 후 배율 보정
    setTimeout(fitPreview, 200);
    setTimeout(fitPreview, 800);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitPreview).catch(function () {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
