<script setup lang="ts">
/** The rooms of the signed-in host: create, programme, start, flyer, rename, delete. */
const props = defineProps<{ startWith?: string }>();
const { t } = useI18n();
const { supabase, user } = useAuth();
const { host, live } = useLive();
const { list } = useDuas();
const { data: duas } = useAsyncData("all-duas", () => list(), { lazy: true });
const nameOf = (slug: string) => {
  const d = duas.value?.find((x) => x.slug === slug);
  return d ? duaName(d.title, slug) : slug;
};

interface OwnRoom {
  id: string;
  code: string;
  name: string;
  dua_slug: string | null;
  program: string[];
}
const rooms = ref<OwnRoom[] | null>(null);
const failed = ref(false);
const table = async () => (await supabase()).from("live_reading_sessions");
async function load() {
  failed.value = false;
  const { data, error } = await (await table()).select("id,code,name,dua_slug,program").order("created_at");
  failed.value = !!error;
  if (data) rooms.value = data as OwnRoom[];
}
onMounted(load);

const name = ref("");
const busy = ref(false);
async function create() {
  if (!name.value.trim() || busy.value) return;
  busy.value = true;
  let error;
  // The code may be taken: try another one
  for (let i = 0; i < 4; i++) {
    ({ error } = await (
      await table()
    ).insert({
      user_id: user.value!.id,
      code: roomCode(),
      name: name.value.trim().slice(0, 80),
      program: props.startWith ? [props.startWith] : [],
    }));
    if (error?.code !== "23505") break;
  }
  busy.value = false;
  failed.value = !!error;
  if (error) return;
  name.value = "";
  await load();
}
async function change(room: OwnRoom, values: Partial<Pick<OwnRoom, "name" | "program">>) {
  const before = { name: room.name, program: room.program };
  Object.assign(room, values);
  const { error } = await (await table()).update(values).eq("id", room.id);
  failed.value = !!error;
  if (error) Object.assign(room, before);
}
const add = (room: OwnRoom, slug: string) =>
  room.program.includes(slug) || change(room, { program: [...room.program, slug] });
function move(room: OwnRoom, i: number) {
  const program = [...room.program];
  program.splice(i - 1, 0, ...program.splice(i, 1));
  void change(room, { program });
}
const deleting = ref("");
async function drop(room: OwnRoom) {
  if (deleting.value !== room.id) return (deleting.value = room.id);
  const { error } = await (await table()).delete().eq("id", room.id);
  failed.value = !!error;
  if (!error) await load();
}
const first = (room: OwnRoom) => props.startWith ?? room.program[0] ?? room.dua_slug;
</script>

<template>
  <div class="rooms">
    <p v-if="failed" class="form-error" role="alert">{{ t("live.failed") }}</p>
    <article v-for="room in rooms ?? []" :key="room.id" class="room">
      <header>
        <input
          :value="room.name"
          class="room__name"
          maxlength="80"
          :aria-label="t('live.roomName')"
          @change="change(room, { name: ($event.target as HTMLInputElement).value.trim() || room.name })"
        />
        <span class="room__code" dir="ltr">{{ room.code }}</span>
      </header>
      <ol v-if="room.program.length" class="program">
        <li v-for="(slug, i) in room.program" :key="slug">
          <span>{{ nameOf(slug) }}</span>
          <button
            v-if="i"
            type="button"
            class="icon-btn"
            :aria-label="t('live.moveUp', { name: nameOf(slug) })"
            @click="move(room, i)"
          >
            <i class="pi pi-arrow-up" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="icon-btn"
            :aria-label="t('live.remove', { name: nameOf(slug) })"
            @click="change(room, { program: room.program.filter((s) => s !== slug) })"
          >
            <i class="pi pi-times" aria-hidden="true" />
          </button>
        </li>
      </ol>
      <DuaPicker :label="t('live.addText')" @pick="add(room, $event.slug)" />
      <footer>
        <Button
          class="room__start"
          :label="live.code === room.code ? t('live.running') : t('live.start')"
          :disabled="!first(room) || live.code === room.code"
          @click="host(room, first(room)!)"
        />
        <NuxtLinkLocale :to="`/live/${room.code}/flyer`" class="chip">
          <i class="pi pi-qrcode" aria-hidden="true" />{{ t("live.flyer") }}
        </NuxtLinkLocale>
        <button type="button" class="chip" @click="drop(room)">
          <i class="pi pi-trash" aria-hidden="true" />{{
            deleting === room.id ? t("live.reallyDelete") : t("live.delete")
          }}
        </button>
      </footer>
    </article>
    <form v-if="rooms" class="field" @submit.prevent="create">
      <InputText v-model="name" maxlength="80" :placeholder="t('live.newRoom')" :aria-label="t('live.newRoom')" />
      <Button type="submit" :label="t('live.create')" :loading="busy" />
    </form>
  </div>
</template>
