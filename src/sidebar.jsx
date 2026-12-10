const pages = [
  { name: 'About', path: '/' },
  { name: 'Tutorial', path: '/tutorial' },
  { name: 'API', path: '/api' },
];

function isCurrentPage(path) {
  return (location.pathname === path ||
          location.pathname.replace(/\/$/, '') === path);
}

const Sidebar = {
  buildContent() {
    return (
      <>
        <h1 onClick={() => location.href = '/'}>
          Docu.js
        </h1>
        <ul>
          {pages.map(({ name, path }) => {
            return (
              <li class={isCurrentPage(path) ? 'active' : ''}>
              <a href={path}>{name}</a>
              </li>
            );
          })}
        </ul>
      </>
    );
  }
};
