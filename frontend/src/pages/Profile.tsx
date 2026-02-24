import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import StarRating from "@/components/StarRating";
import { motion } from "framer-motion";
import { User, Mail, Repeat, Star, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface UserType {
  _id: string;
  name: string;
  email: string;
  rating: number;        // ✅ from backend
  numReviews: number;    // ✅ from backend
  offeredSkills?: string[];
  requestedSkills?: string[];
}

interface Swap {
  _id: string;
  status: string;
}

interface Review {
  _id: string;
  rating: number;
  review: string;
}

const Profile = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const [swaps, setSwaps] = useState<Swap[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const [newOfferedSkill, setNewOfferedSkill] = useState("");
  const [newRequestedSkill, setNewRequestedSkill] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await api.getUser("profile");
        setUser(profile);

        const swapsData = await api.getMySwaps();
        setSwaps(swapsData);

        // Optional: keep reviews list for display
        if (profile._id) {
          const reviewsData = await api.getReviewsForUser(profile._id);
          setReviews(reviewsData);
        }
      } catch (error) {
        console.error("Profile load error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const updateSkills = async (updatedUser: UserType) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/profile`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("skillswap_token")}`,
          },
          body: JSON.stringify({
            offeredSkills: updatedUser.offeredSkills,
            requestedSkills: updatedUser.requestedSkills,
          }),
        }
      );

      const data = await res.json();
      setUser(data);
    } catch (error) {
      console.error("Failed to update skills");
    }
  };

  if (loading)
    return <div className="container mx-auto px-4 py-8">Loading...</div>;

  if (!user) return null;

  const completedSwaps = swaps.filter(
    (s) => s.status === "completed"
  ).length;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        
        {/* PROFILE CARD */}
        <Card className="rounded-2xl mb-8">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-primary" />
            </div>

            <h1 className="font-heading text-2xl font-bold">
              {user.name}
            </h1>

            <p className="text-muted-foreground text-sm flex items-center justify-center gap-1 mt-1">
              <Mail className="w-3.5 h-3.5" /> {user.email}
            </p>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div>
                <Repeat className="w-4 h-4 mx-auto text-primary" />
                <p className="font-bold">{swaps.length}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>

              <div>
                <CheckCircle2 className="w-4 h-4 mx-auto text-green-500" />
                <p className="font-bold">{completedSwaps}</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>

              <div>
                <Star className="w-4 h-4 mx-auto text-yellow-500" />
                <p className="font-bold">
                  {user.rating ? user.rating.toFixed(1) : "0.0"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {user.numReviews || 0} reviews
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* OFFERED SKILLS */}
        <Card className="rounded-2xl mb-6">
          <CardContent className="p-6">
            <h2 className="font-semibold mb-3">Offered Skills</h2>

            <div className="flex flex-wrap gap-2 mb-3">
              {user.offeredSkills?.map((skill, i) => (
                <span
                  key={i}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Add new skill"
                value={newOfferedSkill}
                onChange={(e) => setNewOfferedSkill(e.target.value)}
              />
              <Button
                onClick={() => {
                  if (!newOfferedSkill) return;

                  const updated = {
                    ...user,
                    offeredSkills: [
                      ...(user.offeredSkills || []),
                      newOfferedSkill,
                    ],
                  };

                  updateSkills(updated);
                  setNewOfferedSkill("");
                }}
              >
                Add
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* REQUESTED SKILLS */}
        <Card className="rounded-2xl mb-6">
          <CardContent className="p-6">
            <h2 className="font-semibold mb-3">Requested Skills</h2>

            <div className="flex flex-wrap gap-2 mb-3">
              {user.requestedSkills?.map((skill, i) => (
                <span
                  key={i}
                  className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Add requested skill"
                value={newRequestedSkill}
                onChange={(e) => setNewRequestedSkill(e.target.value)}
              />
              <Button
                onClick={() => {
                  if (!newRequestedSkill) return;

                  const updated = {
                    ...user,
                    requestedSkills: [
                      ...(user.requestedSkills || []),
                      newRequestedSkill,
                    ],
                  };

                  updateSkills(updated);
                  setNewRequestedSkill("");
                }}
              >
                Add
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* REVIEWS */}
        <h2 className="font-heading text-xl font-semibold mb-4">
          Reviews Received
        </h2>

        {reviews.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No reviews yet.
          </p>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <Card key={rev._id} className="rounded-2xl">
                <CardContent className="p-4">
                  <StarRating rating={rev.rating} readonly size={14} />
                  <p className="text-sm text-muted-foreground italic mt-1">
                    "{rev.review}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Profile;