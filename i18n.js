/* RTTP i18n runtime — 한국어/English 자동 전환
   우선순위: ?lang=ko|en → localStorage("rttp_lang") → navigator.language */
(function () {
  'use strict';
  var DICT = {
"무료 견적서·거래명세표·발주서·영문 인보이스 PDF 생성기 | 설치 없이 브라우저에서 바로 인쇄·저장": "Free Quote, Statement, Purchase Order & Commercial Invoice PDF Generator | Print or Save Right in Your Browser",
"견": "Q",
"무료 견적서 메이커": "Free Quote Maker",
"견적서 만들기": "Create a quote",
"작성 가이드": "How-to guide",
"자주 묻는 질문": "FAQ",
"소개": "About",
"문의": "Contact",
"100% 무료 · 서버 전송 없음 · 회원가입 불필요": "100% Free · No server transfer · No sign-up",
"무료 견적서·거래명세표·발주서·영문 인보이스 PDF 생성기": "Free Quote, Statement, Purchase Order & Commercial Invoice PDF Generator",
"품명·수량·단가만 입력하면 공급가액과 부가세가 자동 계산되고, A4 양식으로 바로 인쇄하거나 PDF로 저장할 수 있습니다. 견적서, 거래명세표, 발주서, 영문 인보이스(Invoice) 네 가지 양식은 버튼 한 번으로 전환됩니다.": "Just enter item names, quantities and unit prices and the net amount and VAT are calculated automatically — then print on A4 or save as PDF. Switch between quote, statement, purchase order and commercial invoice with one click.",
"✓ 견적서 · 거래명세표 · 발주서 · 영문 인보이스": "✓ Quote · Statement · Purchase Order · Commercial Invoice",
"✓ 영문 인보이스 KRW ₩ / USD $ 선택": "✓ KRW ₩ / USD $ currency for invoices",
"✓ 부가세 포함/별도 자동 계산": "✓ Automatic VAT included/excluded calculation",
"✓ 도장 이미지 업로드 · 텍스트 직인 생성": "✓ Upload a stamp image · generate a text seal",
"✓ 자동 임시저장 · JSON 백업": "✓ Auto-save draft · JSON backup",
"✓ A4 인쇄 최적화": "✓ Optimized for A4 printing",
"견적서": "Quote",
"거래명세표": "Statement",
"발주서": "Purchase Order",
"영문 인보이스": "Invoice",
"🖨 인쇄 / PDF 저장": "🖨 Print / Save PDF",
"자동 임시저장 켜짐": "Auto-save on",
"임시저장": "Save draft",
"불러오기": "Load",
"JSON 내보내기": "Export JSON",
"JSON 가져오기": "Import JSON",
"예시 채우기": "Fill example",
"초기화": "Reset",
"공급자 정보 (내 회사)": "Supplier information (my company)",
"상호(회사명)": "Company name",
"대표자": "Representative",
"사업자등록번호": "Business registration No.",
"전화번호": "Phone",
"주소": "Address",
"이메일": "Email",
"공급받는자 정보 (거래처)": "Customer information (client)",
"문서 정보": "Document details",
"견적번호 / 거래번호": "Quote No. / Statement No.",
"작성일": "Issue date",
"견적 유효기간": "Valid until",
"통화 단위 (영문 인보이스)": "Currency (invoice)",
"결제조건": "Payment terms",
"비고 / 특약사항": "Notes / special terms",
"품목": "Items",
"단가에 부가세 포함 (끄면: 부가세 별도)": "Unit prices include VAT (off: VAT excluded)",
"품명": "Description",
"규격": "Spec",
"수량": "Qty",
"단가(원)": "Unit price (KRW)",
"공급가액": "Amount",
"세액": "Tax",
"비고": "Note",
"+ 품목 행 추가": "+ Add item row",
"수량·단가를 입력하면 공급가액과 세액이 자동 계산됩니다.": "Enter quantity and unit price — amount and tax are calculated automatically.",
"도장 / 직인": "Stamp / Seal",
"도장": "No",
"없음": "stamp",
"텍스트 직인 만들기": "Create text seal",
"도장 이미지 업로드 (PNG/JPG)": "Upload stamp image (PNG/JPG)",
"도장 제거": "Remove stamp",
"이미지는 브라우저에서만 처리됩니다. 흰 배경 도장도 인쇄 시 배경이 지워지듯 겹쳐집니다.": "Images are processed only in your browser. Stamps with a white background print cleanly as if the background were removed.",
"A4 미리보기 (실제 인쇄 비율)": "A4 preview (actual print scale)",
"견 적 서": "QUOTATION",
"견적번호": "Quote No.",
"공 급 자": "SUPPLIER",
"상호": "Company",
"연락처": "Phone",
"공급받는자": "CUSTOMER",
"단가": "Unit Price",
"공급가액 합계": "Subtotal",
"세액 합계": "Tax",
"부가세": "VAT",
"별도 (10%)": "Excluded (10%)",
"합계금액": "TOTAL",
"금 영 원정": "SAY TOTAL: KRW 0",
"상기 금액을 견적합니다.": "We hereby quote as above.",
"공급자": "SUPPLIER",
"공급자 서명·날인": "Supplier Signature / Seal",
"무료 견적서·거래명세표 메이커에서 작성": "Created with Free Quote Maker",
"견적서·거래명세표·발주서·영문 인보이스, 이렇게 쓰세요": "How to use quotes, statements, purchase orders and invoices",
"현장과 온라인 판매, 해외 거래에서 자주 묻는 내용만 모았습니다.": "Only the questions asked most often in the field, online sales and overseas trade.",
"견적서 vs 거래명세표 차이": "Quote vs. statement: the difference",
"견적서는": "A quote is a price and terms document presented ",
"거래 전": "before ",
"제시하는 가격·조건 문서이고, 거래명세표는": "a deal, while a statement is issued ",
"공급 후": "after ",
"실제 납품 내역과 금액을 확인·정산하는 문서입니다. 같은 품목을 여러 양식으로 각각 출력할 수 있습니다.": " supply to confirm the delivered items and amounts for settlement. The same items can be printed in each format.",
"자세히 보기 →": "Learn more →",
"발주서, 이렇게 씁니다": "How to use a purchase order",
"발주서는 구매자가 공급자에게 보내는 주문 문서입니다. 발주서 모드에서는 내 회사가": "A purchase order is an order sent by the buyer to the supplier. In Purchase Order mode, my company is shown as the ",
"발주자(당사)": "buyer (my company)",
", 거래처가": ", and the client as the ",
"공급자(수신처)": "supplier (recipient)",
"로 표시되고 발주번호·납기요청일이 자동으로 맞춰집니다.": ", and the PO number and requested delivery date labels adjust automatically.",
"발주서 팁 보기 →": "Purchase order tips →",
"영문 인보이스(Invoice) 만들기": "Create a commercial invoice",
"영문 인보이스 모드에서는 모든 항목이": "In Invoice mode every label switches to English, including ",
"등 영문으로 바뀝니다. 통화는": ". Choose the currency from ",
"중에 고르고, USD는 소수점 두 자리로 계산됩니다.": "; USD is calculated to two decimal places.",
"영문 인보이스 팁 보기 →": "Invoice tips →",
"부가세 계산, 헷갈리지 않게": "VAT calculation made simple",
"부가세 별도면": "With VAT excluded, ",
"공급가액 × 10%": "amount × 10%",
"가 세액입니다. 단가에 부가세가 포함돼 있으면": " is the tax. If unit prices include VAT, ",
"금액 ÷ 1.1": "amount ÷ 1.1",
"이 공급가액이고, 차액이 세액입니다. 토글 하나로 두 방식을 바꿔 계산합니다.": " is the net amount and the difference is the tax. One toggle switches between the two methods.",
"계산 예시 보기 →": "See calculation examples →",
"PDF로 깔끔하게 저장하기": "Save cleanly as PDF",
"인쇄 버튼을 누른 뒤 대상에서": "Press the print button, then choose ",
"'PDF로 저장'": "'Save as PDF'",
"을 고르고 A4·여백 없음으로 저장하세요. 문서 외의 버튼과 안내는 인쇄에서 자동으로 빠집니다.": " as the destination and save with A4 and no margins. Buttons and notices outside the document are automatically excluded from printing.",
"인쇄 설정 보기 →": "Print settings guide →",
"자주 묻는 질문 (FAQ)": "Frequently Asked Questions (FAQ)",
"견적서와 거래명세표는 무엇이 다른가요?": "What is the difference between a quote and a statement?",
"견적서는 거래가 성사되기 전에 가격과 조건을 제시하는 문서이고, 거래명세표는 물건이나 서비스를 실제로 공급한 뒤 거래 내역과 금액을 정산·확인하기 위해 주고받는 문서입니다. 이 도구에서는 상단 버튼 한 번으로 두 양식을 서로 바꿔 인쇄할 수 있습니다.": "A quote presents prices and terms before a deal is made, while a statement is exchanged after goods or services are supplied to confirm the transaction details and settle the amount. With one click at the top you can switch between the two formats and print.",
"부가세 포함 금액과 별도 금액은 어떻게 계산되나요?": "How are VAT-included and VAT-excluded amounts calculated?",
"부가세 별도(과세) 금액은 공급가액의 10%를 세액으로 더합니다. 단가에 부가세가 포함된 경우에는 입력 금액을 1.1로 나눈 금액이 공급가액이고, 원래 금액과의 차액이 세액입니다. 이 도구는 두 방식을 토글로 전환하며 원 단위에서 반올림합니다.": "With VAT excluded, 10% of the net amount is added as tax. When unit prices include VAT, the entered amount divided by 1.1 is the net amount and the difference is the tax. The tool switches between the two methods with a toggle and rounds to the nearest won.",
"PDF로 저장하려면 어떻게 해야 하나요?": "How do I save as PDF?",
"문서 작성 후 '인쇄 / PDF 저장' 버튼을 누르면 브라우저 인쇄 창이 열립니다. 대상(프린터)에서 'PDF로 저장'을 선택하고 용지 크기 A4, 여백 '기본값 또는 없음'으로 저장하세요. 크롬·엣지·웨일 모두 같은 방식으로 저장할 수 있습니다.": "After filling in the document, press 'Print / Save PDF' to open the browser print dialog. Choose 'Save as PDF' as the destination, paper size A4 and margins 'Default or None'. Chrome, Edge and Whale all work the same way.",
"입력한 회사 정보와 거래처 정보는 안전한가요?": "Is the company and client information I enter safe?",
"모든 계산과 저장은 이용자의 브라우저 안에서만 처리되며 서버로 전송되지 않습니다. 임시저장 데이터는 지금 사용하는 브라우저의 localStorage에만 보관되므로, 다른 기기나 다른 브라우저에서는 보이지 않습니다.": "All calculation and saving happens only inside your browser and is never sent to a server. Draft data is stored only in localStorage of the browser you are using, so it isn't visible on other devices or browsers.",
"도장이나 서명 이미지는 어떻게 넣나요?": "How do I add a stamp or signature image?",
"공급자 도장 영역에서 PNG·JPG 도장 이미지를 업로드하거나, 회사명을 입력해 빨간 원형 텍스트 직인을 자동으로 만들 수 있습니다. 도장은 인쇄 문서의 공급자 서명란에만 표시됩니다.": "In the supplier stamp area, upload a PNG or JPG stamp image, or type a company name to generate a red circular text seal automatically. The stamp appears only in the supplier signature area of the printed document.",
"작성 중인 견적서를 나중에 다시 불러올 수 있나요?": "Can I load a quote I was working on later?",
"네. 입력 내용은 자동으로 브라우저에 임시저장되며, '불러오기' 버튼으로 되살릴 수 있습니다. JSON 내보내기로 파일로 백업하거나 다른 기기에서 JSON 가져오기로 불러올 수도 있습니다.": "Yes. Your input is auto-saved in the browser and can be restored with the 'Load' button. You can also back it up to a file with Export JSON, or import it on another device with Import JSON.",
"사업자등록번호나 세금계산서 발행에도 쓸 수 있나요?": "Can I use it for business registration numbers or issuing tax invoices?",
"이 도구는 견적서·거래명세표 양식을 인쇄·PDF로 만드는 보조 도구입니다. 세금계산서 발행이나 국세청 홈택스 신고는 별도의 정식 절차로 진행해야 하며, 발급된 문서의 법적 효력은 거래 당사자 간 확인과 날인이 기준입니다.": "This tool is a helper for producing quote and statement forms for print or PDF. Issuing tax invoices or filing with the National Tax Service Hometax must be done through the official procedures; the legal effect of the document depends on confirmation and signatures between the parties.",
"발주서(Purchase Order)는 어떤 경우에 쓰나요?": "When is a purchase order used?",
"발주서는 물건이나 서비스를 주문할 때 구매자(발주자)가 공급자에게 내는 문서입니다. 상단에서": "A purchase order is a document the buyer sends to the supplier when ordering goods or services. Select ",
"를 선택하면 제목이 '발 주 서', 번호 라벨이 '발주번호', 두 번째 날짜 라벨이 '납기요청일'로 바뀝니다. 내 회사가": " at the top and the title becomes 'PURCHASE ORDER', the number label 'PO No.', and the second date label 'Requested Delivery Date'. My company is shown as the ",
"로 표시되고 맺음말은 '위와 같이 발주합니다.'가 됩니다. 납품장소·검수 조건은 비고란에 적어 두세요.": ", with the closing 'We hereby place the order as above.' Put the delivery location and inspection terms in the notes.",
"영문 인보이스(Invoice)는 어떻게 만드나요?": "How do I create a commercial invoice?",
"문서 종류에서": "Select ",
"를 선택하면 제목이": " under Document type and the title becomes ",
"로 바뀌고, Invoice No. · Issue Date · Due Date · From · Bill To · Description · Spec · Qty · Unit Price · Amount · Subtotal · Tax/VAT · Total · Payment Terms · Notes 등 모든 라벨이 영문으로 표시됩니다. 통화는": ", with labels such as Invoice No. · Issue Date · Due Date · From · Bill To · Description · Spec · Qty · Unit Price · Amount · Subtotal · Tax/VAT · Total · Payment Terms · Notes all in English. Choose the currency from ",
"또는": "or",
"를 고를 수 있고, USD는 소수점 둘째 자리까지 계산되며 합계가 영문 금액(SAY TOTAL…)으로 함께 표시됩니다. 서명·직인 영역은": ". USD is calculated to two decimal places and the total is also written out in words (SAY TOTAL…). The signature area shows ",
"로 표시되고, '영문 예시 채우기' 버튼으로 영문 샘플을 바로 채워 볼 수 있습니다.": ", and the 'Fill English example' button fills in an English sample instantly.",
"브라우저에서 바로 쓰는 무료 견적서·거래명세표·발주서·영문 인보이스 작성 도구": "Free browser tool for quotes, statements, purchase orders and commercial invoices",
"개인정보처리방침": "Privacy Policy",
"본 사이트의 도구는 입력한 정보를 서버로 전송하지 않으며, 모든 계산과 저장은 이용자의 브라우저에서만 이루어집니다. 문서 양식은 일반적인 거래 관행을 참고한 예시이며, 실제 거래·세무 신고 시에는 관련 법령과 거래처 요구 양식을 확인하세요.": "This site's tools never send the information you enter to a server; all calculation and saving happens only in your browser. The document templates are examples based on common business practice — for actual transactions or tax filings, check the relevant laws and the format your counterparty requires.",
"© 2026 무료 견적서 메이커 · 본 사이트는 Google AdSense 광고를 게재할 수 있습니다.": "© 2026 Free Quote Maker · This site may display Google AdSense ads.",
"주요 메뉴": "Main menu",
"문서 도구": "Document tools",
"문서 종류": "Document type",
"문서 입력": "Document input",
"예: 대한정밀(주)": "e.g. Daehan Precision Co., Ltd.",
"예: 홍길동": "e.g. Gildong Hong",
"경기도 안산시 단원구 ...": "e.g. Danwon-gu, Ansan-si, Gyeonggi-do ...",
"예: 행복제조(주)": "e.g. Happy Manufacturing Inc.",
"예: 김거래": "e.g. John Kim",
"서울특별시 ...": "e.g. Seoul ...",
"예: 납품일로부터 30일 현금": "e.g. Cash within 30 days of delivery",
"예: 운송비 포함, 상기 금액은 부가세 별도입니다.": "e.g. Shipping included. Prices exclude VAT.",
"품목 입력": "Item input",
"직인에 새길 이름 (예: 대한정밀 주식회사)": "Name for the seal (e.g. Daehan Precision Co., Ltd.)",
"직인 문구": "Seal text",
"A4 미리보기": "A4 preview",
"문서 미리보기": "Document preview",
"공급자 도장": "Supplier stamp",
"바닥글 메뉴": "Footer menu",
"행 삭제": "Delete row",
"이미지 파일(PNG/JPG)만 업로드할 수 있습니다.": "Only image files (PNG/JPG) can be uploaded.",
"이미지는 6MB 이하만 업로드할 수 있습니다.": "Images must be 6MB or smaller.",
"도장 이미지를 적용했습니다.": "Stamp image applied.",
"이미지를 읽지 못했습니다. 다른 파일을 시도해 주세요.": "Could not read the image. Please try another file.",
"저장됨 {time}": "Saved {time}",
"현재 내용을 임시저장했습니다.": "Draft saved.",
"저장 실패 (저장 공간 부족)": "Save failed (storage full)",
"브라우저 저장 공간이 부족해 저장하지 못했습니다.": "Could not save — browser storage is full.",
"저장된 임시저장 내용이 없습니다.": "No saved draft found.",
"저장된 데이터를 읽지 못했습니다.": "Could not read the saved data.",
"임시저장 내용을 불러왔습니다.": "Draft loaded.",
"{p}_임시저장_{date}.json": "{p}_draft_{date}.json",
"JSON 파일로 내보냈습니다: {name}": "Exported as JSON file: {name}",
"JSON 파일을 불러왔습니다.": "JSON file imported.",
"JSON 파일을 읽지 못했습니다. 이 도구에서 내보낸 파일인지 확인하세요.": "Could not read the JSON file. Check that it was exported from this tool.",
"화면 배율 {n}%": "Zoom {n}%",
"도장 미리보기": "Stamp preview",
"영문 인보이스 예시를 입력했습니다. 자유롭게 수정해 보세요.": "Invoice example filled in. Feel free to edit it.",
"발주서 예시를 입력했습니다. 자유롭게 수정해 보세요.": "Purchase order example filled in. Feel free to edit it.",
"예시 데이터를 입력했습니다. 자유롭게 수정해 보세요.": "Example data filled in. Feel free to edit it.",
"입력한 모든 내용을 지우고 처음 상태로 초기화할까요?": "Clear everything you entered and reset to the initial state?",
"초기화됨": "Reset",
"모든 내용을 초기화했습니다.": "Everything has been reset.",
"직인에 새길 이름을 먼저 입력해 주세요.": "Please enter a name for the seal first.",
"텍스트 직인을 만들었습니다.": "Text seal created.",
"도장을 제거했습니다.": "Stamp removed.",
"품목을 입력해 주세요.": "Please add items.",
"특이사항 없음": "No special notes",
"(부가세 포함)": " (VAT included)",
"(부가세 별도)": " (VAT excluded)",
"포함 (10%)": "Included (10%)",
"단가($)": "Unit price ($)",
"단가(₩)": "Unit price (₩)"
};
  var META = {
  "title": "Free Quote, Statement, Purchase Order & Commercial Invoice PDF Generator | Print or Save Right in Your Browser",
  "description": "Create quotes, statements, purchase orders and commercial invoices for free in your browser, then print on A4 or save as PDF. No sign-up or install. Automatic net amount and VAT calculation, USD/KRW currency, stamp/seal creation and draft autosave. Your input is never sent to a server.",
  "og:title": "Free Quote, Statement, Purchase Order & Commercial Invoice PDF Generator",
  "og:description": "Fill in and print on A4 or save as PDF right in your browser. Quote, statement, purchase order and invoice, automatic VAT, USD/KRW, stamp upload and autosave — all free.",
  "og:site_name": "Free Quote Maker"
};
  var STORE_KEY = 'rttp_lang';
  var TEXT_ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1 };
  var origTitle = document.title;
  var origMeta = {};
  var origText = new WeakMap();
  var appliedText = new WeakMap();
  var origAttr = new WeakMap();
  var appliedAttr = new WeakMap();
  var current = 'ko';

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function has(obj, k) { return Object.prototype.hasOwnProperty.call(obj, k); }

  function queryLang() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'ko') return q;
    } catch (e) {}
    var m = /[?&]lang=(en|ko)(?:[&#]|$)/.exec(window.location.search + window.location.hash);
    return m ? m[1] : null;
  }
  function storedLang() {
    try {
      var s = window.localStorage.getItem(STORE_KEY);
      if (s === 'en' || s === 'ko') return s;
    } catch (e) {}
    return null;
  }
  function browserLang() {
    var n = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    return n.indexOf('ko') === 0 ? 'ko' : 'en';
  }
  function resolveLang() { return queryLang() || storedLang() || browserLang(); }

  var META_SELECTORS = {
    'description': 'meta[name="description"]',
    'og:title': 'meta[property="og:title"]',
    'og:description': 'meta[property="og:description"]',
    'og:site_name': 'meta[property="og:site_name"]',
    'og:locale': 'meta[property="og:locale"]'
  };
  function metaEl(sel) { try { return document.querySelector(sel); } catch (e) { return null; } }
  Object.keys(META_SELECTORS).forEach(function (k) {
    var el = metaEl(META_SELECTORS[k]);
    if (el) origMeta[k] = el.getAttribute('content');
  });

  function applyMeta(lang) {
    var en = lang === 'en';
    document.title = en && META.title ? META.title : origTitle;
    Object.keys(META_SELECTORS).forEach(function (k) {
      var el = metaEl(META_SELECTORS[k]);
      if (!el) return;
      if (en && has(META, k)) {
        el.setAttribute('content', META[k]);
      } else if (k === 'og:locale') {
        el.setAttribute('content', en ? 'en_US' : (origMeta[k] || 'ko_KR'));
      } else if (origMeta[k] != null) {
        el.setAttribute('content', origMeta[k]);
      }
    });
  }

  function insideSwitch(el) {
    return !!(el && el.closest && (el.closest('[data-i18n-skip]') || el.closest('.lang-switch')));
  }

  function applyText(lang) {
    var en = lang === 'en';
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var parent = node.parentNode;
      if (!parent || SKIP_TAGS[parent.nodeName] || insideSwitch(parent)) continue;
      var val = node.nodeValue;
      if (en) {
        var key = norm(val);
        if (!key || !has(DICT, key)) continue;
        if (!origText.has(node)) origText.set(node, val);
        var trimmed = val.trim();
        var start = val.indexOf(trimmed);
        var next = val.slice(0, start) + DICT[key] + val.slice(start + trimmed.length);
        if (next === val) continue;
        node.nodeValue = next;
        appliedText.set(node, next);
      } else {
        if (appliedText.has(node) && node.nodeValue === appliedText.get(node) && origText.has(node)) {
          node.nodeValue = origText.get(node);
        }
        appliedText.delete(node);
      }
    }
  }

  function applyAttrs(lang) {
    var en = lang === 'en';
    if (!document.body) return;
    var els = document.body.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (SKIP_TAGS[el.nodeName] || insideSwitch(el)) continue;
      var map = origAttr.get(el);
      var app = appliedAttr.get(el);
      for (var j = 0; j < TEXT_ATTRS.length; j++) {
        var a = TEXT_ATTRS[j];
        if (!el.hasAttribute(a)) continue;
        var val = el.getAttribute(a);
        if (en) {
          var key = norm(val);
          if (!key || !has(DICT, key)) continue;
          if (!map) { map = {}; origAttr.set(el, map); }
          if (!app) { app = {}; appliedAttr.set(el, app); }
          if (!has(map, a)) map[a] = val;
          el.setAttribute(a, DICT[key]);
          app[a] = DICT[key];
        } else if (app && has(app, a) && val === app[a] && map && has(map, a)) {
          el.setAttribute(a, map[a]);
          delete app[a];
        }
      }
    }
  }

  function applyControls() {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-lang') === current;
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) btns[i].classList.add('active');
      else btns[i].classList.remove('active');
    }
  }

  function apply() {
    document.documentElement.setAttribute('lang', current === 'en' ? 'en' : 'ko');
    applyMeta(current);
    applyText(current);
    applyAttrs(current);
    applyControls();
  }

  function removeQueryLang() {
    try {
      var u = new URL(window.location.href);
      if (u.searchParams.has('lang')) {
        u.searchParams.delete('lang');
        window.history.replaceState(null, '', u.pathname + (u.search ? u.search : '') + u.hash);
      }
    } catch (e) {}
  }

  function setLang(lang, opts) {
    if (lang !== 'en' && lang !== 'ko') return;
    if (!opts || opts.persist !== false) {
      try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) {}
      removeQueryLang();
    }
    current = lang;
    apply();
    try {
      document.dispatchEvent(new CustomEvent('rttp:langchange', { detail: { lang: current } }));
    } catch (e) {}
  }

  window.t = function (key, params) {
    var s = key;
    if (current === 'en' && has(DICT, key)) s = DICT[key];
    if (params) {
      s = String(s).replace(/\{(\w+):([^{}|]*)\|([^{}|]*)\}/g, function (m, k, one, many) {
        var v = params[k];
        return v != null ? (v + ' ' + (Number(v) === 1 ? one : many)) : m;
      });
      s = String(s).replace(/\{(\w+)\}/g, function (m, k) {
        return params[k] != null ? params[k] : m;
      });
    }
    return s;
  };

  window.RTTP_I18N = {
    get lang() { return current; },
    isEn: function () { return current === 'en'; },
    t: window.t,
    setLang: setLang,
    apply: apply
  };

  function init() {
    current = resolveLang();
    apply();
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-lang'));
      });
    }
  }

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
