import howToImage from "@/assets/blog/how-to-download-reels-audio.jpg";
import findSongImage from "@/assets/blog/find-song-in-reel.jpg";
import formatImage from "@/assets/blog/mp3-vs-m4a.jpg";
import legalImage from "@/assets/blog/is-it-legal.jpg";
import compareImage from "@/assets/blog/reels-vs-stories-vs-posts.jpg";
import creativeImage from "@/assets/blog/creative-uses.jpg";
import podcastAudioImage from "@/assets/blog/podcast-audio-editing.webp";
import royaltyFreeImage from "@/assets/blog/royalty-free-music-alternatives.webp";
import mp3WavFlacImage from "@/assets/blog/mp3-wav-flac-audio-format.webp";
import downloadIphoneImage from "@/assets/blog/download-instagram-audio-iphone.webp";
import downloadAndroidImage from "@/assets/blog/download-instagram-audio-android.webp";
import muffledAudioImage from "@/assets/blog/why-instagram-audio-sounds-muffled.webp";
import saveTrendingImage from "@/assets/blog/save-trending-sound-instagram.webp";
import editingAppsImage from "@/assets/blog/best-audio-editing-apps.webp";
import audioInVideosImage from "@/assets/blog/instagram-audio-in-videos.webp";
import hubImage from "@/assets/blog/how-to-download-reels-audio.jpg";

export interface BlogPostMeta {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  date: string; // ISO date
  readTime: string;
  image: string;
  imageAlt: string;
}

// Central registry of blog posts. Used to render the blog index, related-post
// links, and to keep sitemap.xml / internal links in sync with real routes.
export const blogPosts: BlogPostMeta[] = [
  {
    slug: "instagram-audio-download-hub",
    title: "The Complete Guide to Downloading Instagram Audio: Tools, Formats & Legal Use",
    metaTitle: "The Complete Guide to Downloading Instagram Audio",
    metaDescription:
      "Master Instagram audio downloads across all devices, formats & content types. Complete guide to Reels, Stories, legality & creative workflows.",
    excerpt:
      "Everything you need to know about downloading audio from Instagram — from copying a link to editing and sharing your audio files responsibly.",
    category: "Cornerstone",
    date: "2026-07-09",
    readTime: "12 min read",
    image: hubImage,
    imageAlt: "Comprehensive guide visual for Instagram audio downloading with multiple devices and audio formats",
  },
  {
    slug: "how-to-download-audio-from-instagram-reels",
    title: "How to Download Audio from Instagram Reels: The Complete Guide",
    metaTitle: "How to Download Instagram Reels Audio: Step-by-Step Guide",
    metaDescription:
      "Step-by-step guide: extract audio from Instagram Reels as MP3 or M4A. Covers methods, quality, troubleshooting, iPhone/Android workflows.",
    excerpt:
      "Everything you need to know about saving the audio track from any public Instagram Reel, from copying the link to troubleshooting failed downloads.",
    category: "Guides",
    date: "2026-06-02",
    readTime: "7 min read",
    image: howToImage,
    imageAlt: "Smartphone with headphones on a desk, ready to save audio from a Reel",
  },
  {
    slug: "find-song-in-instagram-reel",
    title: "How to Find the Song Used in an Instagram Reel (5 Easy Methods)",
    metaTitle: "How to Find a Song in an Instagram Reel: 5 Methods",
    metaDescription:
      "Can't identify a Reel's song? 5 practical methods to find artist & track name using Instagram tools, Shazam, SoundHound & more.",
    excerpt:
      "Stuck with a song stuck in your head but no name attached? Here are five reliable ways to identify the audio in any Instagram Reel.",
    category: "Tips & Tricks",
    date: "2026-06-10",
    readTime: "6 min read",
    image: findSongImage,
    imageAlt: "Hand holding a phone near a speaker while trying to identify a song",
  },
  {
    slug: "mp3-vs-m4a-instagram-audio",
    title: "MP3 vs M4A: Which Audio Format Should You Choose?",
    metaTitle: "MP3 vs M4A for Instagram Audio: Which Format is Better?",
    metaDescription:
      "MP3 vs M4A explained: file size, audio quality, device compatibility — choose the right format for your Instagram downloads.",
    excerpt:
      "MP3 and M4A both sound great, but they're not identical. Here's how to choose the right format based on your device and how you plan to use the file.",
    category: "Guides",
    date: "2026-06-17",
    readTime: "6 min read",
    image: formatImage,
    imageAlt: "Two audio waveform patterns side by side representing MP3 and M4A",
  },
  {
    slug: "is-it-legal-to-download-instagram-audio",
    title: "Is It Legal to Download Audio from Instagram? Copyright & Fair Use Explained",
    metaTitle: "Is It Legal to Download Instagram Audio? (Copyright Guide)",
    metaDescription:
      "Copyright 101: Is downloading Instagram audio legal? Fair use, personal use, and commercial licensing explained clearly.",
    excerpt:
      "Downloading is easy — using the file responsibly is what actually matters. Here's what copyright law says about saving and reusing Instagram audio.",
    category: "Legal & Safety",
    date: "2026-06-24",
    readTime: "7 min read",
    image: legalImage,
    imageAlt: "A gavel next to a phone and headphones, representing copyright and audio",
  },
  {
    slug: "instagram-reels-vs-stories-vs-posts-audio",
    title: "Instagram Reels vs Stories vs Posts: How Downloading Audio Differs",
    metaTitle: "Reels vs Stories vs Posts: How Audio Downloads Differ",
    metaDescription:
      "Reels vs Stories vs Posts: how audio availability, quality, and download methods differ across Instagram's content formats.",
    excerpt:
      "Not all Instagram content behaves the same way. Here's how audio extraction differs across Reels, Stories, and standard Posts — and why timing matters.",
    category: "Guides",
    date: "2026-07-01",
    readTime: "6 min read",
    image: compareImage,
    imageAlt: "Three smartphones side by side showing different Instagram content formats",
  },
  {
    slug: "creative-ways-to-use-instagram-audio",
    title: "10 Creative Ways to Reuse Instagram Audio for Podcasts, Edits & Content Creation",
    metaTitle: "10 Creative Ways to Use Downloaded Instagram Audio",
    metaDescription:
      "10 ways to repurpose Instagram audio: podcast intros, video editing, content creation, remixes, and more (all rights-conscious).",
    excerpt:
      "A saved audio clip is just the starting point. Here are ten practical ways creators turn Instagram sounds into something new — the right way.",
    category: "Tips & Tricks",
    date: "2026-07-06",
    readTime: "8 min read",
    image: creativeImage,
    imageAlt: "A home podcast and editing setup with a microphone, laptop, and headphones",
  },
  {
    slug: "download-instagram-audio-iphone",
    title: "How to Download Instagram Audio on iPhone: Step-by-Step Guide",
    metaTitle: "Download Instagram Audio on iPhone: Use Your Files App",
    metaDescription:
      "Extract Instagram audio directly to iPhone's Files app. No app needed, ready for music apps or editing. MP3 or M4A.",
    excerpt:
      "Instagram's share button only copies a link. Here's how to actually get the audio file onto your iPhone in under two minutes, no app install required.",
    category: "Guides",
    date: "2026-07-08",
    readTime: "5 min read",
    image: downloadIphoneImage,
    imageAlt: "iPhone with Instagram open next to headphones on a wooden desk",
  },
  {
    slug: "download-instagram-audio-android",
    title: "How to Download Instagram Audio on Android (The Easy Way)",
    metaTitle: "Extract Instagram Audio on Android: Chrome Downloads Folder",
    metaDescription:
      "Download Instagram audio in Chrome — saves straight to your Downloads folder. No app needed, accessible in seconds.",
    excerpt:
      "Android handles downloads more openly than iPhone, which makes this easier than most people expect. Here's the full process from copy link to file in hand.",
    category: "Guides",
    date: "2026-07-08",
    readTime: "5 min read",
    image: downloadAndroidImage,
    imageAlt: "Android smartphone showing a colourful audio waveform on screen",
  },
  {
    slug: "why-instagram-audio-sounds-muffled",
    title: "Why Does Instagram Audio Sound Muffled? (And What to Do About It)",
    metaTitle: "Why Instagram Audio Sounds Muffled (And How to Improve It)",
    metaDescription:
      "Instagram compresses audio to 128 kbps AAC before download. Here's why it sounds thin, what EQ can fix, and what's lost forever.",
    excerpt:
      "That boxed-in, slightly hollow quality in downloaded Instagram audio is not a download error. It's Instagram's compression pipeline. Here's what's actually happening.",
    category: "Tips & Tricks",
    date: "2026-07-08",
    readTime: "6 min read",
    image: muffledAudioImage,
    imageAlt: "Close-up of a vintage speaker grille with warm amber lighting",
  },
  {
    slug: "save-trending-sound-instagram-before-it-disappears",
    title: "How to Save a Trending Sound from Instagram Before It Gets Removed",
    metaTitle: "Archive Trending Instagram Audio Before Licensing Expires",
    metaDescription:
      "Trending Instagram sounds vanish when licenses expire or creators remove them. Here's why & how to save before they're gone.",
    excerpt:
      "A sound that's everywhere on your feed one week can be silently muted the next. Here's why it happens and how to save it while you still can.",
    category: "Tips & Tricks",
    date: "2026-07-08",
    readTime: "6 min read",
    image: saveTrendingImage,
    imageAlt: "Hand reaching urgently toward a phone showing a trending audio waveform",
  },
  {
    slug: "best-audio-editing-apps-instagram-creators",
    title: "Best Free Audio Editing Apps for Instagram Creators",
    metaTitle: "Best Free Audio Editing Apps for Instagram Creators",
    metaDescription:
      "GarageBand, Audacity, CapCut, Resolve: honest comparison of free tools for editing Instagram audio. (Creators' guide).",
    excerpt:
      "You don't need a $600 DAW for Instagram content work. These free tools cover everything most creators actually need, from trimming to loudness normalization.",
    category: "Tools & Apps",
    date: "2026-07-08",
    readTime: "7 min read",
    image: editingAppsImage,
    imageAlt: "Smartphone with audio editing app open next to earbuds and a notebook on a desk",
  },
  {
    slug: "how-to-use-instagram-audio-in-videos",
    title: "How to Use Downloaded Instagram Audio in Your Videos",
    metaTitle: "How to Use Instagram Audio in Video Editing (CapCut, Resolve)",
    metaDescription:
      "Import Instagram audio into CapCut, Resolve, Premiere Pro. Guides for syncing, LUFS leveling, and lossless exporting.",
    excerpt:
      "Getting the file is easy. Getting it to sit right in a video edit without sounding like an afterthought takes a bit more intention — here's exactly how.",
    category: "Guides",
    date: "2026-07-08",
    readTime: "6 min read",
    image: audioInVideosImage,
    imageAlt: "Laptop showing a video editing timeline with audio tracks and headphones beside it",
  },
  {
    slug: "mp3-vs-wav-vs-flac-audio-format",
    title: "MP3 vs WAV vs FLAC: Which Audio Format Should You Choose?",
    metaTitle: "MP3 vs WAV vs FLAC: Which Format is Best? (Production Guide)",
    metaDescription:
      "MP3 vs WAV vs FLAC explained: when to use each format for editing, production, archival, and playback. Production guide.",
    excerpt:
      "Picking the wrong audio format at the wrong stage quietly costs you quality you can never get back. Here's exactly when to use MP3, WAV, and FLAC.",
    category: "Guides",
    date: "2026-07-08",
    readTime: "7 min read",
    image: mp3WavFlacImage,
    imageAlt: "Vintage cassette tape, CD disc, and reel-to-reel spool arranged on a wooden desk representing different audio formats",
  },
  {
    slug: "royalty-free-alternatives-trending-reels-audio",
    title: "Best Royalty-Free Alternatives to Trending Reels Audio",
    metaTitle: "Royalty-Free Music for Instagram: Legal Alternatives to Trending Audio",
    metaDescription:
      "Trending audio gets your content muted? Use royalty-free libraries instead. Best free/paid sources for Instagram-style music legally.",
    excerpt:
      "Trending audio sounds free — it isn't. Here's why it gets content muted, which royalty-free libraries actually work for social, and how to match the vibe without the legal risk.",
    category: "Tips & Tricks",
    date: "2026-07-08",
    readTime: "7 min read",
    image: royaltyFreeImage,
    imageAlt: "Music producer desk with a DAW open on laptop, MIDI keyboard, vinyl records, and a phone showing a social media feed",
  },
  {
    slug: "save-instagram-audio-for-podcast-editing",
    title: "How to Save Instagram Audio for Podcast Editing (And Actually Make It Sound Good)",
    metaTitle: "How to Use Instagram Audio for Podcast Editing: DAW Guide",
    metaDescription:
      "Podcast editors: extract Instagram Reels audio for your DAW. Format recommendations, audio prep, levels, and export tips.",
    excerpt:
      "Instagram audio can make or break a podcast segment — but only if you pull it correctly and prep it right. Here's the full workflow from link to timeline.",
    category: "Guides",
    date: "2026-07-08",
    readTime: "7 min read",
    image: podcastAudioImage,
    imageAlt: "Podcast editing setup with microphone, laptop showing a waveform, and a phone with Instagram open",
  },
];

export function getPostBySlug(slug: string): BlogPostMeta | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, count = 3): BlogPostMeta[] {
  return blogPosts.filter((post) => post.slug !== slug).slice(0, count);
}
