import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useQuestions from "../hooks/useQuestions";
import Timer from "./Timer";
import ProgressRing from "./ProgressRing.jsx";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Exam = () => {
  const { q, loading } = useQuestions();
  const [curr, setCurr] = useState(0);
  const [ans, setAns] = useState({});
  const nav = useNavigate();

  if (loading) return <progress className="progress w-56 mx-auto mt-20"></progress>;

  const select = (idx, opt) => setAns({ ...ans, [q[idx].id]: opt });
  const score = q.reduce((s, que) => (ans[que.id] === que.answer ? s + 1 : s), 0);

  const submit = async () => {
    await addDoc(collection(db, "results"), {
      uid: auth.currentUser?.uid || "anon",
      score,
      total: q.length,
      time: serverTimestamp()
    });
    nav("/result", { state: { score, total: q.length } });
  };

  const percentDone = Math.round(((curr + 1) / q.length) * 100);
  const { text, options } = q[curr];

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Sidebar progress */}
      <aside className="lg:col-span-1 bg-base-100 p-6 rounded-xl shadow hidden lg:block">
        <h2 className="mb-4 font-semibold">Progress</h2>
        <ProgressRing percent={percentDone} />
        <p className="mt-4 text-sm text-center">
          {curr + 1} of {q.length} questions
        </p>
      </aside>

      {/* Main question card */}
      <section className="lg:col-span-2 card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex items-center justify-between">
            <h2 className="card-title">Q{curr + 1}. {text}</h2>
            <Timer duration={q.length * 60} onTimeout={submit} />
          </div>

          <div className="mt-4 space-y-2">
            {options.map((opt) => (
              <label key={opt} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name={`q-${curr}`}
                  className="radio checked:bg-primary"
                  checked={ans[q[curr].id] === opt}
                  onChange={() => select(curr, opt)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>

          {/* Nav buttons */}
          <div className="card-actions justify-between mt-6">
            {curr > 0 ? (
              <button onClick={() => setCurr(curr - 1)} className="btn btn-outline">
                <ChevronLeft size={18} /> Prev
              </button>
            ) : <span />}

            {curr < q.length - 1 ? (
              <button onClick={() => setCurr(curr + 1)} className="btn btn-primary">
                Next <ChevronRight size={18} />
              </button>
            ) : (
              <button onClick={submit} className="btn btn-success">
                Finish Exam
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Exam;