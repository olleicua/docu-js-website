(function () {
  'use strict';

  const pages = [{
    name: 'About',
    path: '/'
  }, {
    name: 'Tutorial',
    path: '/tutorial'
  }, {
    name: 'API',
    path: '/api'
  }];
  function isCurrentPage(path) {
    return location.pathname === path || location.pathname.replace(/\/$/, '') === path;
  }
  const Sidebar = {
    buildContent() {
      return docu.jsxEntity(docu.DocuFragment, null, docu.jsxEntity("h1", {
        onClick: () => location.href = '/'
      }, "Docu.js"), docu.jsxEntity("ul", null, pages.map(({
        name,
        path
      }) => {
        return docu.jsxEntity("li", {
          class: isCurrentPage(path) ? 'active' : ''
        }, docu.jsxEntity("a", {
          href: path
        }, name));
      })));
    }
  };
  window.pages = pages;
  window.isCurrentPage = isCurrentPage;
  window.Sidebar = Sidebar;

})();
