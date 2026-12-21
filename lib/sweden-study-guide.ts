export const SWEDEN_GUIDE_STAGES = [
  "exploring",
  "preparing",
  "applying",
  "admitted",
] as const;

export const swedenGuideStageLabels: Record<
  (typeof SWEDEN_GUIDE_STAGES)[number],
  string
> = {
  exploring: "I am exploring study options",
  preparing: "I am preparing my application",
  applying: "I have started applying",
  admitted: "I already have an admission offer",
};

export const SWEDEN_GUIDE_DOWNLOAD_URL = "/api/download/sweden-study-guide";
