// import { useEffect, useState } from "react";
// import ky from "ky";

// function Home() {
//   const [books, setBooks] = useState<any[]>([]);
//   const [query, setQuery] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const fetchBooks = async () => {
//     if (!query.trim()) return;
//     setLoading(true);
//     setError("");
//     try {
//       const response: any = await ky
//         .get(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`)
//         .json();

//       if (response.docs?.length > 0) {
//         setBooks(response.docs);
//       } else {
//         setBooks([]);
//         setError("No books found. Try another search!");
//       }
//     } catch (err) {
//       console.error("Error fetching books:", err);
//       setError("Failed to fetch books. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Optional: load default books on first render
//   useEffect(() => {
//     setQuery("harry potter");
//   }, []);

//   return (
//     <div className="p-4">
//       <h1 className="text-2xl font-bold mb-4">Book Finder</h1>

//       <div className="flex space-x-2 mb-4">
//         <input
//           type="text"
//           placeholder="Search for books..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           className="border p-2 rounded w-full"
//         />
//         <button
//           onClick={fetchBooks}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Search
//         </button>
//       </div>

//       {loading && <p>Loading...</p>}
//       {error && <p className="text-red-600">{error}</p>}

//       <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {books.map((book, idx) => (
//           <li key={idx} className="border p-4 rounded shadow">
//             {book.cover_i ? (
//               <img
//                 src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
//                 alt={book.title}
//                 className="mb-2 w-full h-64 object-cover rounded"
//               />
//             ) : (
//               <div className="mb-2 w-full h-64 flex items-center justify-center bg-gray-200 text-gray-500 rounded">
//                 No Cover
//               </div>
//             )}
//             <strong>{book.title}</strong>
//             <p className="text-sm text-gray-700">
//               {book.author_name ? `by ${book.author_name.join(", ")}` : "Unknown Author"}
//             </p>
//             {book.first_publish_year && (
//               <p className="text-xs text-gray-500">First Published: {book.first_publish_year}</p>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Home;


import { useEffect, useState } from "react";
import ky from "ky";

function Home() {
  const [books, setBooks] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBooks = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response: any = await ky
        .get(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`)
        .json();

      if (response.docs?.length > 0) {
        setBooks(response.docs);
      } else {
        setBooks([]);
        setError("No books found. Try another search!");
      }
    } catch (err) {
      console.error("Error fetching books:", err);
      setError("Failed to fetch books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Load default books on first render
  useEffect(() => {
    setQuery("harry potter");
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Book Finder</h1>

      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          placeholder="Search for books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={fetchBooks}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map((book, idx) => {
          const workKey = book.key; // e.g. "/works/OL82563W"
          const bookUrl = `https://openlibrary.org${workKey}`;

          return (
            <li
              key={idx}
              className="border p-4 rounded shadow cursor-pointer hover:shadow-lg transition"
              onClick={() => window.open(bookUrl, "_blank")}
            >
              {book.cover_i ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title}
                  className="mb-2 w-full h-64 object-cover rounded"
                />
              ) : (
                <div className="mb-2 w-full h-64 flex items-center justify-center bg-gray-200 text-gray-500 rounded">
                  No Cover
                </div>
              )}
              <strong>{book.title}</strong>
              <p className="text-sm text-gray-700">
                {book.author_name ? `by ${book.author_name.join(", ")}` : "Unknown Author"}
              </p>
              {book.first_publish_year && (
                <p className="text-xs text-gray-500">
                  First Published: {book.first_publish_year}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Home;
