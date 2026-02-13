"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Share2 } from "lucide-react";
import { Logo } from "@/components/logo";

export default function SharePage() {
  const [shareMessage, setShareMessage] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const email = localStorage.getItem("transformedEmail") || "";
    const password = localStorage.getItem("transformedPassword") || "";

    const message = `Good luck mister the amazing bullshit sometimes it is happy to have 300 dollars for charity and abusing bullying mothers of the united state of lalarika and ( ${email} ) and for that ( ${password} ) do it broo and go to the link www.ooredoo.com happy lovers day and wish you hapiness`;
    setShareMessage(message);

    toast({
      variant: "destructive",
      title: "1 issue",
    });
  }, [toast]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Coins Booster",
          text: shareMessage,
        });
      } catch (error: any) {
        // Not an actual error if user cancels share.
        if (error.name !== "AbortError" && error.name !== "NotAllowedError") {
          console.error("Error sharing:", error);
          toast({
            variant: "destructive",
            title: "Failed to share",
            description: "Could not open share dialog.",
          });
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareMessage);
        toast({
          title: "Copied to clipboard!",
          description: "Share message is ready to be pasted.",
        });
      } catch (error) {
        console.error("Error copying to clipboard:", error);
        toast({
          variant: "destructive",
          title: "Failed to copy",
          description: "Could not copy the message to clipboard.",
        });
      }
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-4">
            <Logo className="h-16 w-16 text-secondary" />
          </div>
          <CardTitle className="font-headline text-3xl text-gold">
            One Last Step!
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            To activate your booster, share this with 3 friends.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6">
            <p className="rounded-md border bg-card p-4 text-left text-sm text-muted-foreground">
              {shareMessage || "Loading message..."}
            </p>
            <div className="flex items-center gap-4">
              <Button size="lg" onClick={handleShare} disabled={!shareMessage}>
                <Share2 className="mr-2 h-5 w-5" />
                Share Now
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/">Go to Main Page</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
