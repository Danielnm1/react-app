import {Link} from 'react-router';
import PropTypes from 'prop-types';
import {useUserContext} from '../hooks/contextHooks';

const MediaRow = ({item, setItem, onDelete, onModify}) => {
  const {user} = useUserContext();

  const isOwner = user && user.user_id === item.user_id;
  const isAdmin = user?.level_name?.toLowerCase() === 'admin';

  const canManage = Boolean(user && (isOwner || isAdmin));

  return (
    <tr
      onClick={() => setItem(item)}
      className="cursor-pointer hover:bg-gray-50 transition-colors"
    >
      <td className="p-4 border border-gray-200">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-40 h-28 object-cover rounded-md"
        />
      </td>

      <td className="p-4 border border-gray-200">{item.title}</td>
      <td className="p-4 border border-gray-200">{item.description}</td>
      <td className="p-4 border border-gray-200">{item.username}</td>

      <td className="p-4 border border-gray-200">
        {new Date(item.created_at).toLocaleString('fi-FI')}
      </td>

      <td className="p-4 border border-gray-200">{item.filesize}</td>
      <td className="p-4 border border-gray-200">{item.media_type}</td>

      <td
        onClick={(e) => e.stopPropagation()}
        className="p-4 border border-gray-200"
      >
        <div className="flex flex-col gap-2">
          <Link
            to="/single"
            state={item}
            className="bg-gray-800 text-white px-3 py-2 rounded-md text-center"
          >
            Display
          </Link>

          {canManage && (
            <>
              <button
                onClick={() => onModify(item)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md"
              >
                Modify
              </button>

              <button
                onClick={() => onDelete(item)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

MediaRow.propTypes = {
  item: PropTypes.object.isRequired,
  setItem: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onModify: PropTypes.func.isRequired,
};

export default MediaRow;
