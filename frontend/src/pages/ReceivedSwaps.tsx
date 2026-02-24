import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SwapStatusBadge from "@/components/SwapStatusBadge";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface Swap {
  _id: string;
  offeredSkill: string;
  requestedSkill: string;
  status: string;
  fromUser: {
    _id: string;
    name: string;
    email: string;
  };
}

const ReceivedSwaps = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [swaps, setSwaps] = useState<Swap[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch received swaps from backend
  useEffect(() => {
    const fetchSwaps = async () => {
      try {
        const data = await api.getReceivedSwaps();
        setSwaps(data);
      } catch (error) {
        console.error("Failed to load received swaps");
      } finally {
        setLoading(false);
      }
    };

    fetchSwaps();
  }, []);

  const handleAction = async (id: string, action: "accept" | "reject") => {
    try {
      if (action === "accept") {
        await api.acceptSwap(id);
        toast({ title: "Swap accepted! 🎉" });
      } else {
        await api.rejectSwap(id);
        toast({ title: "Swap rejected." });
      }

      // Refresh swaps after action
      const updated = await api.getReceivedSwaps();
      setSwaps(updated);
    } catch (error) {
      toast({
        title: "Action failed",
        variant: "destructive",
      });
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
        Received Swap Requests
      </motion.h1>

      {swaps.length === 0 ? (
        <p className="text-muted-foreground">No received swaps yet.</p>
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
                      From: {swap.fromUser?.name || "Unknown"}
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

                  {swap.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="rounded-2xl"
                        onClick={() => handleAction(swap._id, "accept")}
                      >
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-2xl"
                        onClick={() => handleAction(swap._id, "reject")}
                      >
                        Reject
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReceivedSwaps;