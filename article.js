(function () {
  const articles = Array.isArray(window.BLOG_ARTICLES) ? window.BLOG_ARTICLES : [];
  const params = new URLSearchParams(window.location.search);
  const articleId = params.get("id");
  const currentArticle = articles.find(function (article) {
    return article.id === articleId;
  }) || articles[0];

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

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node) {
      node.textContent = value;
    }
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
      item.style.transitionDelay = Math.min(index * 50, 220) + "ms";
      const rect = item.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight * 0.94;

      if (inViewport) {
        showItem(item);
      } else {
        revealObserver.observe(item);
      }
    });
  }

  if (!currentArticle) {
    activateReveal();
    return;
  }

  document.title = currentArticle.title + " | 拾光笔记";
  setText("detail-category", currentArticle.category);
  setText("detail-issue", currentArticle.issue);
  setText("detail-title", currentArticle.title);
  setText("detail-subtitle", currentArticle.subtitle);
  setText("detail-date", currentArticle.date);
  setText("detail-read-time", "阅读 " + currentArticle.readMinutes + " 分钟");
  setText("detail-location", currentArticle.location);
  setText("detail-summary", currentArticle.summary);
  setText("author-name", currentArticle.author.name);
  setText("author-role", currentArticle.author.role);
  setText("author-bio", currentArticle.author.bio);
  setText("detail-quote", currentArticle.quote);
  setText("detail-views", currentArticle.views);
  setText("detail-likes", currentArticle.likes);
  setText("detail-bookmark", currentArticle.bookmarkRate);

  document.getElementById("tag-list").innerHTML = currentArticle.tags.map(function (tag) {
    return '<span class="tag-pill">' + escapeHtml(tag) + "</span>";
  }).join("");

  document.getElementById("detail-content").innerHTML = currentArticle.sections.map(function (section) {
    return [
      '<section class="content-section">',
      "<h2>" + escapeHtml(section.heading) + "</h2>",
      section.paragraphs.map(function (paragraph) {
        return "<p>" + escapeHtml(paragraph) + "</p>";
      }).join(""),
      "</section>"
    ].join("");
  }).join("");

  const relatedArticles = articles.filter(function (article) {
    return article.id !== currentArticle.id;
  }).slice(0, 3);

  document.getElementById("related-grid").innerHTML = relatedArticles.map(function (article, index) {
    return [
      '<a class="story-link reveal" href="./article.html?id=' + encodeURIComponent(article.id) + '">',
      '<article class="story-card ' + escapeHtml(article.moodClass) + '">',
      '<span class="story-tag">' + escapeHtml(article.category) + "</span>",
      "<h3>" + escapeHtml(article.title) + "</h3>",
      "<p>" + escapeHtml(article.summary) + "</p>",
      '<div class="story-footer">',
      "<span>阅读 " + escapeHtml(String(article.readMinutes)) + " 分钟</span>",
      '<span class="story-number">' + String(index + 1).padStart(2, "0") + "</span>",
      "</div>",
      "</article>",
      "</a>"
    ].join("");
  }).join("");

  const nextArticle = relatedArticles[0] || articles[0];
  document.getElementById("next-link").href = "./article.html?id=" + encodeURIComponent(nextArticle.id);

  activateReveal();
}());
