import { Link } from "wouter";
import { BlogPostLayout } from "@/components/blog/BlogPostLayout";
import { getPostBySlug } from "@/lib/blog-posts";

const post = getPostBySlug("how-to-use-instagram-audio-in-videos")!;

export default function HowToUseInstagramAudioInVideos() {
  return (
    <BlogPostLayout post={post}>
      <p>
        Getting the audio file is the starting point. What you do with it in an editor,
        how you sync it, level it, and prepare it for the platform it's going to, is
        where most people either get it right or quietly make a mess that's hard to
        diagnose later. The good news is none of it is complicated once you know what
        to actually pay attention to.
      </p>

      <h2>Importing Audio Into Your Editor</h2>
      <p>
        Every major video editing app accepts standard audio files. The import method
        varies slightly but the principle is the same across all of them.
      </p>
      <p>
        In CapCut, open your project, tap the Add Audio button at the bottom of the
        screen, and select Sounds or Import from the file system. Navigate to your
        Downloads folder, select the file, and it appears as an audio track in the
        timeline. CapCut accepts MP3, M4A, and WAV without any conversion step needed.
      </p>
      <p>
        In iMovie on iPhone or Mac, open a project and tap the plus icon, then Audio,
        then Files to browse for your downloaded clip. On desktop, drag the file directly
        from Finder into the audio lane below the video track. iMovie handles M4A
        and MP3 natively; WAV files import cleanly too.
      </p>
      <p>
        In DaVinci Resolve, drag the audio file from your file system directly into the
        Media Pool panel, then drag it from there onto an audio track in the Edit or
        Fairlight page. Resolve accepts every format without issue, including WAV at
        any sample rate.
      </p>
      <p>
        In Premiere Pro, File, Import is the standard route, then drag from the Project
        panel to the timeline. Premiere handles all standard audio formats and also
        accepts most formats even if they don't match the sequence settings —
        it will ask if you want to conform or keep the original spec.
      </p>

      <h2>Syncing Audio to Your Cuts</h2>
      <p>
        How you sync depends on what role the audio is playing. For background music
        behind narration or B-roll, rough placement is usually fine — drop it at the
        start, fade it in over half a second, and the timing feels natural because
        background audio doesn't have a specific alignment the viewer is expecting.
      </p>
      <p>
        For beat-synced cuts, the waveform view is your friend. Turn on audio
        waveform display in your timeline (every editor has this option) and align
        your cuts to the transients — the sharp vertical spikes in the waveform that
        correspond to beats or rhythmic hits. Cutting just before a transient rather
        than on it usually feels the most responsive.
      </p>
      <p>
        For voiceover clips where the audio content needs to match something happening
        on screen, zoom into the timeline and use the waveform to find the start of
        specific words or phrases. This is slower work but it's what separates content
        that feels produced from content that feels grabbed together.
      </p>

      <h2>Getting the Levels Right</h2>
      <p>
        This is where most self-taught editors make the most mistakes, and it's entirely
        learnable in an afternoon. There are two numbers to know.
      </p>
      <p>
        Background music sitting under a speaking voice should be between -20 and -25 dBFS.
        Measured against a voice at a normal speaking level (which typically peaks around
        -6 dBFS), that keeps the music present without fighting for attention. If you can
        hear every word of the music lyrics while someone is talking over it, the music
        is too loud.
      </p>
      <p>
        For standalone audio clips, podcast-style exports, or any audio meant to be heard
        clearly without competing elements, target -14 to -16 LUFS for streaming and social
        platforms. Instagram, TikTok, YouTube, and Spotify all use loudness normalization
        that pulls content to roughly -14 LUFS, so exporting close to that target means
        your content's loudness stays consistent rather than getting pumped up or pulled down
        by the platform's normalization.
      </p>

      <h2>Exporting for Instagram</h2>
      <p>
        Instagram's recommended video export spec is H.264 video with AAC audio at 44.1
        kHz or 48 kHz. Anything higher than 48 kHz gets resampled during upload, and
        anything above roughly 320 kbps audio bitrate is compressed back down during
        transcoding anyway. There's no benefit to exporting at 96 kHz WAV if the
        destination is Instagram — the platform will process it back to its own spec
        regardless of what you send.
      </p>
      <p>
        In practical terms: export at 48 kHz, stereo, AAC at 320 kbps, wrapped in an
        MP4 container. That hits Instagram's preferred spec without including information
        the platform will discard.
      </p>

      <h2>The Most Common Mistake to Avoid</h2>
      <p>
        Re-encoding an MP3 file to MP3 during your export is by far the most common
        quality mistake in content editing workflows. Every time a lossy format like
        MP3 gets decoded, processed, and re-encoded as MP3 again, another round of
        compression artifacts accumulates. A single pass is usually inaudible. Two or
        three passes on a voice recording start to produce a metallic, slightly hollow
        quality that's hard to pin down but consistently makes content feel less polished.
      </p>
      <p>
        The fix is simple: keep your working file as WAV throughout the editing process
        and only convert to the compressed delivery format once, at the very end. If
        you download from <Link href="/">Get Reel Audio</Link> in WAV, edit in WAV, and
        export to AAC or MP3 only when you're fully done, the audio passes through
        lossy compression exactly once. That's the standard professional approach and
        it's available to anyone regardless of what software they're using.
      </p>

      <p className="mt-8 pt-8 border-t border-slate-200 text-sm text-slate-600">
        <strong>Looking for the complete guide?</strong> Check out our{" "}
        <Link href="/blog/instagram-audio-download-hub" className="text-[#E1306C] hover:underline font-semibold">
          comprehensive hub for Instagram audio downloads
        </Link>{" "}
        — it covers all content types, devices, formats, and use cases.
      </p>
    </BlogPostLayout>
  );
}

