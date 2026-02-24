import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SwapStatusBadge from "@/components/SwapStatusBadge";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface Swap {
  _id: string;
  offeredSkill: string;
  requestedSkill: string;
  status: string;
  rating?: number;
  toUser: {
    _id: string;
    name: string;
    email: string;
  };
}

const SentSwaps = () => {
  const { toast } = useToast();
  const [swaps, setSwaps] = useState<Swap[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch sent swaps from backend
  useEffect(() => {
    const fetchSwaps = async () => {
      try {
        const data = await api.getSentSwaps();
        setSwaps(data);
      } catch (error) {
        console.error("Failed to load sent swaps");
      } finally {
        setLoading(false);
      }
    };

    fetchSwaps();
  }, []);

  const refreshSwaps = async () => {
    const updated = await api.getSentSwaps();
    setSwaps(updated);
  };

  const handleCancel = async (id: string) => {
    try {
      await api.cancelSwap(id);
      toast({ title: "Swap cancelled." });
      refreshSwaps();
    } catch {
      toast({ title: "Failed to cancel swap", variant: "destructive" });
    }
  };

  const handleComplete = async (id: string) => {
    try {
      await api.completeSwap(id);
      toast({ title: "Swap marked as complete! 🎉" });
      refreshSwaps();
    } catch {
      toast({ title: "Failed to complete swap", variant: "destructive" });
    }
  };

  if (loading) {
    return <p className="p-8">Loading...</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-heading text-2xl font-bold mb-6"
      >
        Sent Swap Requests
      </motion.h1>

      {swaps.length === 0 ? (
        <p className="text-muted-foreground">No sent swaps yet.</p>
      ) : (
        <div className="space-y-4">
          {swaps.map((swap, i) => (
            <motion.div
              key={swap._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="rounded-2xl">
                <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                  <div className="space-y-1">
                    <p className="font-medium">
                      To: {swap.toUser?.name || "Unknown"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Offering{" "}
                      <span className="text-accent font-medium">
                        {swap.offeredSkill}
                      </span>{" "}
                      for{" "}
                      <span className="text-primary font-medium">
                        {swap.requestedSkill}
                      </span>
                    </p>
                    <SwapStatusBadge status={swap.status} />
                  </div>

                  <div className="flex gap-2">
                    {swap.status === "pending" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-2xl"
                        onClick={() => handleCancel(swap._id)}
                      >
                        Cancel
                      </Button>
                    )}

                    {swap.status === "accepted" && (
                      <Button
                        size="sm"
                        className="rounded-2xl"
                        onClick={() => handleComplete(swap._id)}
                      >
                        Complete
                      </Button>
                    )}

                    {swap.status === "completed" && !swap.rating && (
                      <Link to={`/swaps/${swap._id}`}>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="rounded-2xl"
                        >
                          Rate
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SentSwaps;