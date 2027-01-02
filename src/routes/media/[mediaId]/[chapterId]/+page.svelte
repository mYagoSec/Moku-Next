<script lang="ts">
  import { onDestroy }   from "svelte";
  import { page }        from "$app/state";
  import { goto }        from "$app/navigation";
  import { readerState } from "#lib/state/mangaReader.svelte.ts";
  import { seriesState, resolveMediaId, loadSeries }  from "#lib/state/series.svelte.ts";
  import { tsunagu } from "#lib/server-adapters/tsunagu/index.ts";
  import MediaViewer     from "#lib/components/media/MediaViewer.svelte";
  import { t }           from "#lib/i18n/index.svelte.ts";
  import { errorMessage } from "#lib/core/util.ts";
  import { formatSourceLabel } from "#lib/core/sourceIdentity.ts";

  const mediaId   = $derived(page.params.mediaId);
  const chapterId = $derived(page.params.chapterId);

  let booted = $state(false);
  let error  = $state<string | null>(null);

  $effect(() => {
    const mId = mediaId;
    const cId = chapterId;
    if (!mId || !cId) { error = "Invalid route params"; return; }

    const alreadyLoaded =
      readerState.activeChapter?.id      === cId &&
      readerState.activeManga?.id        === mId &&
      readerState.activeManga?.contentType != null &&
      readerState.activeChapterList.length > 0;

    if (alreadyLoaded) { booted = true; return; }

    let cancelled = false;

    (async () => {
      try {
        const realId = await resolveMediaId(mId);
        if (cancelled) return;
        if (realId !== mId) {
          goto(`/media/${encodeURIComponent(realId)}/${encodeURIComponent(cId)}`, { replaceState: true });
          return;
        }

        const manga = await loadSeries({ id: realId });
        if (cancelled) return;

        let chapter = seriesState.readerChapterFor(realId, cId)
          ?? seriesState.chaptersFor(realId).find(c => c.id === cId);

        if (chapter) {
          // The cached list is the active Source. Clear a stale alternate Source
          // inventory when returning to a chapter already in that active list.
          if (!seriesState.readerChapterFor(realId, cId)) seriesState.clearReaderSourceChapters();
        } else {
          const exact = await tsunagu.chapterById(cId);
          if (cancelled) return;
          if (!exact || exact.mediaId !== realId || !exact.sourceId) {
            throw new Error(`Chapter ${cId} does not belong to title ${realId} or has no Source identity`);
          }

          const source = manga.sources?.find(candidate => candidate.id === exact.sourceId);
          if (!source) {
            throw new Error(`The chapter's persisted Source ${exact.sourceId} is missing from the title source list`);
          }

          // Resolve the exact extension variant for the reader label. Extension
          // rows carry the published language; never borrow the active Source's lang.
          let sourceLabel = source.extensionName;
          if (source.kind === 'extension' && source.extensionId && source.available) {
            // Labels are best-effort metadata; a manifest lookup must never block
            // reading pages that are already available from this exact Source.
            const variants = await tsunagu.extensionSources(source.packageName).catch(() => []);
            if (cancelled) return;
            const exactVariant = variants.find(variant => variant.id === source.extensionId);
            sourceLabel = exactVariant
              ? (formatSourceLabel(exactVariant.name, exactVariant) ?? source.extensionName)
              : `${source.extensionName} · ${source.externalId}`;
          }

          if (source.kind === 'extension' && source.extensionId && source.available) {
            const records = await tsunagu.chaptersForSource(realId, source.extensionId, source.externalId);
            if (cancelled) return;
            const sourceChapter = seriesState.setReaderSourceChapters(realId, source.id, cId, records, sourceLabel);
            if (!sourceChapter) {
              throw new Error(`The chapter inventory returned by Source ${source.id} failed the exact media/Source identity check`);
            }
            chapter = sourceChapter;
          } else if (exact.downloaded) {
            // An unavailable or local Source may still have an intact downloaded
            // chapter. Keep only this exact chapter; never invent adjacent entries.
            const downloadedChapter = seriesState.setReaderSourceChapters(realId, exact.sourceId, cId, [exact], sourceLabel);
            if (!downloadedChapter) throw new Error(`Downloaded chapter ${cId} failed the exact Source identity check`);
            chapter = downloadedChapter;
          } else {
            throw new Error(`The chapter belongs to an unavailable Source and has no local download: ${cId}`);
          }
        }

        seriesState.activeManga   = manga;
        readerState.activeChapter = chapter;
        booted = true;
      } catch (e) {
        if (!cancelled) error = errorMessage(e);
      }
    })();

    return () => { cancelled = true; };
  });

  onDestroy(() => seriesState.clearReaderSourceChapters());
</script>

{#if error}
  <div class="error">
    <p>{error}</p>
    <button onclick={() => history.back()}>{t("series.route.goBack")}</button>
  </div>
{:else if booted}
  <MediaViewer />
{:else}
  <div class="spinner" aria-label={t("common.loading")}></div>
{/if}

<style>
  .error {
    position: fixed;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    background: #000;
    color: #fff;
    font-family: sans-serif;
  }

  .error button {
    padding: 0.5rem 1.25rem;
    border-radius: 6px;
    border: 1px solid color-mix(in srgb, #555 60%, transparent);
    background: transparent;
    color: #fff;
    cursor: pointer;
  }

  .spinner {
    position: fixed;
    inset: 0;
    background: #000;
  }
</style>
