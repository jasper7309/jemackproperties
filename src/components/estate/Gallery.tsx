import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, Play, Video, X } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { OptionalEmbed } from "@/components/site/Consent";

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface GalleryVideo {
  id: string;
  title: string;
  kind: "mp4" | "youtube";
  src: string;
  poster?: string;
}

export function Gallery({
  images,
  videos = [],
}: {
  images: GalleryImage[];
  videos?: GalleryVideo[];
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState<boolean>(false);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);

  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  const current = index === null ? null : images[index];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, startIndex: index ?? 0 });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi && index !== null) emblaApi.scrollTo(index, true);
  }, [emblaApi, index]);

  const featured = images[0];
  const supporting = images.slice(1, 4);
  const primaryVideo = videos[0];
  const activeVideo = videos[activeVideoIdx] ?? primaryVideo;

  const openVideo = (idx = 0) => {
    setActiveVideoIdx(idx);
    setVideoOpen(true);
  };

  if (!featured) return null;

  return (
    <>
      {/* Top action bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {images.length} {images.length === 1 ? "photo" : "photos"}
          {videos.length > 0 && ` · ${videos.length} ${videos.length === 1 ? "video" : "videos"}`}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIndex(0)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-bold text-primary transition hover:border-primary hover:bg-surface"
          >
            <Images className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            View all photos ({images.length})
          </button>
          {videos.length > 0 && (
            <button
              type="button"
              onClick={() => openVideo(0)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-bold text-primary transition hover:border-primary hover:bg-surface"
            >
              <Video className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
              Watch site videos ({videos.length})
            </button>
          )}
        </div>
      </div>

      {/* Asymmetric Media Gallery:
          - Desktop (lg+): 4 columns, 2 rows, compact fixed height (420px–460px)
            Featured image spans 2 cols × 2 rows on the left;
            Right 2×2 grid holds supporting images + video thumbnail
          - Tablet (sm/md): Featured 16:9 on top + 3-col supporting row below
          - Mobile: Featured 16:10 on top + 2-col compact grid below */}
      <div className="grid gap-3 lg:h-[440px] lg:grid-cols-4 lg:grid-rows-2 xl:h-[480px]">
        {/* Featured Image */}
        <button
          type="button"
          onClick={() => setIndex(0)}
          aria-label={`Open featured image: ${featured.caption ?? featured.alt}`}
          className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface sm:aspect-[16/9] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <img
            src={featured.src}
            alt={featured.alt}
            loading="eager"
            width={1200}
            height={800}
            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-primary/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          {featured.caption && (
            <span className="absolute bottom-3 left-3 rounded-full bg-primary/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {featured.caption}
            </span>
          )}
        </button>

        {/* Supporting Grid (2 cols on mobile, 3/4 on sm, 2×2 on lg right half) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-2 lg:row-span-2 lg:grid-cols-2 lg:grid-rows-2">
          {supporting.map((img, i) => {
            const realIdx = i + 1;
            const isLastTile = !primaryVideo && i === supporting.length - 1 && images.length > 4;
            const spanWide = supporting.length === 1 && videos.length >= 2;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setIndex(realIdx)}
                aria-label={`Open image: ${img.caption ?? img.alt}`}
                className={`group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface lg:aspect-auto lg:h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  spanWide ? "col-span-2 sm:col-span-1 lg:col-span-2" : ""
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={600}
                  height={450}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
                {isLastTile && (
                  <span className="absolute inset-0 flex items-center justify-center bg-primary/60 text-sm font-bold text-white backdrop-blur-[1px]">
                    +{images.length - 4} more
                  </span>
                )}
              </button>
            );
          })}

          {/* Primary Video Thumbnail Tile */}
          {primaryVideo && (
            <button
              type="button"
              onClick={() => openVideo(0)}
              aria-label={`Play ${primaryVideo.title}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-primary lg:aspect-auto lg:h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {primaryVideo.poster ? (
                <img
                  src={primaryVideo.poster}
                  alt={primaryVideo.title}
                  loading="lazy"
                  width={600}
                  height={450}
                  className="h-full w-full object-cover object-center opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-65"
                />
              ) : (
                <div className="h-full w-full bg-primary" />
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-primary/35 p-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-highlight text-white shadow-lift transition group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-primary/80 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                  {primaryVideo.title}
                </span>
              </div>
            </button>
          )}

          {/* Second video tile when available so both videos are directly accessible */}
          {videos.length > 1 && videos[1] && (
            <button
              type="button"
              onClick={() => openVideo(1)}
              aria-label={`Play ${videos[1].title}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-primary lg:aspect-auto lg:h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {videos[1].poster ? (
                <img
                  src={videos[1].poster}
                  alt={videos[1].title}
                  loading="lazy"
                  width={600}
                  height={450}
                  className="h-full w-full object-cover object-center opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-60"
                />
              ) : (
                <div className="h-full w-full bg-primary" />
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-primary/40 p-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-primary shadow-lift transition group-hover:scale-110">
                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-primary/80 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                  {videos[1].title}
                </span>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Photo Lightbox */}
      <Dialog open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent
          className="max-w-5xl border-0 bg-primary p-2"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <DialogTitle className="sr-only">
            {current?.caption ?? current?.alt ?? "Gallery image"}
          </DialogTitle>

          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {images.map((img, i) => (
                <div key={i} className="min-w-0 shrink-0 grow-0 basis-full">
                  <img src={img.src} alt={img.alt} className="max-h-[75vh] w-full object-contain" />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-card text-primary shadow-soft transition hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-card text-primary shadow-soft transition hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="pb-1 text-center">
            {current?.caption && (
              <p className="text-sm font-medium text-primary-foreground">{current.caption}</p>
            )}
            <p className="text-xs text-primary-foreground/70">
              {current?.alt} · {(index ?? 0) + 1}/{images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIndex(null)}
            aria-label="Close gallery"
            className="absolute right-3 top-3 grid h-12 w-12 place-items-center rounded-full bg-primary-foreground/10 text-primary-foreground transition hover:bg-primary-foreground/25 focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" />
          </button>
        </DialogContent>
      </Dialog>

      {/* Video Lightbox Modal */}
      {videos.length > 0 && (
        <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
          <DialogContent className="max-w-4xl border-0 bg-primary p-4 sm:p-6 text-white">
            <DialogTitle className="pr-10 text-lg font-bold text-white">
              {activeVideo?.title ?? "Estate Videos"}
            </DialogTitle>

            {/* Video selector tabs when multiple videos exist */}
            {videos.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {videos.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveVideoIdx(i)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      i === activeVideoIdx
                        ? "bg-highlight text-white"
                        : "bg-white/10 text-white/80 hover:bg-white/20"
                    }`}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            )}

            <div className="overflow-hidden rounded-2xl bg-black">
              {activeVideo?.kind === "youtube" ? (
                <OptionalEmbed src={activeVideo.src} title={activeVideo.title} />
              ) : activeVideo ? (
                <video
                  key={activeVideo.src}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-video w-full object-contain"
                  aria-label={activeVideo.title}
                >
                  <source src={activeVideo.src} type="video/mp4" />
                </video>
              ) : null}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
