import { useDropzone } from "react-dropzone";

export default function UploadBox({onFiles}){

  const {getRootProps,getInputProps} = useDropzone({
    onDrop: acceptedFiles => onFiles(acceptedFiles)
  });

  return (
    <div {...getRootProps()} className="border-2 border-dashed p-20 text-center rounded-xl bg-white">
      <input {...getInputProps()} />
      <p>Drag & Drop files here</p>
      <p className="text-sm text-gray-500">or click to upload</p>
    </div>
  )
}
