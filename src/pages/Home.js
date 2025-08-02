import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <section className="hero min-h-[70vh] bg-gradient-to-br from-primary via-secondary to-accent rounded-xl shadow-xl">
    <div className="hero-overlay bg-opacity-60 rounded-xl" />
    <div className="hero-content text-center text-neutral-content">
      <div className="max-w-md">
        <h1 className="mb-5 text-5xl font-bold">Welcome to ExamPro</h1>
        <p className="mb-5 text-lg">
          Take quick multiple‑choice exams, auto‑evaluated in real time.
        </p>
        <Link to="/exam" className="btn btn-wide btn-primary shadow-lg">
          Start Exam
        </Link>
      </div>
    </div>
  </section>
);

export default Home;