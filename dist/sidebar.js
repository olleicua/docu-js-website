const pages = [{
  name: 'About',
  slug: ''
}, {
  name: 'Tutorial',
  slug: 'tutorial'
}, {
  name: 'API',
  slug: 'api'
}];
function isCurrentPage(slug) {
  return location.pathname.replaceAll('/', '') === slug;
}
const Sidebar = {
  buildContent() {
    return docu.jsxEntity("ul", null, pages.map(({
      name,
      slug
    }) => {
      path = `/${slug}`;
      return docu.jsxEntity("li", {
        className: isCurrentPage(slug) ? 'active' : ''
      }, docu.jsxEntity("a", {
        href: path
      }, name));
    }));
  }
};