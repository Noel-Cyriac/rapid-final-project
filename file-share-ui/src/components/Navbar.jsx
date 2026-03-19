import { Link } from "react-router-dom";

export default function Navbar(){
  return (
    <div className="flex justify-between p-6 bg-white shadow">
      <Link to="/" className="font-bold text-xl">CloudShare</Link>
      <div className="flex gap-6">
        <Link to="/dashboard">Files</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/shared">Shared</Link>
      </div>
    </div>
  )
}
