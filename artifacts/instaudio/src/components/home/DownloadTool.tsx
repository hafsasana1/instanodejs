import { useState, useRef, useEffect } from "react";
import {
  useDownloadAudio,
  type DownloadRequestFormat,
} from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Loader2,
  Link as LinkIcon,
  Download,
  AlertCircle,
  Music,
  Clock,
  FileAudio,
  Play,
  Pause,
  Volume2,
  X,
  RefreshCw,
} from "lucide-react";
import { useTranslation } from "react-i18next";

// Static per-format metadata — labels are brand names, desc keys resolved via t()
const FORMAT_KEYS: { value: DownloadRequestFormat; label: string; descKey: string }[] = [
  { value: "mp3",  label: "MP3",  descKey: "common.bestCompat"         },
  { value: "m4a",  label: "M4A",  descKey: "common.highQualityDesc"    },
  { value: "wav",  label: "WAV",  descKey: "common.lossless"           },
  { value: "flac", label: "FLAC", descKey: "common.losslessCompressed" },
  { value: "ogg",  label: "OGG",  descKey: "common.openFormat"         },
  { value: "aac",  label: "AAC",  descKey: "common.appleDevices"       },
];

function AudioPlayer({ src, previewUnavailableMsg }: { src: string; previewUnavailableMsg: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  // activeSrc is intentionally empty until the user clicks Play.
  // Browsers probe the src immediately on mount even with preload="none",
  // which fires a MediaError and triggers the Vite error overlay.
  // Only inject the real URL once the user explicitly requests playback.
  const [activeSrc, setActiveSrc] = useState("");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loadError, setLoadError] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  // With preload="none", setting src on an audio element does NOT start
  // loading automatically. We must call audio.load() explicitly after the
  // DOM has been updated with the new src. Without this, canplay never fires
  // and the player is stuck at 0:00.
  useEffect(() => {
    if (activeSrc && audioRef.current) {
      audioRef.current.load();
    }
  }, [activeSrc]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (loadError) return;

    // First click: inject the real src so the browser starts loading
    if (!activeSrc) {
      setActiveSrc(src);
      // After React sets src + load() fires, the browser will fire canplay;
      // we schedule play() in the onCanPlay handler below.
      setPlaying(true); // optimistic — corrected in onError if it fails
      return;
    }

    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => { setLoadError(true); setPlaying(false); });
      setPlaying(true);
    }
  };

  const handleCanPlay = () => {
    setCanPlay(true);
    // Auto-start if the user clicked play before the src was ready
    if (playing) {
      audioRef.current?.play().catch(() => { setLoadError(true); setPlaying(false); });
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime);
    setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (audio) setDuration(audio.duration);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
  };

  const fmt = (s: number) => {
    if (!s || isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full mt-3 bg-slate-50 rounded-xl p-3 border border-slate-100">
      {/* src is empty string until user clicks play — prevents auto-probe error */}
      <audio
        ref={audioRef}
        src={activeSrc || undefined}
        preload="none"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onCanPlay={handleCanPlay}
        onEnded={() => setPlaying(false)}
        onError={() => { setLoadError(true); setPlaying(false); }}
      />

      {loadError ? (
        <p className="text-xs text-slate-400 text-center py-1">
          {previewUnavailableMsg}
        </p>
      ) : (
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            data-testid="button-play-pause"
            disabled={!canPlay && playing}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 transition-transform active:scale-95 disabled:opacity-60"
            style={{ background: "linear-gradient(135deg,#833AB4,#E1306C,#F77737)" }}
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <div className="flex-1 flex flex-col gap-1">
            <div
              className="relative h-2 bg-slate-200 rounded-full cursor-pointer overflow-hidden"
              onClick={handleSeek}
              data-testid="audio-progress-bar"
            >
              <div
                className="absolute left-0 top-0 h-full rounded-full transition-none"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg,#833AB4,#E1306C,#F77737)",
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400 font-mono">
              <span>{fmt(currentTime)}</span>
              <span>{canPlay ? fmt(duration) : "—"}</span>
            </div>
          </div>

          <Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
        </div>
      )}
    </div>
  );
}

export function DownloadTool() {
  const { t } = useTranslation();
  const [url, setUrl] = useState("");
  const [format, setFormat] = useState<DownloadRequestFormat>("mp3");
  const [error, setError] = useState<string | null>(null);
  // Tracks the URL a result/error currently on screen belongs to, so we can
  // tell whether the input has since changed and the stale result/error
  // needs to be cleared automatically.
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  // Resolve translated format descriptions at render time
  const formatOptions = FORMAT_KEYS.map((f) => ({ ...f, desc: t(f.descKey) }));

  const downloadMutation = useDownloadAudio({
    mutation: {
      onSuccess: () => {
        setError(null);
      },
      onError: (err: any) => {
        const code = err?.data?.code as string | undefined;
        const key = code ? `common.error_${code}` : "common.downloadError";
        setError(t(key, { defaultValue: t("common.downloadError") }));
      },
    },
  });

  // Reset any previous result/error the moment the link is edited or cleared,
  // so the tool never shows a download/player for a link that's no longer
  // in the input. The mutation itself is untouched by this — it only clears
  // what's rendered until the user submits the new/edited link.
  const handleUrlChange = (value: string) => {
    setUrl(value);
    if (resultUrl !== null && value.trim() !== resultUrl) {
      downloadMutation.reset();
      setError(null);
      setResultUrl(null);
    }
  };

  const handleClear = () => {
    setUrl("");
    downloadMutation.reset();
    setError(null);
    setResultUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      setError(t("common.urlError"));
      return;
    }
    if (!trimmed.includes("instagram.com")) {
      setError(t("common.urlDomainError"));
      return;
    }
    setError(null);
    setResultUrl(trimmed);
    downloadMutation.mutate({ data: { url: trimmed, format } });
  };

  const result = downloadMutation.data;
  const isExtracting = downloadMutation.isPending;
  // True once a result is showing for exactly the link currently in the
  // input — used to relabel the action as a re-extract instead of a fresh
  // download, so it's obvious clicking it again will redo the same link.
  const hasCurrentResult = Boolean(result && !isExtracting && resultUrl === url.trim());

  const handleReextract = () => {
    const trimmed = url.trim();
    if (!trimmed) return;
    setError(null);
    setResultUrl(trimmed);
    downloadMutation.mutate({ data: { url: trimmed, format } });
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return null;
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return null;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Build the download URL (force browser download via ?download=1)
  const downloadUrl = result ? `${result.audioUrl}?download=1` : null;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* URL Input + Format selector + Button */}
      <div className="bg-white p-2 rounded-2xl shadow-xl border border-slate-100 mb-3 relative z-10 transition-all focus-within:ring-4 focus-within:ring-[#E1306C]/20 focus-within:border-[#E1306C]/30">
        <div className="flex flex-col md:flex-row gap-2">
          <div className="relative flex-1 flex items-center">
            <LinkIcon className="absolute left-3 w-4 h-4 text-slate-400 pointer-events-none" />
            <Input
              value={url}
              onChange={(e) => handleUrlChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit(e as any)}
              placeholder={t("common.placeholder")}
              data-testid="input-instagram-url"
              className="w-full h-11 pl-10 pr-9 border-0 shadow-none text-sm md:text-base focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent"
              disabled={isExtracting}
            />
            {url && !isExtracting && (
              <button
                type="button"
                onClick={handleClear}
                aria-label={t("common.clearLink")}
                data-testid="button-clear-url"
                className="absolute right-3 w-5 h-5 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Format Selector */}
          <Select value={format} onValueChange={(v) => setFormat(v as DownloadRequestFormat)} disabled={isExtracting}>
            <SelectTrigger
              data-testid="select-format"
              className="h-11 w-full md:w-[120px] border-0 border-l border-slate-100 rounded-xl shadow-none bg-slate-50 font-medium text-slate-700 focus:ring-0 text-sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {formatOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  <span className="font-semibold">{opt.label}</span>
                  <span className="text-xs text-slate-400 ml-1.5">{opt.desc}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            onClick={hasCurrentResult ? handleReextract : handleSubmit}
            disabled={isExtracting}
            data-testid="button-download"
            className="h-11 px-6 text-white rounded-xl text-sm font-semibold shadow-md transition-all active:scale-[0.98] w-full md:w-auto"
            style={{ background: "linear-gradient(135deg,#833AB4,#C13584,#E1306C,#F77737)" }}
          >
            {isExtracting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                {t("common.extracting")}
              </span>
            ) : hasCurrentResult ? (
              <span className="flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5" />
                {t("common.reExtract")}
              </span>
            ) : (
              t("common.download")
            )}
          </Button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <Alert variant="destructive" className="mb-6 animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Loading State */}
      {isExtracting && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4 animate-in fade-in zoom-in-95 duration-300 mb-3">
          <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
            <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
            <div className="absolute inset-0 rounded-full border-4 border-[#E1306C] border-t-transparent animate-spin" />
            <Music className="w-4 h-4 text-[#E1306C] animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{t("common.extractingAudio")}</h3>
            <p className="text-slate-500 text-xs">{t("common.extractingBody")}</p>
          </div>
        </div>
      )}

      {/* Result Card */}
      {result && !isExtracting && (
        <div
          data-testid="card-download-result"
          className="bg-white rounded-2xl shadow-lg border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden"
        >
          {/* Top gradient accent */}
          <div
            className="absolute top-0 left-0 w-full h-[3px]"
            style={{ background: "linear-gradient(90deg,#833AB4,#E1306C,#F77737)" }}
          />

          <div className="p-4 flex items-center gap-4">
            {/* Thumbnail */}
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 shadow-inner">
              {result.thumbnailUrl ? (
                <img
                  src={result.thumbnailUrl}
                  alt={t("common.postThumbnail")}
                  width="64"
                  height="64"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-50">
                  <Music className="w-6 h-6 text-slate-300" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <span className="inline-block px-2 py-0.5 text-[10px] font-semibold bg-[#E1306C]/10 text-[#E1306C] rounded uppercase tracking-wide mb-1">
                {t("common.formatAudio", { format: result.format.toUpperCase() })}
              </span>

              <h3 className="text-sm font-bold text-slate-900 mb-1 line-clamp-1 leading-snug">
                {result.title || t("common.instagramAudioTrack")}
              </h3>

              <div className="flex items-center gap-3 text-xs text-slate-500">
                {result.duration != null && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {formatDuration(result.duration)}
                  </span>
                )}
                {result.fileSize != null && (
                  <span className="flex items-center gap-1">
                    <FileAudio className="w-3 h-3 text-slate-400" />
                    {formatFileSize(result.fileSize)}
                  </span>
                )}
              </div>
            </div>

            {/* Re-extract same link, e.g. after a partial/corrupt file */}
            <button
              type="button"
              onClick={handleReextract}
              aria-label={t("common.reExtractAudio")}
              title={t("common.reExtractAudio")}
              data-testid="button-reextract"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 border border-slate-200 hover:text-[#E1306C] hover:border-[#E1306C]/30 hover:bg-[#E1306C]/5 transition-colors shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>

            {/* Download button */}
            <a
              href={downloadUrl ?? "#"}
              download
              data-testid="button-download-file"
              className="inline-flex items-center gap-1.5 h-9 px-4 text-white rounded-xl font-semibold shadow-md text-xs transition-opacity hover:opacity-90 active:scale-95 shrink-0"
              style={{ background: "linear-gradient(135deg,#833AB4,#C13584,#E1306C,#F77737)" }}
            >
              <Download className="w-3.5 h-3.5" />
              {t("common.downloadFile", { format: result.format.toUpperCase() })}
            </a>
          </div>

          {/* In-browser audio player */}
          <div className="px-4 pb-4">
            <AudioPlayer
              src={result.audioUrl}
              previewUnavailableMsg={t("common.previewUnavailable")}
            />
          </div>
        </div>
      )}

    </div>
  );
}
