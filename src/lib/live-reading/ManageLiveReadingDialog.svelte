<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "$lib/components/ui/dialog";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import { settingsStore } from "$lib/settings/settings.store";
  import { liveReadingStore } from "$lib/live-reading/live-reading.store";
  import { leaveLiveReadingRoom } from "$lib/live-reading/live-reading.utils";
  import { supabase } from "$lib/supabase.config";
  import { goto } from "$app/navigation";
  import SvgQR from "@svelte-put/qr/svg/QR.svelte";
  import { Copy, Users, X } from "@lucide/svelte";
  import logo from "$lib/assets/duas-pro-logo.png";
  import { PUBLIC_BASE_URL } from "$env/static/public";
  import { t, tHtml } from "$lib/translations/i18n";

  let copied = $state(false);
  let qrSize = 150;
  let dialogOpen = $state(false);
  let inputCode = $state("");
  let isInputError = $state(false);
  let notFound = $state(false);
  let checking = $state(false);

  const CODE_LENGTH = 5;
  const tooLong = $derived(inputCode.trim().length > CODE_LENGTH);

  // Manually entered codes must exist in the DB. If so, always send the participant to
  // the public live-reading landing page first (never join the realtime channel directly).
  async function validateAndJoinLiveReading() {
    const code = inputCode.trim().toUpperCase();
    isInputError = false;
    notFound = false;
    if (!code) {
      isInputError = true;
      return;
    }
    if (tooLong) {
      return;
    }
    checking = true;
    const { data, error } = await supabase.rpc("get_live_reading_room", { p_code: code });
    checking = false;
    const room = Array.isArray(data) ? data[0] : data;
    if (error || !room) {
      notFound = true;
      return;
    }
    dialogOpen = false;
    await goto(`/${$settingsStore.systemLanguage}/live/${code}`);
  }

  function endLiveReadingAndCloseDialog() {
    leaveLiveReadingRoom();
    dialogOpen = false;
  }

  function copyLiveReadingLink(link: string) {
    navigator.clipboard.writeText(link);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }

  const liveReadingLink = $derived(
    $liveReadingStore.liveReadingRoomCode
      ? `${PUBLIC_BASE_URL}/${$settingsStore.systemLanguage}/live/${$liveReadingStore.liveReadingRoomCode}`
      : "",
  );
</script>

<Dialog bind:open={dialogOpen}>
  <DialogTrigger>
    <Button variant="ghost" size="sm">
      {#if !$liveReadingStore.inLiveReadingRoom}
        <Users class="h-4 w-4 px-0" />
        <span>{$t("live-reading.title")}</span>
      {:else}
        <div class="flex items-center space-x-2">
          <!-- Roter Punkt als Live-Indikator -->
          <div
            class="h-2 w-2 animate-pulse rounded-full {!$liveReadingStore.isHostOnline
              ? 'bg-yellow-500'
              : 'bg-red-500'}">
          </div>
          <span class="font-semibold {!$liveReadingStore.isHostOnline ? 'text-yellow-500' : 'text-red-500'}">
            {$t("live-reading.live")}
          </span>
          <span class="hidden text-sm font-medium md:inline">
            <!-- eslint-disable svelte/no-at-html-tags -- markup comes from our translation strings, values are escaped by $tHtml -->
            • {@html $tHtml("live-reading.code.template", { code: $liveReadingStore.liveReadingRoomCode })}
            • {@html $tHtml("live-reading.participants", { count: $liveReadingStore.participantsNumber })}
            <!-- eslint-enable svelte/no-at-html-tags -->
            • {$t("live-reading.host.status", {
              status: $liveReadingStore.isHostOnline ? $t("live-reading.host.online") : $t("live-reading.host.offline"),
            })}
          </span>
        </div>
      {/if}
    </Button>
  </DialogTrigger>

  <DialogContent class="max-h-[90vh] overflow-y-auto sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>{$t("live-reading.title")}</DialogTitle>
    </DialogHeader>
    <div class="grid gap-4">
      <!-- TODO: Uncomment if the link is working. Link should show a full explanation page of Live -->
      <!-- <a
        href="/{$settingsStore.systemLanguage}/how-to-live-reading"
        class="text-sm text-blue-600 hover:underline focus:outline-none">
        {$t("live-reading.how-to.title")}
      </a> -->

      {#if !$liveReadingStore.inLiveReadingRoom}
        <div class="rounded-lg border p-4">
          <Label for="inputc" class="text-sm font-medium">{$t("live-reading.join.label")}</Label>
          <Input
            id="inputc"
            bind:value={inputCode}
            placeholder={$t("live-reading.placeholder")}
            class="mb-3 mt-1 w-full {isInputError || tooLong ? 'border-red-500' : 'border-gray-300'}"
            onkeydown={(event) => event.key === "Enter" && validateAndJoinLiveReading()} />
          {#if isInputError}
            <p class="mb-3 text-xs text-red-500">{$t("live-reading.join.validation")}</p>
          {/if}
          {#if tooLong}
            <p class="mb-3 text-xs text-red-500">{$t("live-reading.join.too-long")}</p>
          {/if}
          {#if notFound}
            <p class="mb-3 text-xs text-red-500">{$t("live-reading.join.not-found")}</p>
          {/if}
          <p class="mb-3 text-xs text-gray-500">{$t("live-reading.join.spelling")}</p>
          <Button onclick={validateAndJoinLiveReading} disabled={checking || tooLong} class="w-full">
            {checking ? $t("live-reading.join.checking") : $t("live-reading.join.button")}
          </Button>
        </div>
        <p class="text-xs text-gray-500">{$t("live-reading.create.profile-hint")}</p>
      {:else}
        <div class="text-center">
          <p class="text-sm text-gray-600">{$t("live-reading.code.label")}</p>
          <p class="text-2xl font-semibold">{$liveReadingStore.liveReadingRoomCode}</p>
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- markup comes from our translation strings, values are escaped by $tHtml -->
          <p>{@html $tHtml("live-reading.participants", { count: $liveReadingStore.participantsNumber })}</p>
          {#if $liveReadingStore.isHost}
            <p>{$t("live-reading.active.participation.host")}</p>
          {/if}
          <p>
            <!-- eslint-disable-next-line svelte/no-at-html-tags -- markup comes from our translation strings, values are escaped by $tHtml -->
            {@html $tHtml("live-reading.active.hostStatus", {
              status: $liveReadingStore.isHostOnline ? $t("live-reading.host.online") : $t("live-reading.host.offline"),
            })}
          </p>
        </div>
        <div class="flex justify-center">
          <SvgQR data={liveReadingLink} {logo} width={qrSize} height={qrSize} />
        </div>
        <div>
          <Label for="link" class="mb-1 block">{$t("live-reading.active.inviteLinkLabel")}</Label>
          <div class="flex flex-row">
            <Input id="link" value={liveReadingLink} readonly class="mb-2 sm:mb-0" />
            <Button onclick={() => copyLiveReadingLink(liveReadingLink)} class="whitespace-nowrap px-3">
              <Copy class="h-4 w-4" />
            </Button>
          </div>
          {#if copied}
            <span class="ml-2 text-sm text-gray-600">{$t("live-reading.active.copied")}</span>
          {/if}
        </div>
        {#if !$liveReadingStore.isHost}
          <div class="flex items-center justify-between rounded-lg border p-4">
            <div class="pr-4">
              <Label for="follow-host" class="text-sm font-medium">
                {$t("live-reading.active.followHost.label")}
              </Label>
              <p class="mt-1 text-xs text-gray-500">{$t("live-reading.active.followHost.description")}</p>
            </div>
            <Switch id="follow-host" bind:checked={$settingsStore.followHost} />
          </div>
        {/if}
        <Button variant="destructive" onclick={endLiveReadingAndCloseDialog}>
          <X class="mr-2 h-4 w-4" />
          {$t("live-reading.active.leave")}
        </Button>
      {/if}
    </div>
  </DialogContent>
</Dialog>
