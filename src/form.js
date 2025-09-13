import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./fire"; // Make sure fire.js is correctly configured
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Form() {
  const [title, setTitle] = useState("");
  const [des, setDes] = useState("");
  const [loader, setLoader] = useState(false);

  const HandlePost = async (e) => {
    e.preventDefault();
    setLoader(true);

    if (!title.trim() || !des.trim()) {
      toast.error("Please fill out all fields");
      setLoader(false);
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "users"), {
        title: title,
        description: des,
        createdAt: new Date().toISOString(), // optional timestamp
      });

      if (docRef.id) {
        toast.success("✅ Post created successfully!");
        setTitle("");
        setDes("");
      }
    } catch (err) {
      console.error("Error adding document:", err);
      toast.error("Error: " + err.message);
    } finally {
      setLoader(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="w-full max-w-xs mx-auto mt-10">
        <form
          onSubmit={HandlePost}
          className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        >
          <input
            type="text"
            value={title}
            className="shadow mb-4 appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            value={des}
            className="shadow mb-4 appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Description"
            onChange={(e) => setDes(e.target.value)}
          />
          <button
            type="submit"
            disabled={loader}
            className={`${
              loader ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-700"
            } text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline`}
          >
            {loader ? "Loading..." : "Submit"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs">
          &copy;2025 Acme Corp. All rights reserved.
        </p>
      </div>
    </>
  );
}

export default Form;
