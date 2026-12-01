import {useState} from 'react';
import {useNavigate} from 'react-router';
import useForm from '../hooks/formHooks';
import {useFile, useMedia} from '../hooks/apiHooks';

const Upload = () => {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const initValues = {
    title: '',
    description: '',
  };

  const {postFile} = useFile();
  const {postMedia} = useMedia();

  const doUpload = async (formData) => {
    const token = localStorage.getItem('token');

    try {
      const fileResponse = await postFile(file, token);
      console.log('APIVASTAUS koko', fileResponse);
      console.log('APIVASTAUS data', fileResponse.fileData.data);

      const mediaResponse = await postMedia(
        fileResponse.fileData.data,
        formData,
        token,
      );
      console.log(mediaResponse);

      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      setFile(evt.target.files[0]);
    }
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(
    doUpload,
    initValues,
  );

  return (
    <section className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Upload Media</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="title" className="font-semibold">
            Title
          </label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
            className="border border-gray-300 rounded-lg p-3"
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="description" className="font-semibold">
            Description
          </label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
            className="border border-gray-300 rounded-lg p-3"
          />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="file" className="font-semibold">
            File
          </label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
            className="border border-gray-300 rounded-lg p-3"
          />
        </div>

        <img
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
          className="w-48 h-48 object-cover rounded-lg mx-auto"
        />

        <button
          type="submit"
          disabled={!file || inputs.title.length <= 3}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold p-3 rounded-lg"
        >
          Upload
        </button>
      </form>
    </section>
  );
};

export default Upload;
