<script lang="ts">
  import { Dialog, DialogContent, DialogHeader, DialogTitle } from "$lib/components/ui/dialog";
  import { howToLiveReadingDialogStore } from "./live-reading.store";
  import LiveReadingFaq from "./LiveReadingFaq.svelte";
  import { t } from "$lib/translations/i18n";
</script>

<Dialog bind:open={$howToLiveReadingDialogStore}>
  <DialogContent class="max-h-[90vh] overflow-y-auto sm:max-w-[480px]">
    <DialogHeader class="mb-2">
      <DialogTitle>{$t("live-reading.how-to.title")}</DialogTitle>
    </DialogHeader>
    <LiveReadingFaq />
  </DialogContent>
</Dialog>
