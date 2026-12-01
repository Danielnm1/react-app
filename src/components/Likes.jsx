import PropTypes from 'prop-types';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

const Likes = ({mediaId}) => {
  const {user} = useUserContext();
  const {
    likeCount,
    userLike,
    postLike,
    deleteLike,
    getLikeByUser,
    setUserLike,
    setLikeCount,
  } = useLike(mediaId);

  const handleLike = async () => {
    const token = localStorage.getItem('token');

    if (!user || !token) return;

    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
        setLikeCount((count) => Math.max(0, count - 1));
      } else {
        await postLike(mediaId, token);
        const freshLike = await getLikeByUser(mediaId, token);
        setUserLike(freshLike);
        setLikeCount((count) => count + 1);
      }
    } catch (error) {
      console.error('Error updating like:', error);
    }
  };

  return (
    <div className="my-4 flex items-center gap-3">
      <button
        type="button"
        onClick={handleLike}
        disabled={!user}
        className={`rounded-lg px-4 py-2 font-semibold text-white ${
          userLike
            ? 'bg-red-600 hover:bg-red-700'
            : 'bg-blue-600 hover:bg-blue-700'
        } disabled:cursor-not-allowed disabled:bg-gray-400`}
      >
        {userLike ? 'Unlike' : 'Like'}
      </button>

      <span className="font-medium">
        {likeCount} {likeCount === 1 ? 'Like' : 'Likes'}
      </span>
    </div>
  );
};

Likes.propTypes = {
  mediaId: PropTypes.number.isRequired,
};

export default Likes;
