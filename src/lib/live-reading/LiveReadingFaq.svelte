<script lang="ts">
  import { t, tHtml } from "$lib/translations/i18n";
  import { ChevronDown } from "@lucide/svelte";

  // Explicit key pairs — our i18n throws on missing keys, so every locale must
  // define faq.q1..q4 / faq.a1..a4.
  const items = ["1", "2", "3", "4"];
</script>

<section class="w-full">
  <h2 class="mb-3 text-lg font-semibold">{$t("live-reading.faq.title")}</h2>
  <div class="divide-y rounded-lg border">
    {#each items as n (n)}
      <details class="group">
        <summary
          class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium">
          <span>{$t(`live-reading.faq.q${n}`)}</span>
          <ChevronDown
            size={16}
            class="flex-shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>
        <p class="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- markup comes from our translation strings, values are escaped by $tHtml -->
          {@html $tHtml(`live-reading.faq.a${n}`)}
        </p>
      </details>
    {/each}
  </div>
</section>
