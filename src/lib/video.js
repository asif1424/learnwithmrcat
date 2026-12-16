// Turns a YouTube / YouTube Shorts / Instagram Reel / Bunny Stream link into an embeddable player URL.
// Returns null for direct video files (e.g. /videos/lesson.mp4), which play in a normal <video> player.
export function videoEmbedUrl(link = "") {
  const yt = link.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`;
  const ig = link.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/);
  if (ig) return `https://www.instagram.com/reel/${ig[1]}/embed`;
  if (/iframe\.mediadelivery\.net\/(embed|play)\//.test(link)) return link.replace("/play/", "/embed/");
  return null;
}
