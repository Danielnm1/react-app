import {useState, useEffect, useCallback} from 'react';
import {fetchData} from '../utils/fetchData';

const MEDIA_API = import.meta.env.VITE_MEDIA_API;
const AUTH_API = import.meta.env.VITE_AUTH_API;
const UPLOAD_API = import.meta.env.VITE_UPLOAD_SERVER;

/**
 * Media API
 * Fetch, upload, modify and delete media.
 */
const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);

  // Fetch all media and attach each owner's username (deduplicated user lookups).
  const getMedia = useCallback(async () => {
    try {
      const mediaFiles = await fetchData(`${MEDIA_API}/media`);
      const uniqueUserIds = [...new Set(mediaFiles.map((m) => m.user_id))];
      const userMap = {};

      await Promise.all(
        uniqueUserIds.map(async (id) => {
          try {
            const user = await fetchData(`${AUTH_API}/users/${id}`);
            userMap[id] = user.username;
          } catch {
            userMap[id] = 'Unknown';
          }
        }),
      );

      const mediaFilesWithUsernames = mediaFiles.map((mediaFile) => ({
        ...mediaFile,
        username: userMap[mediaFile.user_id],
      }));

      setMediaArray(mediaFilesWithUsernames);
      return mediaFilesWithUsernames;
    } catch (error) {
      console.error('Error fetching media:', error);
      throw error;
    }
  }, []);

  useEffect(() => {
    getMedia().catch((error) => {
      console.error(error);
    });
  }, [getMedia]);

  // Upload media information after the file has been uploaded.
  const postMedia = async (file, inputs, token) => {
    const mediaData = {
      title: inputs.title,
      description: inputs.description,
      filename: file.filename,
      media_type: file.media_type,
      filesize: file.filesize,
    };

    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify(mediaData),
    };

    return await fetchData(`${MEDIA_API}/media`, fetchOptions);
  };

  // Delete a media item.
  const deleteMedia = async (mediaId, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    return await fetchData(`${MEDIA_API}/media/${mediaId}`, fetchOptions);
  };

  // Modify a media item's title and description.
  const modifyMedia = async (mediaId, inputs, token) => {
    const mediaData = {
      title: inputs.title,
      description: inputs.description,
    };

    const fetchOptions = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify(mediaData),
    };

    return await fetchData(`${MEDIA_API}/media/${mediaId}`, fetchOptions);
  };

  return {
    mediaArray,
    postMedia,
    getMedia,
    deleteMedia,
    modifyMedia,
  };
};

/**
 * User API
 */
const useUser = () => {
  const getUserInformation = async (userId) => {
    return await fetchData(`${AUTH_API}/users/${userId}`);
  };

  const getUserByToken = async (token) => {
    const result = await fetchData(`${AUTH_API}/users/token`, {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    });

    return result.user;
  };

  const postRegistration = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    return await fetchData(`${AUTH_API}/users`, fetchOptions);
  };

  return {
    getUserInformation,
    getUserByToken,
    postRegistration,
    postUser: postRegistration,
  };
};

/**
 * Authentication API
 */
const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    return await fetchData(`${AUTH_API}/auth/login`, fetchOptions);
  };

  return postLogin;
};

/**
 * File upload API
 */
const useFile = () => {
  const postFile = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);

    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
      },
      body: formData,
    };

    const fileData = await fetchData(`${UPLOAD_API}/upload`, fetchOptions);

    return {fileData};
  };

  return {postFile};
};

/**
 * Likes API
 */
const useLike = (mediaId) => {
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);

  // Get the total number of likes for a media item.
  const getLikeCountByMediaId = async (id = mediaId) => {
    const result = await fetchData(`${MEDIA_API}/likes/count/${id}`);

    return typeof result === 'number'
      ? result
      : (result.like_count ?? result.count ?? 0);
  };

  // Check whether the logged-in user has liked this media item.
  const getLikeByUser = async (id = mediaId, token) => {
    if (!token) {
      setUserLike(null);
      return null;
    }

    try {
      const result = await fetchData(`${MEDIA_API}/likes/bymedia/user/${id}`, {
        headers: {
          Authorization: 'Bearer ' + token,
        },
      });
      return result;
    } catch {
      return null;
    }
  };

  // Add a like.
  const postLike = async (id = mediaId, token) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({
        media_id: id,
      }),
    };

    return await fetchData(`${MEDIA_API}/likes`, fetchOptions);
  };

  // Remove a like.
  const deleteLike = async (likeId, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    return await fetchData(`${MEDIA_API}/likes/${likeId}`, fetchOptions);
  };

  // Load the count and the current user's like when mediaId changes.
  useEffect(() => {
    if (!mediaId) return;

    const loadLikes = async () => {
      try {
        const count = await getLikeCountByMediaId(mediaId);
        setLikeCount(count);

        const token = localStorage.getItem('token');

        if (token) {
          const like = await getLikeByUser(mediaId, token);
          setUserLike(like);
        } else {
          setUserLike(null);
        }
      } catch (error) {
        console.error('Error loading likes:', error);
      }
    };

    loadLikes();
  }, [mediaId]);

  return {
    likeCount,
    setLikeCount,
    userLike,
    setUserLike,
    postLike,
    deleteLike,
    getLikeCountByMediaId,
    getLikeByUser,
  };
};

export {useMedia, useUser, useAuthentication, useFile, useLike};
