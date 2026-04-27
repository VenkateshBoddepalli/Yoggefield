import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import "./UploadVideo.css";

type FormData = {
  name: string;
  email: string;
  category: string;
  file: FileList;
};

const UploadVideo = () => {
  const [showModal, setShowModal] = useState(false);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [hover, setHover] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    setValue("file", acceptedFiles as any);
    setFilePreview(URL.createObjectURL(file));
  };
  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  const onSubmit = (data: FormData) => {
    if (!data.file || data.file.length === 0) {
      toast.error("Please upload a file");
      return;
    }

    toast.success("Video Upload successfully");
    console.log(data);
    reset();
    setFilePreview(null);
    setShowModal(false);
  };

  return (
    <div>
      <AddCircleIcon
        onClick={() => setShowModal(true)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className={hover ? "fab-icon hover" : "fab-icon"}
      />

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Upload Submission</h3>

            <form onSubmit={handleSubmit(onSubmit)}>

              {/* Name  */}
              <input
                placeholder="Name"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && <p className="error">{errors.name.message}</p>}

              {/* Email  */}
              <input
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email",
                  },
                })}
              />
              {errors.email && <p className="error">{errors.email.message}</p>}

               {/* Dropdown  */}
              <select
                {...register("category", { required: "Select category" })}
              >
                <option value="">Select Category</option>
                <option value="action">Action</option>
                <option value="drama">Drama</option>
                <option value="love">Love & Romantic</option>
                <option value="funny">Funny</option>
              </select>
              {errors.category && (
                <p className="error">{errors.category.message}</p>
              )}

              {/* Drag & Drop  */}
              <div {...getRootProps()} className="dropzone">
                <input {...getInputProps()} />
                <p>Drag & Drop or Click to Upload</p>
              </div>

              {/* Preview  */}
              {filePreview && (
                <div className="preview">
                  <video src={filePreview} controls />
                </div>
              )}
              
              {/* Submit */}
              <button type="submit">Submit</button>
            </form>

            <button className="close-btn" onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default UploadVideo;
