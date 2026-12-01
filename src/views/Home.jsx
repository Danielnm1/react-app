
import {useState} from 'react';
import {useNavigate} from 'react-router';
import MediaRow from '../components/MediaRow';
import SingleView from '../components/SingleView';
import {useMedia} from '../hooks/apiHooks';

const Home = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [editItem, setEditItem] = useState(null);

  const {mediaArray, deleteMedia, modifyMedia, getMedia} = useMedia();
  const navigate = useNavigate();

  const handleDelete = async (item) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${item.title}"?`,
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem('token');
      await deleteMedia(item.media_id, token);
      await getMedia();
    } catch (error) {
      console.error('Delete failed:', error);
      alert(error.message);
    }
  };

  const handleModify = (item) => {
    setEditItem(item);
  };

  const handleSave = async (event) => {
    event.preventDefault();

    try {
      const token = localStorage.getItem('token');

      await modifyMedia(
        editItem.media_id,
        {
          title: editItem.title,
          description: editItem.description,
        },
        token,
      );

      setEditItem(null);
      await getMedia();
    } catch (error) {
      console.error('Modify failed:', error);
      alert(error.message);
    }
  };

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">My Media</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-900 text-white">
            <tr>
              {['Thumbnail', 'Title', 'Description', 'Owner',
                'Created', 'Size', 'Type', 'Info'].map((heading) => (
                <th key={heading} className="p-4">{heading}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {mediaArray.map((item) => (
              <MediaRow
                key={item.media_id}
                item={item}
                setItem={setSelectedItem}
                onDelete={handleDelete}
                onModify={handleModify}
              />
            ))}
          </tbody>
        </table>
      </div>

      {editItem && (
        <form onSubmit={handleSave}
          className="my-8 p-6 border rounded-xl flex flex-col gap-4">
          <h3 className="text-xl font-bold">Modify media</h3>

          <label htmlFor="edit-title">Title</label>
          <input
            id="edit-title"
            value={editItem.title}
            onChange={(e) =>
              setEditItem({...editItem, title: e.target.value})
            }
            className="border rounded p-3"
          />

          <label htmlFor="edit-description">Description</label>
          <textarea
            id="edit-description"
            value={editItem.description || ''}
            onChange={(e) =>
              setEditItem({...editItem, description: e.target.value})
            }
            className="border rounded p-3"
          />

          <div className="flex gap-3">
            <button type="submit"
              className="bg-blue-600 text-white rounded px-4 py-2">
              Save
            </button>
            <button type="button"
              onClick={() => setEditItem(null)}
              className="bg-gray-600 text-white rounded px-4 py-2">
              Cancel
            </button>
          </div>
        </form>
      )}

      {selectedItem && (
        <SingleView item={selectedItem} setItem={setSelectedItem} />
      )}
    </section>
  );
};

export default Home;
