import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Admin.css";

type FormData = {
  prize: string;
  time: number;
  status: string;
  winner: string;
  image: FileList;
};

const Admin = () => {
  const { register, handleSubmit } = useForm<FormData>();
  const navigate = useNavigate();

  const onSubmit = (data: FormData) => {
    try {
      const hours = Number(data.time);
      const endTime = new Date().getTime() + hours * 60 * 60 * 1000;

      let imageUrl = "";

      if (data.image && data.image.length > 0) {
        imageUrl = URL.createObjectURL(data.image[0]);
      }

      const finalData = {
        prize: data.prize,
        time: data.time,
        status: data.status,
        winner: data.winner,
        image: imageUrl,
        endTime,
        createdAt: new Date().getTime(),
      };

      localStorage.setItem("contestData", JSON.stringify(finalData));

      localStorage.removeItem("admin_verified");

      toast.success("Contest created successfully");

      setTimeout(() => {
        navigate("/page1");
      }, 1500);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong ");
    }
  };

  return (
    <div className="admin-container">
      <div className="form-card">
        <h2>Admin Panel</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="form">
          
          <input
            {...register("prize", { required: true })}
            placeholder="Prize Pool"
          />

          <input
            type="number"
            {...register("time", { required: true })}
            placeholder="Time in hours (e.g. 24)"
          />

          <input
            {...register("status", { required: true })}
            placeholder="Status"
          />

          <input
            {...register("winner", { required: true })}
            placeholder="Winner Name"
          />

          <input
            type="file"
            {...register("image")}
            accept="image/*"
          />

          <button type="submit">Create Contest</button>
        </form>
      </div>
    </div>
  );
};

export default Admin;
