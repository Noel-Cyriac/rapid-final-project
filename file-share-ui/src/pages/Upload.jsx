/*import { useState } from "react";
import UploadBox from "../components/UploadBox";
import { uploadFiles } from "../api/api";
import Navbar from "../components/Navbar";

export default function Upload(){

  const [files,setFiles]=useState([]);

  const handleUpload = async()=>{

    const formData = new FormData();

    files.forEach(file=>{
      formData.append("files",file);
    })

    await uploadFiles(formData);

    alert("Uploaded!");
  }

  return (
    <div>
      <Navbar/>

      <div className="p-10">

        <UploadBox onFiles={setFiles}/>

        <button
        onClick={handleUpload}
        className="mt-6 bg-blue-500 text-white px-6 py-2 rounded"
        >Upload</button>

      </div>

    </div>
  )
}*/

import { useState } from "react";
import UploadBox from "../components/UploadBox";
import { uploadFilesMock } from "../api/mockApi";
import Navbar from "../components/Navbar";

export default function Upload() {
  const [files, setFiles] = useState([]);

  const handleUpload = async () => {
    await uploadFilesMock(files);
    alert("Uploaded (mock)!");
  };

  return (
    <div>
      <Navbar />
      <div className="p-10">
        <UploadBox onFiles={setFiles} />
        <button
          onClick={handleUpload}
          className="mt-6 bg-blue-500 text-white px-6 py-2 rounded"
        >
          Upload
        </button>
      </div>
    </div>
  );
}
