(function () {
  "use strict";

  var categories = FAQ_DATA;
  var state = { category: "all", keyword: "" };

  var searchInput = document.getElementById("search-input");
  var filterEl = document.getElementById("category-filter");
  var countEl = document.getElementById("result-count");
  var emptyEl = document.getElementById("empty-message");
  var listEl = document.getElementById("faq-list");

  var sections = [];
  var filterButtons = [];
  var history = [];
  var toggles = {};

  var historyListEl = document.getElementById("history-list");
  var historyEmptyEl = document.getElementById("history-empty");
  var tabs = [
    { tab: document.getElementById("tab-faq"), panel: document.getElementById("panel-faq") },
    { tab: document.getElementById("tab-history"), panel: document.getElementById("panel-history") }
  ];

  function selectTab(index, focus) {
    tabs.forEach(function (t, i) {
      var selected = i === index;
      t.tab.setAttribute("aria-selected", String(selected));
      t.tab.tabIndex = selected ? 0 : -1;
      t.panel.hidden = !selected;
    });
    if (focus) {
      tabs[index].tab.focus();
    }
  }

  function renderHistory() {
    historyListEl.textContent = "";
    history.forEach(function (entry) {
      var li = document.createElement("li");
      var button = document.createElement("button");
      button.type = "button";
      button.className = "history-link";
      button.textContent = entry.question;
      button.addEventListener("click", function () {
        state.category = "all";
        state.keyword = "";
        searchInput.value = "";
        update();
        selectTab(0, false);
        var target = toggles[entry.id];
        if (target.getAttribute("aria-expanded") !== "true") {
          target.click();
        }
        target.scrollIntoView({ block: "center" });
        target.focus();
      });
      li.appendChild(button);
      historyListEl.appendChild(li);
    });
    historyEmptyEl.hidden = history.length !== 0;
  }

  function recordHistory(item) {
    history = history.filter(function (entry) {
      return entry.id !== item.id;
    });
    history.unshift({ id: item.id, question: item.question });
    renderHistory();
  }

  function inlineToText(content) {
    return content
      .map(function (part) {
        return typeof part === "string" ? part : part.text;
      })
      .join("");
  }

  function answerToText(answer) {
    return answer
      .map(function (block) {
        if (block.type === "ul") {
          return block.items.map(inlineToText).join(" ");
        }
        return inlineToText(block.content);
      })
      .join(" ");
  }

  function renderInline(parent, content) {
    content.forEach(function (part) {
      if (typeof part === "string") {
        parent.appendChild(document.createTextNode(part));
        return;
      }
      var el = document.createElement(part.code ? "code" : "strong");
      el.textContent = part.text;
      parent.appendChild(el);
    });
  }

  function renderAnswer(panel, answer) {
    answer.forEach(function (block) {
      if (block.type === "ul") {
        var ul = document.createElement("ul");
        block.items.forEach(function (item) {
          var li = document.createElement("li");
          renderInline(li, item);
          ul.appendChild(li);
        });
        panel.appendChild(ul);
      } else {
        var p = document.createElement("p");
        renderInline(p, block.content);
        panel.appendChild(p);
      }
    });
  }

  function createItem(item) {
    var li = document.createElement("li");
    li.className = "faq-item";

    var heading = document.createElement("h3");
    heading.className = "faq-question";

    var button = document.createElement("button");
    button.type = "button";
    button.className = "faq-toggle";
    button.id = "q-" + item.id;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "a-" + item.id);

    var label = document.createElement("span");
    label.className = "faq-label";
    label.textContent = item.question;
    var icon = document.createElement("span");
    icon.className = "faq-icon";
    icon.setAttribute("aria-hidden", "true");
    button.appendChild(label);
    button.appendChild(icon);
    heading.appendChild(button);

    var panel = document.createElement("div");
    panel.className = "faq-answer";
    panel.id = "a-" + item.id;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", button.id);
    panel.hidden = true;
    renderAnswer(panel, item.answer);

    toggles[item.id] = button;
    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      if (!expanded) {
        recordHistory(item);
      }
    });

    li.appendChild(heading);
    li.appendChild(panel);
    return li;
  }

  function renderFaq() {
    categories.forEach(function (category) {
      var section = document.createElement("section");
      section.className = "faq-category";
      section.setAttribute("aria-labelledby", "cat-" + category.id);

      var h2 = document.createElement("h2");
      h2.id = "cat-" + category.id;
      h2.textContent = category.label;
      section.appendChild(h2);

      var ul = document.createElement("ul");
      ul.className = "faq-items";
      var entries = category.items.map(function (item) {
        var li = createItem(item);
        ul.appendChild(li);
        return {
          el: li,
          text: (item.question + " " + answerToText(item.answer)).toLowerCase()
        };
      });
      section.appendChild(ul);
      listEl.appendChild(section);

      sections.push({ id: category.id, el: section, entries: entries });
    });
  }

  function renderFilter() {
    var defs = [{ id: "all", label: "すべて" }].concat(
      categories.map(function (c) {
        return { id: c.id, label: c.label };
      })
    );
    defs.forEach(function (def) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "filter-button";
      button.textContent = def.label;
      button.addEventListener("click", function () {
        state.category = def.id;
        update();
      });
      filterEl.appendChild(button);
      filterButtons.push({ id: def.id, el: button });
    });
  }

  function update() {
    var keyword = state.keyword;
    var visibleCount = 0;

    sections.forEach(function (section) {
      var categoryMatch = state.category === "all" || state.category === section.id;
      var sectionVisible = 0;
      section.entries.forEach(function (entry) {
        var match = categoryMatch && (keyword === "" || entry.text.indexOf(keyword) !== -1);
        entry.el.hidden = !match;
        if (match) {
          sectionVisible += 1;
        }
      });
      section.el.hidden = sectionVisible === 0;
      visibleCount += sectionVisible;
    });

    filterButtons.forEach(function (btn) {
      btn.el.setAttribute("aria-pressed", String(btn.id === state.category));
    });

    countEl.textContent = visibleCount + "件の質問を表示中";
    emptyEl.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener("input", function () {
    state.keyword = searchInput.value.trim().toLowerCase();
    update();
  });

  var themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", function () {
    var dark = themeToggle.getAttribute("aria-pressed") !== "true";
    themeToggle.setAttribute("aria-pressed", String(dark));
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  });

  tabs.forEach(function (t, i) {
    t.tab.addEventListener("click", function () {
      selectTab(i, false);
    });
    t.tab.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        selectTab((i + 1) % tabs.length, true);
      }
    });
  });

  renderFilter();
  renderFaq();
  update();
  renderHistory();
})();
