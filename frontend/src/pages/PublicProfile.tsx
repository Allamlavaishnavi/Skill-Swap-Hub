import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "@/services/api";

interface UserType {
  _id: string;
  name: string;
  email: string;
  bio?: string;
  offeredSkills?: string[];
  requestedSkills?: string[];
}

const PublicProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!id) return;

        const userData = await api.getUser(id);
        setUser(userData);
      } catch (error) {
        console.error("Failed to load user", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleSendRequest = () => {
    if (!user) return;
    navigate(`/create-swap/${user._id}`);
  };

  if (loading) {
    return <div className="container mx-auto p-6">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="container mx-auto p-6">
        User not found
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-xl">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p className="text-muted-foreground">{user.email}</p>

      {user.bio && (
        <div className="mt-4">
          <h2 className="font-semibold">Bio:</h2>
          <p>{user.bio}</p>
        </div>
      )}

      {/* Offered Skills */}
      <div className="mt-4">
        <h2 className="font-semibold">Offers:</h2>
        {user.offeredSkills && user.offeredSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-2">
            {user.offeredSkills.map((skill, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No offered skills</p>
        )}
      </div>

      {/* Requested Skills */}
      <div className="mt-4">
        <h2 className="font-semibold">Wants to Learn:</h2>
        {user.requestedSkills && user.requestedSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-2">
            {user.requestedSkills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No requested skills</p>
        )}
      </div>

      <button
        className="mt-6 bg-primary text-white px-4 py-2 rounded hover:opacity-90 transition"
        onClick={handleSendRequest}
      >
        Send Swap Request
      </button>
    </div>
  );
};

export default PublicProfile;