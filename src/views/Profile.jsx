import {useUserContext} from '../hooks/contextHooks';

const Profile = () => {
  const {user, handleLogout} = useUserContext();

  if (!user) return null;

  return (
    <section className="max-w-2xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-900 text-white px-6 py-8">
          <h2 className="text-3xl font-bold">My Profile</h2>
          <p className="text-gray-300 mt-2">Welcome, {user.username}!</p>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="text-sm text-gray-500">Username</p>
            <p className="text-lg font-semibold">{user.username}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-lg">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Registered</p>
            <p className="text-lg">{user.created_at}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">User level</p>
            <p className="text-lg">{user.level_name}</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  );
};

export default Profile;
