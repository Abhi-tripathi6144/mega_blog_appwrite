import React from "react";
import { Link } from "react-router-dom";
import appWriteService from "../appwrite/config";

function Postcard({ $id, title, featuredimage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-gray-100 rounded-xl p-4 hover:scale-105 transition-transform duration-300 hover:border-3 rounded-2xl">
        <div className="w-full justify-center mb-4">
          <img
            // THE FIX: Check if the image exists. If yes, get the .href. If no, show a placeholder!
            src={
              featuredimage 
                ? appWriteService.getFilePreview(featuredimage).href 
                : "https://via.placeholder.com/400x200?text=No+Image"
            }
            alt={title}
            className="rounded-xl w-full object-cover h-48" 
          />
        </div>
        <h2 className="text-xl font-bold">
            {title}
        </h2>
      </div>
    </Link>
  );
}

export default Postcard;