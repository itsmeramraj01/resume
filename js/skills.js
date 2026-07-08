/* =========================================================
   SKILLS GALAXY
   Reads groups from the hidden #skills-data source (single
   source of truth, also indexable by search engines/screen
   readers), then renders orbit nodes positioned evenly around
   the core. Decorative rings keep spinning behind them.
   ========================================================= */
(function () {
  var galaxy = document.getElementById('galaxy');
  var dataSource = document.getElementById('skills-data');
  var panelTitle = document.getElementById('galaxy-panel-title');
  var panelTags = document.getElementById('galaxy-panel-tags');
  if (!galaxy || !dataSource) return;

  var SHORT_LABELS = {
    'AI & Agentic Engineering': 'AI',
    'Web & Mobile': 'Web',
    'Automation & QA': 'QA',
    'Cloud & DevOps': 'Cloud',
    'Leadership & Delivery': 'Lead'
  };

  var groups = Array.prototype.slice.call(dataSource.querySelectorAll('.skill-group')).map(function (group) {
    return {
      name: group.getAttribute('data-group'),
      tags: Array.prototype.slice.call(group.querySelectorAll('.tag')).map(function (t) { return t.textContent; })
    };
  });

  var radiusPct = 40;
  var nodes = [];

  groups.forEach(function (group, i) {
    var angle = (360 / groups.length) * i - 90;
    var rad = (angle * Math.PI) / 180;
    var x = 50 + radiusPct * Math.cos(rad);
    var y = 50 + radiusPct * Math.sin(rad);

    var node = document.createElement('button');
    node.type = 'button';
    node.className = 'galaxy__node';
    node.style.left = x + '%';
    node.style.top = y + '%';
    node.style.animationDuration = (18 + i * 4) + 's';
    node.textContent = SHORT_LABELS[group.name] || group.name.split(' ')[0];
    node.setAttribute('aria-label', 'Show skills: ' + group.name);
    node.dataset.name = group.name;
    node.dataset.tags = group.tags.join('|');

    node.addEventListener('mouseenter', function () { activate(node); });
    node.addEventListener('focus', function () { activate(node); });
    node.addEventListener('click', function () { activate(node); });

    galaxy.appendChild(node);
    nodes.push(node);
  });

  function activate(node) {
    nodes.forEach(function (n) { n.classList.toggle('is-active', n === node); });
    if (!panelTitle || !panelTags) return;
    panelTitle.textContent = node.dataset.name;
    panelTags.innerHTML = node.dataset.tags.split('|').map(function (tag) {
      return '<span class="tag">' + tag + '</span>';
    }).join('');
  }

  if (nodes.length) activate(nodes[0]);
})();
