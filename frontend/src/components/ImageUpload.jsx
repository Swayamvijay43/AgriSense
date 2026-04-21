import { ImagePlus, UploadCloud } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const ImageUpload = ({ onFileSelect, preview, error }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/jpeg': [],
      'image/png': [],
      'image/webp': []
    },
    maxSize: 5 * 1024 * 1024,
    multiple: false,
    onDropAccepted: (files) => onFileSelect(files[0]),
    onDropRejected: () => onFileSelect(null, 'Please upload a JPG, PNG, or WEBP image up to 5MB.')
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`rounded-[28px] border-2 border-dashed p-8 text-center transition ${
          isDragActive
            ? 'border-primary-600 bg-primary-50'
            : 'border-primary-200 bg-white/70 hover:border-primary-400'
        }`}
      >
        <input {...getInputProps()} />
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
          {isDragActive ? <UploadCloud className="h-7 w-7" /> : <ImagePlus className="h-7 w-7" />}
        </div>
        <p className="mt-4 text-base font-semibold text-slate-900">Drag and drop a plant image here</p>
        <p className="mt-2 text-sm text-slate-600">or click to upload JPG, PNG, or WEBP up to 5MB</p>
      </div>
      {preview && (
        <img src={preview} alt="Selected crop" className="mt-4 h-56 w-full rounded-[24px] object-cover" />
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default ImageUpload;
