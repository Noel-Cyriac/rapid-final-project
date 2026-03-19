import { useParams } from "react-router-dom";

export default function PublicShare(){

  const {token}=useParams();

  return (
    <div className="flex items-center justify-center min-h-screen">

      <div className="bg-white p-10 rounded-xl shadow text-center">

        <h1 className="text-2xl">Shared File</h1>

        <p className="mt-4">Token: {token}</p>

        <button className="mt-6 bg-blue-500 text-white px-6 py-2 rounded">
          Download
        </button>

      </div>

    </div>
  )
}
