import PropTypes from 'prop-types';
import Likes from './Likes';

const SingleView = (props) => {
  const {item, setItem} = props;

  if (!item) return null;

  return (
    <dialog
      open
      className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-11/12 max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-gray-300 bg-white p-6 text-gray-900 shadow-2xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-2xl font-bold">{item.title}</h3>
        <button
          onClick={() => setItem(null)}
          className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
        >
          Close
        </button>
      </div>

      {item.media_type.startsWith('image') ? (
        <img
          src={item.filename}
          alt={item.description || item.title}
          className="mx-auto max-h-[60vh] rounded-lg object-contain"
        />
      ) : (
        <video controls className="mx-auto max-h-[60vh] w-full rounded-lg">
          <source src={item.filename} type={item.media_type} />
        </video>
      )}

      <Likes mediaId={item.media_id} />

      <p className="mt-2 text-gray-800">{item.description}</p>
      <p className="mt-2 text-sm text-gray-600">Owner: {item.username}</p>
    </dialog>
  );
};

SingleView.propTypes = {
  item: PropTypes.object,
  setItem: PropTypes.func.isRequired,
};

export default SingleView;
