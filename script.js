(function () {
  "use strict";

  var ALL_CATEGORY = "all";
  var HISTORY_STORAGE_KEY = "faq-history";
  var EMPTY_MESSAGE = "該当する質問が見つかりませんでした。キーワードやカテゴリを変更してください。";
  var EMPTY_HISTORY_MESSAGE = "閲覧履歴はまだありません。FAQ一覧で質問を開くと、ここに表示されます。";

  var state = {
    tab: "list",
    category: ALL_CATEGORY,
    query: ""
  };

  // 閲覧履歴(質問インデックスの配列、新しい順)。localStorage が使えない場合は現在のページ内のみ保持する。
  function loadHistory() {
    try {
      var saved = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY));
      if (Array.isArray(saved)) {
        return saved.filter(function (i) {
          return Number.isInteger(i) && i >= 0 && i < FAQ_ITEMS.length;
        });
      }
    } catch (e) {
      // 読み込めない場合は空の履歴から始める
    }
    return [];
  }

  var history = loadHistory();

  function recordHistory(index) {
    history = [index].concat(history.filter(function (i) {
      return i !== index;
    }));
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      // 保存できない環境では、現在の表示中のみ履歴を保持する
    }
  }

  var searchInput = document.getElementById("search-input");
  var categoryFilter = document.getElementById("category-filter");
  var resultCount = document.getElementById("result-count");
  var faqList = document.getElementById("faq-list");
  var emptyState = document.getElementById("empty-state");
  var controls = document.getElementById("controls");
  var tabList = document.getElementById("tab-list");
  var tabHistory = document.getElementById("tab-history");

  // 簡易書式(**太字** / `コード`)をDOM要素として追加する。DOM APIのみ使用。
  function appendInline(parent, text) {
    var pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    text.split(pattern).forEach(function (part) {
      if (!part) {
        return;
      }
      if (part.indexOf("**") === 0 && part.length > 4) {
        var strong = document.createElement("strong");
        strong.textContent = part.slice(2, -2);
        parent.appendChild(strong);
      } else if (part.charAt(0) === "`" && part.length > 2) {
        var code = document.createElement("code");
        code.textContent = part.slice(1, -1);
        parent.appendChild(code);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  // 検索用のプレーンテキスト(書式記号を除去)
  function stripMarkup(text) {
    return text.replace(/\*\*/g, "").replace(/`/g, "");
  }

  function getSearchText(item) {
    var parts = [stripMarkup(item.question)];
    item.answer.forEach(function (block) {
      if (block.type === "ul") {
        block.items.forEach(function (t) {
          parts.push(stripMarkup(t));
        });
      } else {
        parts.push(stripMarkup(block.text));
      }
    });
    return parts.join("\n").toLowerCase();
  }

  var searchTexts = FAQ_ITEMS.map(getSearchText);

  function getFilteredIndexes() {
    var query = state.query.trim().toLowerCase();
    var result = [];
    FAQ_ITEMS.forEach(function (item, index) {
      if (state.category !== ALL_CATEGORY && item.category !== state.category) {
        return;
      }
      if (query && searchTexts[index].indexOf(query) === -1) {
        return;
      }
      result.push(index);
    });
    return result;
  }

  function buildAnswer(item, id) {
    var panel = document.createElement("div");
    panel.className = "faq-answer";
    panel.id = id;
    panel.hidden = true;

    item.answer.forEach(function (block) {
      if (block.type === "ul") {
        var ul = document.createElement("ul");
        block.items.forEach(function (t) {
          var li = document.createElement("li");
          appendInline(li, t);
          ul.appendChild(li);
        });
        panel.appendChild(ul);
      } else {
        var p = document.createElement("p");
        appendInline(p, block.text);
        panel.appendChild(p);
      }
    });
    return panel;
  }

  function buildItem(item, index) {
    var answerId = "faq-answer-" + index;

    var wrapper = document.createElement("div");
    wrapper.className = "faq-item";

    var heading = document.createElement("h3");
    heading.className = "faq-question";

    var button = document.createElement("button");
    button.type = "button";
    button.className = "faq-toggle";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", answerId);
    button.textContent = stripMarkup(item.question);

    var panel = buildAnswer(item, answerId);

    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      if (!expanded) {
        recordHistory(index);
      }
    });

    heading.appendChild(button);
    wrapper.appendChild(heading);
    wrapper.appendChild(panel);
    return wrapper;
  }

  function renderHistory() {
    faqList.textContent = "";
    history.forEach(function (i) {
      faqList.appendChild(buildItem(FAQ_ITEMS[i], i));
    });
    resultCount.textContent = history.length + "件";
    emptyState.textContent = EMPTY_HISTORY_MESSAGE;
    emptyState.hidden = history.length !== 0;
  }

  function renderList() {
    if (state.tab === "history") {
      renderHistory();
      return;
    }

    var indexes = getFilteredIndexes();

    faqList.textContent = "";
    emptyState.textContent = EMPTY_MESSAGE;

    FAQ_CATEGORIES.forEach(function (category) {
      var inCategory = indexes.filter(function (i) {
        return FAQ_ITEMS[i].category === category.id;
      });
      if (inCategory.length === 0) {
        return;
      }

      var section = document.createElement("section");
      section.setAttribute("aria-labelledby", "category-" + category.id);

      var title = document.createElement("h2");
      title.className = "category-title";
      title.id = "category-" + category.id;
      title.textContent = category.name;
      section.appendChild(title);

      inCategory.forEach(function (i) {
        section.appendChild(buildItem(FAQ_ITEMS[i], i));
      });
      faqList.appendChild(section);
    });

    resultCount.textContent = indexes.length + "件";
    emptyState.hidden = indexes.length !== 0;
  }

  function updateButtonStates() {
    var buttons = categoryFilter.querySelectorAll(".category-button");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.category === state.category));
    });
  }

  function renderCategoryButtons() {
    var categories = [{ id: ALL_CATEGORY, name: "すべて" }].concat(FAQ_CATEGORIES);
    categories.forEach(function (category) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-button";
      btn.dataset.category = category.id;
      btn.textContent = category.name;
      btn.addEventListener("click", function () {
        state.category = category.id;
        updateButtonStates();
        renderList();
      });
      categoryFilter.appendChild(btn);
    });
    updateButtonStates();
  }

  function selectTab(tab) {
    state.tab = tab;
    tabList.setAttribute("aria-selected", String(tab === "list"));
    tabHistory.setAttribute("aria-selected", String(tab === "history"));
    controls.hidden = tab === "history";
    renderList();
  }

  tabList.addEventListener("click", function () {
    selectTab("list");
  });
  tabHistory.addEventListener("click", function () {
    selectTab("history");
  });

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value;
    renderList();
  });

  // テーマ切替(ライト/ダーク)。選択は localStorage に保存する。
  var THEME_STORAGE_KEY = "faq-theme";
  var themeToggle = document.getElementById("theme-toggle");
  var root = document.documentElement;

  function isDarkTheme() {
    return root.getAttribute("data-theme") === "dark";
  }

  function updateThemeToggle() {
    themeToggle.setAttribute("aria-pressed", String(isDarkTheme()));
  }

  themeToggle.addEventListener("click", function () {
    var nextDark = !isDarkTheme();
    if (nextDark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    updateThemeToggle();
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch (e) {
      // 保存できない環境では、選択を保存せず現在の表示だけ切り替える
    }
  });

  updateThemeToggle();
  renderCategoryButtons();
  renderList();
})();
