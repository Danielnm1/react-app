import {useLocation, useNavigate} from 'react-router';
import Likes from '../components/Likes';

const Single = () => {
  const location = useLocation();
  const item = location.state;
  const navigate = useNavigate();

  if (!item) {
    return (
      <section className="mx-auto max-w-2xl text-center">
        <h2 className="mb-4 text-2xl font-bold">No media item selected</h2>
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
        >
          Go back
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{item.title}</h2>
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
        >
          Go back
        </button>
      </div>

      {item.media_type.startsWith('image') ? (
        <img
          src={item.filename}
          alt={item.description || item.title}
          className="mx-auto max-h-[70vh] rounded-lg object-contain"
        />
      ) : (
        <video controls className="mx-auto max-h-[70vh] w-full rounded-lg">
          <source src={item.filename} type={item.media_type} />
        </video>
      )}

      <Likes mediaId={item.media_id} />

      <p className="mt-2 text-gray-800">{item.description}</p>
      <div className="mt-4 space-y-1 text-sm text-gray-600">
        <p>Owner: {item.username}</p>
        <p>Created: {new Date(item.created_at).toLocaleString('fi-FI')}</p>
        <p>Size: {item.filesize} bytes</p>
        <p>Type: {item.media_type}</p>
      </div>
    </section>
  );
};

export default Single;
