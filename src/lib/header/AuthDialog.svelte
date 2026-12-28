<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import * as Popover from "$lib/components/ui/popover/index.js";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import { page } from "$app/state";
  import { LogOut, Mail, MailCheck, MailX } from "@lucide/svelte";

  let { user } = $props();
  const isLoggedIn = $derived(!user);
  let email = $state("");
  let success = $state(null);
  let errorMessage = $state("");
  let code = $state("");
  let codeError = $state("");

  async function login() {
    const res = await fetch("/en/auth/login?redirectTo=" + page.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    let { success: responseSuccess, error: responseError } = await res.json();
    success = responseSuccess;
    errorMessage = responseError;
  }

  async function logout() {
    const res = await fetch("/en/auth/logout", { method: "POST" });
    const data = await res.json();

    if (data.success) {
      location.reload();
    } else {
      console.error("Logout error:", data.error);
    }
  }

  async function verifyCode() {
    codeError = "";
    const res = await fetch("/en/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, token: code }),
    });

    const data = await res.json();
    if (data.success) {
      location.reload();
    } else {
      codeError = data.error;
    }
  }

  function onClose() {
    email = "";
    success = null;
    errorMessage = "";
    code = "";
    codeError = "";
  }
</script>

<Popover.Content onInteractOutside={onClose} class="w-[340px] px-6 py-4 text-sm">
  {#if isLoggedIn}
    {#if success === null}
      <h2 class="text-center text-lg font-semibold">Willkommen!</h2>

      <div class="mt-4 space-y-4">
        <div class="space-y-2">
          <Label for="email">Email-Adresse</Label>
          <Input id="email" name="email" type="email" bind:value={email} placeholder="you@example.com" required />
          {#if errorMessage}
            <p class="text-sm text-muted-foreground text-red-500">{errorMessage}</p>
          {/if}
        </div>

        <Button class="w-full gap-2" onclick={login}>
          <Mail class="h-4 w-4" /> Login Link senden
        </Button>
      </div>
    {:else if success === true}
      <div class="flex flex-col items-center space-y-3 text-center">
        <MailCheck class="h-8 w-8 text-green-600" />
        <h2 class="text-lg font-semibold">E-Mail gesendet!</h2>
        <p class="">
          Wir haben einen Login-Link an <strong>{email}</strong> gesendet.<br />
          Du kannst auch den Code aus der E-Mail direkt eingeben.
        </p>
        <div class="w-full space-y-2 text-left">
          <Label for="code">Code aus der E-Mail</Label>
          <Input
            id="code"
            name="code"
            type="text"
            inputmode="numeric"
            bind:value={code}
            placeholder="123456"
            maxlength={6} />
          {#if codeError}
            <p class="text-sm text-red-500">{codeError}</p>
          {/if}
        </div>
        <Button class="w-full" onclick={verifyCode}>Code bestätigen</Button>
      </div>
    {:else}
      <div class="flex flex-col items-center space-y-3 text-center">
        <MailX class="h-8 w-8 text-red-500" />
        <h2 class="text-lg font-semibold">Etwas ist schiefgelaufen</h2>
        <p class="text-sm text-muted-foreground">{errorMessage}</p>
        <Button
          class="mt-2"
          onclick={() => {
            success = null;
            errorMessage = "";
          }}>
          Erneut versuchen
        </Button>
      </div>
    {/if}
  {:else}
    <div class="space-y-4 text-center">
      <h2 class="text-lg font-semibold">Willkommen zurück!</h2>
      <p class="text-sm text-muted-foreground">Eingeloggt als<br /><strong>{user?.email}</strong></p>
      <Button class="w-full gap-2 bg-red-500 text-white hover:bg-red-600" onclick={logout}>
        <LogOut class="h-4 w-4" /> Logout
      </Button>
    </div>
  {/if}
</Popover.Content>
