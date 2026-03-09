(function () {
  const articles = Array.isArray(window.BLOG_ARTICLES) ? window.BLOG_ARTICLES : [];
  const featured = articles[0];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function activateReveal() {
    const revealItems = document.querySelectorAll(".reveal");
    const showItem = function (item) {
      item.classList.add("is-visible");
    };

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach(showItem);
      return;
    }

    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          showItem(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.14,
      rootMargin: "0px 0px -32px 0px"
    });

    revealItems.forEach(function (item, index) {
      item.style.transitionDelay = Math.min(index * 60, 260) + "ms";
      const rect = item.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight * 0.92;

      if (inViewport) {
        showItem(item);
      } else {
        revealObserver.observe(item);
      }
    });
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node) {
      node.textContent = value;
    }
  }

  function setHtml(id, value) {
    const node = document.getElementById(id);
    if (node) {
      node.innerHTML = value;
    }
  }

  if (!featured) {
    activateReveal();
    return;
  }

  const uniqueCategories = new Set(articles.map(function (article) {
    return article.category;
  }));
  const totalReadMinutes = articles.reduce(function (sum, article) {
    return sum + article.readMinutes;
  }, 0);

  setHtml("hero-title", "把日常写成<br>值得停留的风景");
  setText("hero-summary", featured.summary);
  setText("hero-note-title", featured.noteTitle);
  setText("hero-note-copy", featured.noteCopy);
  setText("hero-quote", featured.coverQuote);
  setText("hero-issue", featured.issue);
  setText("hero-read-time", "阅读 " + featured.readMinutes + " 分钟");
  setText("hero-bookmark", "收藏率 " + featured.bookmarkRate);
  setText("hero-feature-title", "《" + featured.title + "》");
  setText("stat-articles", String(articles.length).padStart(2, "0"));
  setText("stat-columns", String(uniqueCategories.size).padStart(2, "0"));
  setText("stat-minutes", String(totalReadMinutes));

  document.getElementById("hero-primary").href = "./article.html?id=" + encodeURIComponent(featured.id);

  const grid = document.getElementById("article-grid");
  grid.innerHTML = articles.map(function (article, index) {
    return [
      '<a class="story-link reveal" href="./article.html?id=' + encodeURIComponent(article.id) + '">',
      '<article class="story-card ' + escapeHtml(article.moodClass) + '">',
      '<span class="story-tag">' + escapeHtml(article.category) + "</span>",
      "<h3>" + escapeHtml(article.title) + "</h3>",
      "<p>" + escapeHtml(article.summary) + "</p>",
      '<div class="story-footer">',
      "<span>阅读 " + escapeHtml(String(article.readMinutes)) + " 分钟 · " + escapeHtml(article.date) + "</span>",
      '<span class="story-number">' + String(index + 1).padStart(2, "0") + "</span>",
      "</div>",
      "</article>",
      "</a>"
    ].join("");
  }).join("");

  const editorialList = document.getElementById("editorial-list");
  editorialList.innerHTML = [
    "首页卡片、首屏特刊和文章跳转都由同一个 `blog-data.js` 数据源驱动，后续扩展更轻松。",
    "详情页通过 `article.html?id=文章ID` 读取真实文章内容，双击本地 HTML 也能直接运行。",
    "当前共收录 " + articles.length + " 篇文章，覆盖 " + uniqueCategories.size + " 个栏目，总阅读时长 " + totalReadMinutes + " 分钟。"
  ].map(function (text) {
    return "<li>" + escapeHtml(text) + "</li>";
  }).join("");

  setHtml("editorial-quote", "“每篇文章都应该有<br>自己的落点与入口。”");
  setText("editorial-copy", "从首页摘要到详情页正文，再到相关文章推荐，整套浏览路径已经串起来了。");

  activateReveal();
}());
