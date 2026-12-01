import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';
import {useEffect} from 'react';

const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <h1 className="text-3xl font-bold mb-4">My super media app</h1>

          <nav className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-gray-300">
              Hei {user?.username ?? 'vierailija'}!
            </div>

            <ul
              className="flex flex-wrap gap-2
              *:list-none
              *:rounded-md
              *:transition-colors
              [&_a]:block
              [&_a]:px-4
              [&_a]:py-2
              [&_a]:text-white
              [&_a:hover]:bg-gray-700"
            >
              <li>
                <Link to="/">Home</Link>
              </li>

              {user ? (
                <>
                  <li>
                    <Link to="/profile">Profile</Link>
                  </li>
                  <li>
                    <Link to="/upload">Upload</Link>
                  </li>
                  <li>
                    <Link to="/logout">Logout</Link>
                  </li>
                </>
              ) : (
                <li>
                  <Link to="/login">Login</Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>

      <main className="w-full max-w-7xl mx-auto flex-1 px-6 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-gray-300 text-center py-5">
        <p>&copy; teacher 2026</p>
      </footer>
    </div>
  );
};

export default Layout;
