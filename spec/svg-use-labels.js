window.addEventListener('load', () => {
  if (window.location.hash === '#labels') {
    for (const el of document.querySelectorAll('.iri, .pname, .detail')) {
      el.parentNode.removeChild(el);
    }
    for (const el of document.querySelectorAll('text[title], textPath[title]')) {
      el.textContent = el.getAttribute('title');
    }
  }
});
