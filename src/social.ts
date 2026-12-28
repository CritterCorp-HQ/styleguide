export const profiles = [
  { id: "github", title: "GitHub organization", art: "manager" },
  { id: "team", title: "Community profile", art: "kitchen" },
] as const;

export const covers = [
  { id: "header", title: "Profile header", width: 1500, height: 500 },
  { id: "banner", title: "Wide banner", width: 1584, height: 396 },
  { id: "share", title: "Link preview", width: 1200, height: 630 },
  { id: "post", title: "Square post", width: 1080, height: 1080 },
  { id: "story", title: "Story", width: 1080, height: 1920 },
];

export const variants = ["named", "art"] as const;
