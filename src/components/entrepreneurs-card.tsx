import { MapPin, MessageCircle, Star } from "lucide-react";
import { motion } from "framer-motion";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { ENTREPRENEUR } from "@/data/entrepreneurs";

interface EntrepreneurCardProps {
  data: ENTREPRENEUR;
  index?: number;
}

export function EntrepreneurCard({ data, index = 0 }: EntrepreneurCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className="h-full"
    >
      <Card className="overflow-hidden group h-full flex flex-col bg-card border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-300">
        {/* Cover Image Area */}
        <div className="relative h-40 overflow-hidden bg-muted">
          <img
            src={data.image}
            alt={data.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

          {data.isFeatured && (
            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground border-none shadow-md font-medium tracking-wide">
              <Star className="w-3.5 h-3.5 mr-1 fill-accent-foreground" />
              Destaque
            </Badge>
          )}
        </div>

        {/* Content Area */}
        <div className="px-5 pb-5 flex-1 flex flex-col relative pt-0">
          <div className="flex justify-between items-end -mt-8 mb-3">
            <Avatar className="h-16 w-16 border-4 border-card shadow-sm bg-muted relative z-10">
              <AvatarImage src={data.urlLogo} alt={data.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                {getInitials(data.name)}
              </AvatarFallback>
            </Avatar>
            <Badge
              variant="secondary"
              className="bg-primary/35 text-secondary-foreground group-hover:bg-primary/55 transition-colors"
            >
              {data.category}
            </Badge>
          </div>

          <h3 className="font-display text-xl font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {data.name}
          </h3>

          <div className="flex items-center text-sm text-muted-foreground mt-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 mr-1 text-primary/70" />
            {data.city}
          </div>

          <p className="mt-3 text-sm text-foreground/80 line-clamp-2 flex-1">
            {data.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4 mb-5">
            {data.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[11px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-auto">
            {data.contact.whatsapp ? (
              <a
                href={`https://wa.me/${data.contact.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800 transition-colors font-semibold text-sm border border-green-200/50"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            ) : (
              <div className="flex-1 py-2.5 px-3 rounded-xl bg-muted/50 text-muted-foreground text-center text-sm font-medium border border-border/50 cursor-not-allowed">
                Sem WhatsApp
              </div>
            )}

            {data.contact.instagram && (
              <a
                href={`https://instagram.com/${data.contact.instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center p-2.5 rounded-xl bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors border border-pink-200/50"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
              </a>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
