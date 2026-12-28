<script lang="ts">
  import { untrack } from "svelte";
  import { enhance } from "$app/forms";
  import { goto } from "$app/navigation";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "$lib/components/ui/dialog";
  import { settingsStore } from "$lib/settings/settings.store";
  import type { RoomOption } from "./session.model";
  import { Users } from "@lucide/svelte";
  import { t, tHtml } from "$lib/translations/i18n";
  import { toast } from "svelte-sonner";

  let { dua, rooms = [] }: { dua: any; rooms?: RoomOption[] } = $props();

  let open = $state(false);
  // Defaults only: the user edits these afterwards.
  let name = $state(untrack(() => dua.title["translit"] ?? ""));
  let selectedRoomId = $state(untrack(() => rooms[0]?.id ?? ""));
  let creating = $state(false);
  let assigning = $state(false);
  let errorMsg = $state("");

  const profileUrl = $derived(`/${$settingsStore.systemLanguage}/profile`);
  const createUrl = $derived(`/${$settingsStore.systemLanguage}/profile?/create`);
  const assignUrl = $derived(`/${$settingsStore.systemLanguage}/profile?/assignDua`);

  const duaTitleJson = $derived(JSON.stringify(dua.title));
  const duaLabel = $derived(dua.title["translit"] ?? dua.slug);
</script>

<Dialog bind:open>
  <DialogTrigger>
    <Button variant="outline" size="default">
      <Users size={16} class="mr-1.5" />
      {$t("live-reading.title")}
    </Button>
  </DialogTrigger>

  <DialogContent class="max-h-[90vh] overflow-y-auto sm:max-w-md">
    <DialogHeader>
      <DialogTitle>{$t("live-reading.assign.dialog-title")}</DialogTitle>
      <DialogDescription>
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- markup comes from our translation strings, values are escaped by $tHtml -->
        {@html $tHtml("live-reading.assign.dialog-description", { dua: duaLabel })}
      </DialogDescription>
    </DialogHeader>

    <div class="space-y-5">
      {#if rooms.length > 0}
        <!-- Assign this dua to an existing room (keeps its fixed code) -->
        <form
          method="POST"
          action={assignUrl}
          class="space-y-3 rounded-lg border p-4"
          use:enhance={() => {
            assigning = true;
            errorMsg = "";
            return async ({ result, update }) => {
              assigning = false;
              if (result.type === "success") {
                open = false;
                toast.success($t("live-reading.assign.assign-success"));
                await update({ reset: false });
              } else if (result.type === "failure") {
                errorMsg = (result.data as any)?.error ?? $t("live-reading.assign.error");
              }
            };
          }}>
          <input type="hidden" name="id" value={selectedRoomId} />
          <input type="hidden" name="dua_slug" value={dua.slug} />
          <input type="hidden" name="dua_title" value={duaTitleJson} />

          <div class="space-y-1">
            <Label for="cs-room" class="font-semibold">{$t("live-reading.assign.existing-heading")}</Label>
            <p class="text-xs text-muted-foreground">{$t("live-reading.assign.existing-hint")}</p>
          </div>
          <select
            id="cs-room"
            bind:value={selectedRoomId}
            class="w-full rounded-md border bg-background px-3 py-2 text-sm">
            {#each rooms as room (room.id)}
              <option value={room.id}>{room.name} · {room.code}</option>
            {/each}
          </select>
          <Button type="submit" class="w-full" disabled={assigning || !selectedRoomId}>
            {assigning ? $t("live-reading.assign.assigning") : $t("live-reading.assign.assign-button")}
          </Button>
        </form>

        <div class="flex items-center gap-3 text-xs uppercase tracking-wide text-muted-foreground">
          <div class="h-px flex-1 bg-border"></div>
          {$t("live-reading.assign.or")}
          <div class="h-px flex-1 bg-border"></div>
        </div>
      {/if}

      <!-- Create a brand new room -->
      <form
        method="POST"
        action={createUrl}
        class="space-y-3 rounded-lg border p-4"
        use:enhance={() => {
          creating = true;
          errorMsg = "";
          return async ({ result }) => {
            creating = false;
            if (result.type === "success") {
              open = false;
              await goto(profileUrl);
            } else if (result.type === "failure") {
              errorMsg = (result.data as any)?.error ?? $t("live-reading.assign.error");
            }
          };
        }}>
        <input type="hidden" name="dua_slug" value={dua.slug} />
        <input type="hidden" name="dua_title" value={duaTitleJson} />

        <div class="space-y-1">
          <Label for="cs-name" class="font-semibold">{$t("live-reading.assign.new-heading")}</Label>
          <Input
            id="cs-name"
            name="name"
            bind:value={name}
            placeholder={$t("live-reading.assign.name-placeholder")}
            required />
        </div>
        <Button type="submit" class="w-full" disabled={creating}>
          {creating ? $t("live-reading.assign.creating") : $t("live-reading.assign.create-button")}
        </Button>
      </form>

      {#if errorMsg}
        <p class="text-sm text-destructive">{errorMsg}</p>
      {/if}
    </div>
  </DialogContent>
</Dialog>
