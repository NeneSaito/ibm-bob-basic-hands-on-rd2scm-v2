(function () {
  'use strict';

  // 回答の記法: 文字列 = 段落、配列 = 箇条書き。
  // 文字列内の **太字** と `コード` はDOM APIで描画する(innerHTMLは使用しない)。
  var CATEGORIES = ['一般', '使い方', '高度な機能', 'トラブルシューティング'];

  var FAQ = [
    // 一般
    {
      category: '一般',
      question: 'Bobとは何ですか?',
      answer: [
        'Bobは、コードの作成、既存コードのリファクタリング、さまざまなタスクの実行を支援するAI搭載のコーディングパートナーです。カスタムモードやカスタム指示によって、Bobの機能を拡張できます。'
      ]
    },
    {
      category: '一般',
      question: 'Bobはどのように動作しますか?',
      answer: [
        'Bobは大規模言語モデル(LLM)を使ってユーザーの依頼を理解し、それを具体的なアクションに変換します。Bobは次のことができます。',
        [
          'プロジェクト内のファイルの読み取りと書き込み',
          'ターミナルでのコマンド実行',
          'インターネットの閲覧(有効な場合)',
          'Model Context Protocol(MCP)を通じた外部ツールの利用'
        ],
        'ユーザーはチャット画面から指示を出し、Bobが提案するアクションを確認して承認します。'
      ]
    },
    {
      category: '一般',
      question: 'Bobは何ができますか?',
      answer: [
        'Bobは、次のようなさまざまなコーディング作業を支援できます。',
        [
          '自然言語の説明からのコード生成',
          '既存コードのリファクタリング',
          'バグの修正',
          'ドキュメントの作成',
          'コードの解説',
          'コードベースに関する質問への回答',
          '繰り返し作業の自動化',
          '新しいファイルやプロジェクトの作成'
        ]
      ]
    },
    {
      category: '一般',
      question: 'Bobで処理してはいけないデータの種類はありますか?',
      answer: [
        '次の種類のデータはBobで処理しないでください。',
        [
          'SPI',
          '個人健康情報(PHI)',
          '輸出規制対象データ(ITAR、APP など)',
          '規制対象の金融データ(銀行口座番号、PAN、非公開の財務データ)'
        ]
      ]
    },
    {
      category: '一般',
      question: 'Bobを使うリスクはありますか?',
      answer: [
        'Bobは強力なツールであるため、責任を持って使うことが重要です。次の点に注意してください。',
        [
          '**Bobは間違えることがあります。** 承認する前に、Bobが提案した変更を必ず確認してください。',
          '**Bobはコマンドを実行できます。** 特に自動承認を使っている場合は、コマンドの実行を依頼する際に注意してください。'
        ]
      ]
    },

    // 使い方
    {
      category: '使い方',
      question: '新しいタスクはどう始めますか?',
      answer: [
        'Bobのパネルを開き、チャットボックスにタスクを入力します。Bobにしてほしいことを、明確かつ具体的に伝えてください。'
      ]
    },
    {
      category: '使い方',
      question: 'モードはどう切り替えますか?',
      answer: [
        'チャット入力欄のドロップダウンメニューから別のモードを選択するか、`/` コマンドで特定のモードに切り替えます。'
      ]
    },
    {
      category: '使い方',
      question: 'ツールとは何ですか?どう使いますか?',
      answer: [
        'ツールは、Bobがシステムとやり取りするための手段です。Bobはタスクに適したツールを自動的に選んで使うため、ユーザーがツールを直接呼び出す必要はありません。ツールを使うたびに、承認または拒否を求められます。'
      ]
    },
    {
      category: '使い方',
      question: 'コンテキストメンションとは何ですか?',
      answer: [
        'コンテキストメンションは、ファイル、フォルダー、問題など、プロジェクトに関する特定の情報をBobに伝える方法です。`@` に続けて対象を指定します(例: `@/src/file.ts`、`@problems`)。'
      ]
    },
    {
      category: '使い方',
      question: 'Bobは自分のターミナルでコマンドを実行できますか?',
      answer: [
        'はい、実行できます。コマンドの自動承認を有効にしていない限り、コマンドごとに承認を求められます。コマンドの自動承認は十分に注意して使ってください。'
      ]
    },
    {
      category: '使い方',
      question: 'Bobにフィードバックするにはどうしますか?',
      answer: [
        'Bobが提案したアクションを承認または拒否することでフィードバックできます。フィードバック欄を使うと、追加のフィードバックも伝えられます。'
      ]
    },
    {
      category: '使い方',
      question: 'Bobの動作をカスタマイズできますか?',
      answer: [
        'はい、次のような方法でカスタマイズできます。',
        [
          '**カスタム指示:** すべてのモードに適用される一般的な指示や、モード固有の指示を設定できます。',
          '**カスタムモード:** 専用のプロンプトと一部のツール権限を持つ独自のモードを作成できます。',
          '**Bobルール:** プロジェクトのルートにある `.bob/rules/` フォルダーにMarkdownのルールファイルを作成し、追加のガイドラインを提供できます。',
          '**設定:** 自動承認、差分編集などのさまざまな設定を調整できます。'
        ]
      ]
    },
    {
      category: '使い方',
      question: 'Bobに自動承認の設定はありますか?',
      answer: [
        'はい、有効にするとアクションを自動的に承認する設定がいくつかあります。'
      ]
    },

    // 高度な機能
    {
      category: '高度な機能',
      question: 'MCP(Model Context Protocol)とは何ですか?',
      answer: [
        'MCPは、Bobが外部サーバーと通信するためのプロトコルです。カスタムのツールやリソースによって、Bobの機能を拡張できます。'
      ]
    },
    {
      category: '高度な機能',
      question: '独自のMCPサーバーを作成できますか?',
      answer: [
        'はい、独自のMCPサーバーを作成して、Bobにカスタム機能を追加できます。'
      ]
    },

    // トラブルシューティング
    {
      category: 'トラブルシューティング',
      question: 'Bobが応答しません。どうすればよいですか?',
      answer: [
        [
          'APIキーが正しく、有効期限が切れていないことを確認してください。',
          'インターネット接続を確認してください。',
          'VS Codeを再起動してみてください。'
        ]
      ]
    },
    {
      category: 'トラブルシューティング',
      question: 'Bobが望まない変更を行いました。元に戻すにはどうしますか?',
      answer: [
        'BobはVS Code標準のファイル編集機能を使用しています。標準の「元に戻す」コマンド(Ctrl/Cmd + Z)で変更を取り消せます。チェックポイントを使って、ファイルへの変更を元に戻すこともできます。'
      ]
    }
  ];

  var state = { query: '', category: 'すべて' };
  var openIds = {};
  var historyIds = [];

  var searchEl = document.getElementById('search');
  var tabsEl = document.getElementById('tabs');
  var countEl = document.getElementById('count');
  var listEl = document.getElementById('faq-list');
  var emptyEl = document.getElementById('empty');
  var themeToggleEl = document.getElementById('theme-toggle');

  FAQ.forEach(function (item, i) { item.id = 'faq-' + i; });

  // **太字** と `コード` を含む文字列を、DOMノードとしてparentに追加する
  function appendInline(parent, text) {
    var pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    text.split(pattern).forEach(function (part) {
      if (!part) { return; }
      var node;
      if (part.slice(0, 2) === '**' && part.slice(-2) === '**') {
        node = document.createElement('strong');
        node.textContent = part.slice(2, -2);
      } else if (part.charAt(0) === '`' && part.slice(-1) === '`') {
        node = document.createElement('code');
        node.textContent = part.slice(1, -1);
      } else {
        node = document.createTextNode(part);
      }
      parent.appendChild(node);
    });
  }

  function buildAnswer(blocks) {
    var frag = document.createDocumentFragment();
    blocks.forEach(function (block) {
      if (Array.isArray(block)) {
        var ul = document.createElement('ul');
        block.forEach(function (text) {
          var li = document.createElement('li');
          appendInline(li, text);
          ul.appendChild(li);
        });
        frag.appendChild(ul);
      } else {
        var p = document.createElement('p');
        appendInline(p, block);
        frag.appendChild(p);
      }
    });
    return frag;
  }

  function answerText(item) {
    return item.answer.map(function (block) {
      return Array.isArray(block) ? block.join(' ') : block;
    }).join(' ').replace(/\*\*|`/g, '');
  }

  function matches(item) {
    if (state.category === '閲覧履歴') {
      if (historyIds.indexOf(item.id) === -1) { return false; }
    } else if (state.category !== 'すべて' && item.category !== state.category) {
      return false;
    }
    var q = state.query.trim().toLowerCase();
    if (!q) { return true; }
    return (item.question + ' ' + answerText(item)).toLowerCase().indexOf(q) !== -1;
  }

  function buildItem(item) {
    var wrap = document.createElement('div');
    wrap.className = 'faq-item';

    var heading = document.createElement('h3');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'faq-question';
    button.id = item.id + '-btn';
    button.setAttribute('aria-controls', item.id + '-panel');
    var label = document.createElement('span');
    label.textContent = item.question;
    var icon = document.createElement('span');
    icon.className = 'icon';
    icon.setAttribute('aria-hidden', 'true');
    button.appendChild(label);
    button.appendChild(icon);
    heading.appendChild(button);

    var panel = document.createElement('div');
    panel.className = 'faq-answer';
    panel.id = item.id + '-panel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', button.id);
    panel.appendChild(buildAnswer(item.answer));

    function setOpen(open) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
      if (open) {
        openIds[item.id] = true;
        if (historyIds.indexOf(item.id) === -1) {
          historyIds.push(item.id);
        }
      } else {
        delete openIds[item.id];
      }
    }
    setOpen(!!openIds[item.id]);
    button.addEventListener('click', function () {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });

    wrap.appendChild(heading);
    wrap.appendChild(panel);
    return wrap;
  }

  function render() {
    var visible = FAQ.filter(matches);
    listEl.textContent = '';

    CATEGORIES.forEach(function (cat) {
      var items = visible.filter(function (item) { return item.category === cat; });
      if (!items.length) { return; }
      var section = document.createElement('section');
      section.className = 'faq-category';
      var h2 = document.createElement('h2');
      h2.textContent = cat;
      section.appendChild(h2);
      items.forEach(function (item) { section.appendChild(buildItem(item)); });
      listEl.appendChild(section);
    });

    countEl.textContent = visible.length + '件の質問';
    emptyEl.hidden = visible.length !== 0;
  }

  function renderTabs() {
    tabsEl.textContent = '';
    ['すべて'].concat(CATEGORIES, ['閲覧履歴']).forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab';
      btn.textContent = cat;
      btn.setAttribute('aria-pressed', cat === state.category ? 'true' : 'false');
      btn.addEventListener('click', function () {
        state.category = cat;
        renderTabs();
        render();
      });
      tabsEl.appendChild(btn);
    });
  }

  searchEl.addEventListener('input', function () {
    state.query = searchEl.value;
    render();
  });

  // テーマ切替(状態は保存しない。初期表示は常にライト)
  function applyTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeToggleEl.textContent = dark ? 'ライトテーマ' : 'ダークテーマ';
    themeToggleEl.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  themeToggleEl.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  applyTheme('light');
  renderTabs();
  render();

  // Node.jsでの簡易チェック用(ブラウザでは無視される)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FAQ: FAQ, CATEGORIES: CATEGORIES };
  }
})();
