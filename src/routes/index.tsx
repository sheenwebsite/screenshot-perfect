import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { MusicToggle } from "@/components/wedding/MusicToggle";
import { OpeningScene } from "@/components/wedding/OpeningScene";
import { WeddingInvitation } from "@/components/wedding/WeddingInvitation";

const title = "Rohan & Vaishnavi | Wedding Reception · 18 December 2026";
const description =
  "Join Rohan and Vaishnavi for their wedding reception on 18 December 2026 at Majestic Avenue, Belagavi. View the invitation, directions, countdown, and RSVP.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [entered, setEntered] = useState(false);

  function enterWedding() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setEntered(true);
  }

  return (
    <div className="min-h-screen bg-background">
      <MusicToggle />
      <AnimatePresence mode="wait">
        {entered ? (
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65 }}
          >
            <WeddingInvitation />
          </motion.div>
        ) : (
          <OpeningScene key="opening" onEnter={enterWedding} />
        )}
      </AnimatePresence>
    </div>
  );
}
