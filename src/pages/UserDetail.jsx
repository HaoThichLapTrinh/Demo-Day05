import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => {
        if (!mounted) return;
        setUser(res.data);
        setLoading(false);
      })
      .catch(err => {
        if (!mounted) return;
        setError(err.message);
        setLoading(false);
      });
    return () => { mounted = false; };
  }, [id]);

  if (loading) return <p>Đang tải thông tin user...</p>;
  if (error) return <p style={{ color: "red" }}>Lỗi: {error}</p>;
  if (!user) return <p>Không tìm thấy user.</p>;

  return (
    <div>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 12 }}>← Quay lại</button>
      <h2>{user.name}</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company?.name}</p>
      <p><strong>Address:</strong> {user.address?.street}, {user.address?.city}</p>
    </div>
  );
}
