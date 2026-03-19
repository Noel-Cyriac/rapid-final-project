export default function FileCard({file,onDelete}){
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <p className="font-semibold">{file.name}</p>
      <div className="flex gap-4 mt-4">
        <a href={file.downloadUrl} className="text-blue-500">Download</a>
        <button onClick={()=>onDelete(file.id)} className="text-red-500">Delete</button>
      </div>
    </div>
  )
}
