import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface User {
  _id: string;
  name: string;
  email: string;
}

const CreateSwap = () => {
  const { user } = useAuth();
  const { id } = useParams(); // ✅ Get user ID from URL
  const navigate = useNavigate();
  const { toast } = useToast();

  const [users, setUsers] = useState<User[]>([]);
  const [toUserId, setToUserId] = useState("");
  const [offeredSkill, setOfferedSkill] = useState("");
  const [requestedSkill, setRequestedSkill] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await api.getUsers();
        setUsers(data);

        // ✅ If coming from PublicProfile, auto select that user
        if (id) {
          setToUserId(id);
        }
      } catch (error) {
        console.error("Failed to load users");
      }
    };

    fetchUsers();
  }, [id]);

  const otherUsers = users.filter((u) => u._id !== user?._id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!toUserId) {
      toast({
        title: "Please select a user",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      await api.createSwap({
        toUser: toUserId,
        offeredSkill,
        requestedSkill,
      });

      toast({ title: "Swap request sent! 🎉" });
      navigate("/swaps/sent");
    } catch (error) {
      toast({
        title: "Failed to create swap",
        description: "Something went wrong.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-lg">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="font-heading">Create a Swap</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Select User */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Swap With
                </label>
                <Select value={toUserId} onValueChange={setToUserId}>
                  <SelectTrigger className="rounded-2xl">
                    <SelectValue placeholder="Select a user" />
                  </SelectTrigger>
                  <SelectContent>
                    {otherUsers.map((u) => (
                      <SelectItem key={u._id} value={u._id}>
                        {u.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Offered Skill */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Skill You're Offering
                </label>
                <Input
                  value={offeredSkill}
                  onChange={(e) => setOfferedSkill(e.target.value)}
                  className="rounded-2xl"
                  placeholder="e.g., React Development"
                  required
                />
              </div>

              {/* Requested Skill */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Skill You Want
                </label>
                <Input
                  value={requestedSkill}
                  onChange={(e) => setRequestedSkill(e.target.value)}
                  className="rounded-2xl"
                  placeholder="e.g., Graphic Design"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-2xl"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Swap Request"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default CreateSwap;