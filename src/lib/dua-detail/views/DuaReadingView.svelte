<script lang="ts">
  import { Card, CardContent } from "$lib/components/ui/card";
  import { settingsStore } from "$lib/settings/settings.store";
  import * as Dialog from "$lib/components/ui/dialog/index.js";
  import { Switch } from "$lib/components/ui/switch";
  import { toast } from "svelte-sonner";

  let { lines, currentVerseIndex, supabase, canEditSection = false } = $props();

  // Local overrides so a saved begin_of_section change reflects immediately
  // without a full reload (keyed by the stable dua line id).
  let beginOverrides = $state<Record<number, boolean>>({});

  function beginOfSection(line: any): boolean {
    return beginOverrides[line.id] ?? line.begin_of_section ?? false;
  }

  // --- Long-press to edit the section flag ----------------------------------
  const LONG_PRESS_MS = 500;
  let pressTimer: ReturnType<typeof setTimeout> | null = null;
  let dialogOpen = $state(false);
  let activeIndex = $state<number | null>(null);
  let activeBegin = $state(false);
  let saving = $state(false);

  function startPress(index: number) {
    if (!canEditSection) return;
    cancelPress();
    pressTimer = setTimeout(() => {
      activeIndex = index;
      activeBegin = beginOfSection(lines[index]);
      dialogOpen = true;
    }, LONG_PRESS_MS);
  }

  function cancelPress() {
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
  }

  async function setBegin(value: boolean) {
    if (activeIndex == null || !supabase) return;
    const line = lines[activeIndex];
    const id = line.id;
    saving = true;
    const { data, error } = await supabase
      .from("dua_lines")
      .update({ begin_of_section: value })
      .eq("id", id)
      .select("id");
    saving = false;
    if (error || !data || data.length === 0) {
      console.error(error);
      toast.error("Speichern fehlgeschlagen.");
      // revert the toggle
      activeBegin = beginOverrides[id] ?? line.begin_of_section ?? false;
      return;
    }
    beginOverrides[id] = value;
    activeBegin = value;
    toast.success("Gespeichert.");
  }
</script>

<div class="flex justify-center">
  <Card class="w-full">
    <CardContent class="p-6">
      <div class="text-xl leading-loose">
        {#each lines as line, index}
          {#if beginOfSection(line) && index !== 0}
            <div class="my-4"></div>
          {/if}
          <!-- Long-press to mark a section start is an editor-only shortcut, not a reader control. -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <span
            id="verse-{index}"
            class="transition-colors duration-300
            {index === currentVerseIndex ? 'bg-secondary/50 py-2 rounded' : ''}
            {line.type === 'INSTRUCTION' ? 'italic' : ''}
            {canEditSection ? 'cursor-pointer select-none' : ''}"
            class:primary-dua-font-size={$settingsStore.systemLanguage === "ar"}
            class:tertiary-dua-font-size={$settingsStore.systemLanguage !== "ar"}
            class:arabic-font={$settingsStore.systemLanguage === "ar"}
            onpointerdown={() => startPress(index)}
            onpointerup={cancelPress}
            onpointerleave={cancelPress}
            onpointermove={cancelPress}
            oncontextmenu={(e) => canEditSection && e.preventDefault()}>
            {line[$settingsStore.systemLanguage]}
          </span>
        {/each}
      </div>
    </CardContent>
  </Card>
</div>

<Dialog.Root bind:open={dialogOpen}>
  <Dialog.Content class="max-w-sm">
    <Dialog.Header>
      <Dialog.Title>
        Vers {activeIndex !== null ? activeIndex + 1 : ""}
      </Dialog.Title>
    </Dialog.Header>
    {#if activeIndex !== null}
      <p class="line-clamp-2 text-sm text-muted-foreground" dir="auto">
        {lines[activeIndex][$settingsStore.systemLanguage]}
      </p>
    {/if}
    <div class="mt-2 flex items-center justify-between gap-4">
      <div>
        <p class="text-sm font-medium">Abschnittsanfang</p>
        <p class="text-xs text-muted-foreground">Beginnt hier ein neuer Abschnitt?</p>
      </div>
      <Switch bind:checked={activeBegin} onCheckedChange={setBegin} disabled={saving} />
    </div>
  </Dialog.Content>
</Dialog.Root>
