import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { motion } from "framer-motion";


// 🔥 GANTI DENGAN CONFIG FIREBASE KAMU
const firebaseConfig = {
  apiKey: "AIzaSyCPNnsDFM9VkmR3k_Noz8svKhscI-MuLmA",
  authDomain: "amconnect-364fc.firebaseapp.com",
  projectId: "amconnect-364fc",
  storageBucket: "amconnect-364fc.firebasestorage.app",
  messagingSenderId: "640691060310",
  appId: "1:640691060310:web:161044b014228bc61c85f7",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function Navbar() {
  return (
    <nav className="bg-white shadow-sm p-4 mb-6">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-semibold">IG Share App</h1>
        <div className="flex gap-4 text-sm">
          <Link to="/" className="hover:text-blue-600">Upload</Link>
          <Link to="/view" className="hover:text-blue-600">View Content</Link>
        </div>
      </div>
    </nav>
  );
}

function UploadPage() {
  const [link, setLink] = useState("");

  const handleSubmit = async () => {
    if (!link.includes("instagram.com")) {
      alert("Link bukan Instagram!");
      return;
    }

    await addDoc(collection(db, "posts"), {
      url: link,
      createdAt: new Date(),
    });

    setLink("");
    alert("Berhasil disimpan!");
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-4">Upload Link Instagram</h2>
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Paste link Instagram..."
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSubmit}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Simpan
        </button>
      </div>
    </div>
  );
}

function ViewPage() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, [posts]);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {posts.length === 0 && (
        <p className="text-center text-gray-500">Belum ada postingan.</p>
      )}

      {posts.map((post) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow p-4"
        >
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={post.url}
            data-instgrm-version="14"
          ></blockquote>
        </motion.div>
      ))}

      <script async src="//www.instagram.com/embed.js"></script>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<UploadPage />} />
          <Route path="/view" element={<ViewPage />} />
        </Routes>
      </div>
    </Router>
  );
}
