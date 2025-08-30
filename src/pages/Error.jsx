import React from "react";
import errorpage from "../assets/1_YWUpnY_zNbSfK62GSJIBbw.png";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div>
      <div className="mx-auto flex flex-col items-center gap-6">
        <img src={errorpage} alt="" />
        <h1 className="text-5xl font-extrabold">PAGE NOT FOUND</h1>
        <Link
          to="/"
          className="font-medium border border-blue-600 bg-blue-200 rounded-3xl px-3 py-1.5"
        >
          GO HOME
        </Link>
      </div>
    </div>
  );
};

export default Error;
