/* =========================================================
   AI / RAG PIPELINE VISUALIZATION
   Builds an SVG node-and-path diagram at runtime (so it scales
   responsively) and animates a glowing "data packet" traveling
   the full route, lighting up each node as it passes.
   ========================================================= */
(function () {
  var container = document.getElementById('ai-pipeline');
  if (!container) return;

  var NS = 'http://www.w3.org/2000/svg';
  var labels = ['User', 'Prompt', 'LLM', 'Embeddings', 'Vector DB', 'Retriever', 'Context', 'LLM', 'Answer'];

  var vbW = 1200, vbH = 260;
  var marginX = 70;
  var spacing = (vbW - marginX * 2) / (labels.length - 1);
  var yTop = 85, yBottom = 185;

  var points = labels.map(function (label, i) {
    return {
      x: marginX + spacing * i,
      y: i % 2 === 0 ? yTop : yBottom,
      label: label
    };
  });

  // Cumulative straight-line distances (used both for the <path> d attribute and packet timing)
  var cum = [0];
  for (var i = 1; i < points.length; i++) {
    var dx = points[i].x - points[i - 1].x;
    var dy = points[i].y - points[i - 1].y;
    cum.push(cum[i - 1] + Math.sqrt(dx * dx + dy * dy));
  }
  var totalLength = cum[cum.length - 1];

  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + vbW + ' ' + vbH);
  svg.setAttribute('class', 'ai-pipeline__svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Animated diagram of the RAG pipeline: ' + labels.join(' to '));

  var pathD = points.map(function (p, i) { return (i === 0 ? 'M' : 'L') + p.x + ' ' + p.y; }).join(' ');
  var path = document.createElementNS(NS, 'path');
  path.setAttribute('d', pathD);
  path.setAttribute('class', 'ai-pipeline__path');
  svg.appendChild(path);

  var nodeGroups = points.map(function (p, i) {
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'ai-pipeline__node');
    g.setAttribute('transform', 'translate(' + p.x + ',' + p.y + ')');

    var circle = document.createElementNS(NS, 'circle');
    circle.setAttribute('r', '22');
    circle.setAttribute('class', 'ai-pipeline__node-circle');
    g.appendChild(circle);

    var text = document.createElementNS(NS, 'text');
    text.setAttribute('class', 'ai-pipeline__node-label');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('y', p.y === yTop ? '-34' : '48');
    text.textContent = p.label;
    g.appendChild(text);

    svg.appendChild(g);
    return g;
  });

  var packet = document.createElementNS(NS, 'circle');
  packet.setAttribute('r', '6');
  packet.setAttribute('class', 'ai-pipeline__packet');
  svg.appendChild(packet);

  container.appendChild(svg);

  function pointAt(t) {
    for (var i = 1; i < cum.length; i++) {
      if (t <= cum[i] || i === cum.length - 1) {
        var segStart = cum[i - 1], segEnd = cum[i];
        var segT = segEnd === segStart ? 0 : (t - segStart) / (segEnd - segStart);
        var a = points[i - 1], b = points[i];
        return {
          x: a.x + (b.x - a.x) * segT,
          y: a.y + (b.y - a.y) * segT,
          passedIndex: i - 1
        };
      }
    }
    return points[0];
  }

  var duration = 5000; // ms per full traversal
  var running = false;
  var startTime = null;

  function frame(now) {
    if (!running) return;
    if (!startTime) startTime = now;
    var elapsed = (now - startTime) % duration;
    var t = (elapsed / duration) * totalLength;
    var pos = pointAt(t);
    packet.setAttribute('cx', pos.x);
    packet.setAttribute('cy', pos.y);

    nodeGroups.forEach(function (g, i) {
      g.classList.toggle('is-glow', i <= pos.passedIndex);
    });

    requestAnimationFrame(frame);
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var mid = pointAt(totalLength * 0.5);
    packet.setAttribute('cx', mid.x);
    packet.setAttribute('cy', mid.y);
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !running) {
          running = true;
          startTime = null;
          requestAnimationFrame(frame);
        } else if (!entry.isIntersecting) {
          running = false;
        }
      });
    }, { threshold: 0.2 });
    io.observe(container);
  } else {
    running = true;
    requestAnimationFrame(frame);
  }
})();
