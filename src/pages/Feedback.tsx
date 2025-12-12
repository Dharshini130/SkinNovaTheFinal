import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, Send, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (rating === 0) {
    toast({
      title: "Rating required",
      description: "Please select a star rating before submitting",
      variant: "destructive",
    });
    return;
  }

  setIsSubmitting(true);

  try {
    // Real backend API call
    const res = await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comment }),
    });

    if (!res.ok) {
      throw new Error("Failed to submit feedback");
    }

    setIsSubmitted(true);

    toast({
      title: "Thank you for your feedback!",
      description: "Your input helps us improve SkinNova",
    });

  } catch (error) {
    toast({
      title: "Submission failed",
      description: "Please try again later",
      variant: "destructive",
    });
  } finally {
    setIsSubmitting(false);
  }
};


  if (isSubmitted) {
    return (
      <div className="min-h-screen py-12 px-4 flex items-center justify-center">
        <div className="container mx-auto max-w-2xl">
          <Card className="p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent/50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-accent-foreground" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Your feedback has been successfully submitted. We appreciate you taking the time to help us improve SkinNova.
            </p>
            <Button
              onClick={() => setIsSubmitted(false)}
              variant="outline"
            >
              Submit Another Feedback
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Share Your Feedback</h1>
          <p className="text-muted-foreground text-lg">
            Help us improve SkinNova by sharing your experience
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Star Rating */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">
                How would you rate your experience?
              </Label>
              <div className="flex justify-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={cn(
                        "h-12 w-12 transition-colors",
                        (hoveredRating || rating) >= star
                          ? "fill-warning text-warning"
                          : "text-muted stroke-muted-foreground"
                      )}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-center text-sm text-muted-foreground">
                  {rating === 5 && "Excellent! We're thrilled you loved it!"}
                  {rating === 4 && "Great! Thanks for your positive feedback!"}
                  {rating === 3 && "Good! We'll keep working to improve."}
                  {rating === 2 && "We appreciate your honesty. We'll do better."}
                  {rating === 1 && "We're sorry to hear that. Please tell us more."}
                </p>
              )}
            </div>

            {/* Comment */}
            <div>
              <Label htmlFor="comment" className="text-lg font-semibold mb-4 block">
                Tell us more (Optional)
              </Label>
              <Textarea
                id="comment"
                placeholder="Share your thoughts, suggestions, or report any issues you encountered..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-32 resize-none"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Your detailed feedback helps us understand what we're doing well and where we can improve.
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting || rating === 0}
              className="w-full bg-accent hover:bg-accent/90 text-white h-12 text-lg"
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Submit Feedback
                </>
              )}
            </Button>
          </form>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Your privacy matters. Feedback is anonymous and used solely for improving SkinNova.
          </p>
        </div>
      </div>
    </div>
  );
}
