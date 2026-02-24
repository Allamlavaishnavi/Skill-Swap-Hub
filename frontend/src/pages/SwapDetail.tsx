import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import SwapStatusBadge from "@/components/SwapStatusBadge";
import StarRating from "@/components/StarRating";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface Swap {
  _id: string;
  fromUserId: string;
  toUserId: string;
  offeredSkill: string;
  requestedSkill: string;
  status: string;
  rating?: number;
  review?: string;
}

const SwapDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  const [swap, setSwap] = useState<Swap | null>(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSwap = async () => {
      try {
        const swaps = await api.getMySwaps();
        const found = swaps.find((s: Swap) => s._id === id);
        setSwap(found || null);
      } catch (error) {
        console.error("Failed to load swap", error);
      } finally {
        setLoading(false);
      }
    };

    loadSwap();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!swap) {
    return (
      <div className="container mx-auto px-4 py-8 text-muted-foreground">
        Swap not found.
      </div>
    );
  }

  const handleRate = async () => {
    try {
      await api.rateSwap(swap._id, rating, review);
      toast({ title: "Rating submitted! ⭐" });

      setSwap({
        ...swap,
        rating,
        review,
      });

      setSubmitted(true);
    } catch {
      toast({
        title: "Failed to submit rating",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-lg">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="font-heading flex items-center justify-between">
              Swap Details
              <SwapStatusBadge status={swap.status} />
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Offered Skill</p>
                <p className="font-medium text-accent">
                  {swap.offeredSkill}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">Requested Skill</p>
                <p className="font-medium text-primary">
                  {swap.requestedSkill}
                </p>
              </div>
            </div>

            {swap.rating && (
              <div className="border-t border-border pt-4">
                <p className="text-sm text-muted-foreground mb-1">
                  Rating
                </p>
                <StarRating rating={swap.rating} readonly />
                {swap.review && (
                  <p className="text-sm mt-2 text-muted-foreground italic">
                    "{swap.review}"
                  </p>
                )}
              </div>
            )}

            {swap.status === "completed" &&
              !swap.rating &&
              !submitted && (
                <div className="border-t border-border pt-4 space-y-3">
                  <p className="font-medium text-sm">
                    Rate this swap
                  </p>

                  <StarRating
                    rating={rating}
                    onChange={setRating}
                  />

                  <Textarea
                    value={review}
                    onChange={(e) =>
                      setReview(e.target.value)
                    }
                    placeholder="Write a review..."
                    className="rounded-2xl"
                  />

                  <Button
                    className="rounded-2xl"
                    onClick={handleRate}
                    disabled={rating === 0}
                  >
                    Submit Rating
                  </Button>
                </div>
              )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default SwapDetail;