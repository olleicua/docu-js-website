const pages = [
  { name: 'About', slug: '' },
  { name: 'Tutorial', slug: 'tutorial' },
  { name: 'API', slug: 'api' },
];

function isCurrentPage(slug) {
  return location.pathname.replaceAll('/', '') === slug;
}

const Sidebar = {
  buildContent() {
    return (
      <ul>
        {pages.map(({ name, slug }) => {
          path = `/${slug}`;
          return (
            <li className={isCurrentPage(slug) ? 'active' : ''}>
              <a href={path}>{name}</a>
            </li>
          );
        })}
      </ul>
    );
  }
};
