/*import { useEffect,useState } from "react";
import { getFiles, deleteFile } from "../api/api";
import FileCard from "../components/FileCard";
import Navbar from "../components/Navbar";

export default function Dashboard(){

  const [files,setFiles]=useState([]);

  useEffect(()=>{
    fetchFiles();
  },[])

  const fetchFiles=async()=>{
    const res = await getFiles();
    setFiles(res.data);
  }

  const handleDelete=async(id)=>{
    await deleteFile(id);
    fetchFiles();
  }

  return (
    <div>
      <Navbar/>

      <div className="p-10 grid grid-cols-4 gap-6">

        {files.map(file=>(
          <FileCard key={file.id} file={file} onDelete={handleDelete}/>
        ))}

      </div>

    </div>
  )
}*/

import { useEffect, useState } from "react";
import { getFilesMock, deleteFileMock, getStorageUsageMock } from "../api/mockApi";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [files, setFiles] = useState([]);
  const [usage, setUsage] = useState({ used: 0, total: 1024 * 1024 * 1024 }); // 1 GB default

  useEffect(() => {
    fetchFiles();
    fetchUsage();
  }, []);

  const fetchFiles = async () => {
    const res = await getFilesMock();
    setFiles(res);
  };

  const fetchUsage = async () => {
    const res = await getStorageUsageMock();
    setUsage(res);
  };

  const handleDelete = async (id) => {
    await deleteFileMock(id);
    fetchFiles();
    fetchUsage();
  };

  const usagePercent = Math.round((usage.used / usage.total) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto py-10 px-6">
        {/* Storage usage bar */}
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-700 mb-2">Storage Usage</h2>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="h-4 bg-gradient-to-r from-purple-400 to-pink-400 transition-all"
              style={{ width: `${usagePercent}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            {Math.round(usage.used / (1024 * 1024))} MB of 1024 MB used
          </p>
        </div>

        {/* Files grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {files.map((file, index) => (
            <div
              key={file.id}
              className="bg-gradient-to-br from-purple-200 to-pink-200 p-6 rounded-3xl shadow-lg hover:scale-105 transform transition-all duration-300 cursor-pointer relative"
            >
              <div className="flex flex-col items-start">
                <h2 className="text-lg font-medium text-white mb-2 truncate">{file.name}</h2>
                <p className="text-sm text-white/80">{Math.round(file.size / (1024 * 1024))} MB</p>
              </div>
              <button
                onClick={() => handleDelete(file.id)}
                className="absolute top-3 right-3 bg-white/30 hover:bg-white/50 text-white px-3 py-1 rounded-full text-sm transition"
              >
                Delete
              </button>
              <span className="absolute bottom-3 right-3 text-white/70 text-xs">
                {file.shared ? "Shared" : "Private"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
