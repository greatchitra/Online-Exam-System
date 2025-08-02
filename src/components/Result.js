import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Trophy } from "lucide-react";

const Result = () => {
  const { state } = useLocation();
  if (!state)
    return (
      <div className="text-center mt-20">
        <p className="mb-4">No result found.</p>
        <Link to="/" className="link link-primary">
          Go Home
        </Link>
      </div>
    );

  const pct = Math.round((state.score / state.total) * 100);

  return (
    <section className="h-screen flex flex-col items-center justify-center gap-6">
      <div className="text-center">
        <Trophy size={48} className="text-yellow-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold">Your Score</h1>
        <p className="mt-3 text-lg">
          <span className="font-semibold text-primary">{state.score}</span> / {state.total} ({pct}%)
        </p>
      </div>
      <Link to="/" className="btn btn-outline">
        Take Another Exam
      </Link>
    </section>
  );
};

export default Result;