import { useEffect, useState } from "react";
console.log("Gallery Loaded");
function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=20")
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch images");
        }
        return res.json();
      })
      .then(data => {
        setImages(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // ⏳ Loading
  if (loading) return <h2>Loading images...</h2>;

  // ❌ Error
  if (error) return <h2>{error}</h2>;

  // 🖼️ Gallery
  return (
    <div>
      <h2>Image Gallery 🖼️</h2>

      <div style={{
        display: "grid",
       gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "10px"
      }}>
        {images.map(img => (
          <img
            key={img.id}
            src={img.thumbnailUrl}
            alt={img.title}
            style={{ width: "100%" }}
          />
        ))}
      </div>
    </div>
  );
}

export default Gallery;