export type EventItem = {
  id: number;
  dimension: string;
  stickerTitle: string;
  title: string;
  category: string;
  image: string;
  description: string;
  date: string;
  time: string;
  location: string;
  spotsLeft: number;
  badge: string;
  instructor: string;
  prereqs: string;
  perks: string;
  agenda: string;
};

export type ComicBubble = {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
  rotation: number;
};
