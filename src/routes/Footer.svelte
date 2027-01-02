<script>
  import { settingsStore } from "$lib/settings/settings.store";
  import { t } from "$lib/translations/i18n";
</script>

<footer class="bg-gray-900 pb-20 pt-12 text-gray-300">
  <div class="mx-auto max-w-6xl px-4">
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
      <!-- Navigation -->
      <!-- <div>
        <h3 class="mb-3 text-lg font-semibold text-white">Navigation</h3>
        <ul class="space-y-2">
          <li><a href="/duas" class="hover:text-white">Duas</a></li>
          <li><a href="/tags" class="hover:text-white">Tags</a></li>
          <li><a href="/blog" class="hover:text-white">Blog</a></li>
        </ul>
      </div> -->

      <!-- Social Media -->
      <div>
        <h3 class="mb-3 text-lg font-semibold text-white">{$t("footer.social-media")}</h3>
        <ul class="space-y-2">
          <li>
            <a
              href="https://www.instagram.com/duaspro/"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white">
              Instagram
            </a>
          </li>
          <li>
            <a
              href="https://www.tiktok.com/@duas.pro"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white">
              TikTok
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/@duaspro"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white">
              YouTube
            </a>
          </li>
          <li>
            <a
              href="https://www.facebook.com/people/Duaspro/61575336283297/"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white">
              Facebook
            </a>
          </li>
          <li>
            <a href="https://x.com/duas_pro" target="_blank" rel="noopener noreferrer" class="hover:text-white">
              Twitter / X
            </a>
          </li>
        </ul>
      </div>

      <!-- Kontakt -->
      <div>
        <h3 class="mb-3 text-lg font-semibold text-white">{$t("footer.info")}</h3>
        <ul class="space-y-2">
          <li>
            <a
              href="https://forms.gle/PXRZ8y2fUYiymvnr9"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white">
              {$t("footer.contact")}
            </a>
          </li>
          <li>
            <a href="/{$settingsStore.systemLanguage}/privacy-policy" class="hover:text-white">
              {$t("footer.privacy-policy")}
            </a>
          </li>
          <li>
            <!-- German legal term, the same in every language -->
            <a href="/{$settingsStore.systemLanguage}/imprint" class="hover:text-white">Impressum</a>
          </li>
          <li>
            <a href="/{$settingsStore.systemLanguage}/blog" class="hover:text-white">{$t("nav.blog")}</a>
          </li>
          <!-- <li><a href="/about" class="hover:text-white">FAQ</a></li>
          <li><a href="/about" class="hover:text-white">API</a></li> -->
        </ul>
      </div>

      <!-- Logo + No Copyright -->
      <div class="flex flex-col items-start">
        <a href="/" class="text-xl font-bold transition-colors hover:text-primary">duas.pro</a>
        <p class="text-sm text-gray-400">No Copyright</p>
      </div>
    </div>
  </div>
</footer>
