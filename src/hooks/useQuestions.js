import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { questions as local } from "../data/questions"; // fallback

// Custom hook ⇒ returns { q, loading }
export default function useQuestions() {
  const [q, setQ]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQ() {
      try {
        const snap = await getDocs(collection(db, "questions"));
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setQ(list.length ? list : local); // fallback to local array
      } catch (err) {
        console.error("Firestore error → using local", err);
        setQ(local);
      } finally {
        setLoading(false);
      }
    }
    fetchQ();
  }, []);

  return { q, loading };
}