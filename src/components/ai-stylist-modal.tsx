
"use client";

import { useState } from "react";
import { Sparkles, Upload, Loader2, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { recommendJewelryForOutfit, AISparkleStylistOutfitRecommendationOutput } from "@/ai/flows/ai-sparkle-stylist-outfit-recommendation";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export function AISparkleStylistModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<AISparkleStylistOutfitRecommendationOutput | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConsult = async () => {
    if (!preview || !description) {
      toast({
        variant: "destructive",
        title: "Missing details",
        description: "Please provide both an outfit photo and a description.",
      });
      return;
    }

    setLoading(true);
    try {
      const output = await recommendJewelryForOutfit({
        photoDataUri: preview,
        outfitDescription: description,
      });
      setResult(output);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Stylist is busy",
        description: "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setPreview(null);
    setDescription("");
    setResult(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) reset(); }}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 border-primary/50 text-primary hover:bg-primary hover:text-background group">
          <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
          <span className="hidden sm:inline">AI Stylist</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-background border-border/50 max-w-2xl sm:p-8">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <DialogTitle className="font-headline text-2xl uppercase tracking-widest text-primary">
              AI Sparkle Stylist
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground italic">
            Upload your outfit and let our AI curate the perfect artificial jewelry pairing.
          </DialogDescription>
        </DialogHeader>

        {!result ? (
          <div className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="photo" className="text-xs uppercase tracking-widest opacity-70">Outfit Photo</Label>
              <div className="relative border-2 border-dashed border-border/50 rounded-lg h-48 flex flex-col items-center justify-center hover:border-primary/50 transition-colors bg-secondary/20">
                {preview ? (
                  <img src={preview} alt="Outfit" className="w-full h-full object-contain rounded-lg p-2" />
                ) : (
                  <div className="flex flex-col items-center gap-2 opacity-50">
                    <Camera className="w-8 h-8" />
                    <span className="text-sm">Click to upload outfit</span>
                  </div>
                )}
                <Input
                  id="photo"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="desc" className="text-xs uppercase tracking-widest opacity-70">Outfit Context</Label>
              <Textarea
                id="desc"
                placeholder="Describe your outfit (e.g. Deep neck red silk saree, casual white linen dress...)"
                className="bg-secondary/20 border-border/50 min-h-[100px]"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <Button
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold tracking-widest py-6"
              onClick={handleConsult}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ANALYZING OUTFIT...
                </>
              ) : (
                "GET RECOMMENDATIONS"
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-6 mt-4 animate-in fade-in slide-in-from-bottom-4">
            <h3 className="font-headline text-lg border-b border-border/30 pb-2">Stylist Recommendations</h3>
            <div className="space-y-4">
              {result.recommendations.map((rec, i) => (
                <div key={i} className="bg-secondary/20 p-4 rounded border border-border/30 hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="border-primary text-primary">Option {i + 1}</Badge>
                    <h4 className="font-bold text-primary">{rec.jewelryName}</h4>
                  </div>
                  <p className="text-sm opacity-80 leading-relaxed italic">"{rec.reason}"</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full border-border/50" onClick={() => setResult(null)}>
              Try another outfit
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
