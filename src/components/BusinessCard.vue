<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import {
  Search,
  Bug,
  ClipboardCheck,
  Headset,
  ChartNoAxesCombined,
  Cpu,
  CodeXml,
  GitBranch,
  SquareTerminal,
  X,
} from '@lucide/vue'
import { useProfile } from '../services/profileService'

const props = withDefaults(
  defineProps<{ slug: string; portfolioUrl?: string | null; locale?: string }>(),
  { locale: 'en' },
)
const { profile, status } = useProfile(
  () => props.slug,
  () => props.locale,
)
const statusReady = ref(false)
const statusMessage = ref('')
const pendingMessages = {
  loading: 'Loading profile…',
  unavailable: 'Profile unavailable.',
}

watch([status, statusReady], ([currentStatus, ready], [previousStatus, wasReady]) => {
  if (ready) {
    const finishedLoading = wasReady && previousStatus === 'loading'
    statusMessage.value =
      currentStatus === 'ready'
        ? finishedLoading
          ? 'Profile loaded.'
          : ''
        : pendingMessages[currentStatus]
  }
})

onMounted(async () => {
  await nextTick()
  statusReady.value = true
})

const cardElement = ref<HTMLElement>()
const qr = ref('')
const qrPending = ref(false)
const downloadTarget = computed(() => qrPending.value ? undefined : cardElement.value)

defineExpose({ downloadTarget })

function webUrl(url: string | null | undefined) {
  const parsed = url && /^https?:\/\//i.test(url) && URL.canParse(url) ? new URL(url) : null
  return parsed && !parsed.username && !parsed.password ? parsed.href : ''
}

const portfolio = computed(() => webUrl(profile.value?.contact.websiteUrl))
const qrUrl = computed(() => webUrl(props.portfolioUrl ?? profile.value?.contact.websiteUrl))
const emailLink = computed(() => {
  const email = profile.value?.contact.email
  return email && /^[^\s@]+@[^\s@]+$/.test(email)
    ? 'mailto:' + encodeURIComponent(email).replace('%40', '@')
    : ''
})
const phoneLink = computed(() => {
  const phone = profile.value?.contact.phone
  return phone && /^\+?[\d ().-]+$/.test(phone) && /\d/.test(phone)
    ? 'tel:' + phone.replace(/[ ().-]/g, '')
    : ''
})
const skills = [
  { label: 'Research', icon: Search },
  { label: 'Coding', icon: null },
  { label: 'Debugging', icon: Bug },
  { label: 'Testing', icon: ClipboardCheck },
  { label: 'Support', icon: Headset },
  { label: 'Performance', icon: ChartNoAxesCombined },
  { label: 'Artificial Intelligence', icon: Cpu },
]
const properties = computed<[string, string | null | undefined, string?][]>(() => [
  ['Name', profile.value?.fullName],
  ['Email', profile.value?.contact.email, emailLink.value],
  ['Phone', profile.value?.contact.phone, phoneLink.value],
  ['Portfolio', props.portfolioUrl, portfolio.value],
])

watch(
  qrUrl,
  async (url, _, onCleanup) => {
    let active = true
    onCleanup(() => {
      active = false
    })
    qr.value = ''
    qrPending.value = Boolean(url)
    if (url) {
      try {
        const { toDataURL } = await import('qrcode')
        const image = await toDataURL(url, {
          width: 320,
          margin: 4,
          errorCorrectionLevel: 'M',
          color: { dark: '#d4dfed', light: '#06131d' },
        })
        if (active) qr.value = image
      } catch {
        if (active) console.warn('business_card_qr_generation_failed')
      } finally {
        if (active) qrPending.value = false
      }
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="card-container">
    <p
      class="profile-status"
      :class="{ 'profile-status-hidden': status === 'ready' }"
      role="status"
    >
      {{ statusMessage }}
    </p>
    <article v-if="profile" ref="cardElement" class="developer-card" :aria-label="profile.fullName">
      <header class="header">
        <div class="ide-logo"><CodeXml /></div>
        <div class="tab">
          <svg
            class="csharp"
            viewBox="0 0 24 24"
            role="img"
            aria-label="C sharp"
            fill="none"
            stroke="var(--cyan)"
            stroke-linecap="round"
          >
            <path d="M10.5 7.2a5.5 5.5 0 1 0 0 9.6" stroke-width="2" />
            <path
              d="M15.7 8.2l-1.3 7.6m4.8-7.6-1.3 7.6m-4.3-5.2H20m-6.9 2.8h6.4"
              stroke-width="1.5"
            />
          </svg>
          <span class="file-name">SoftwareEngineer.cs</span><X class="close" />
        </div>
      </header>
      <aside class="skills" aria-label="Professional skills">
        <div
          v-for="skill in skills"
          :key="skill.label"
          class="skill"
          :title="skill.label"
          role="img"
          :aria-label="skill.label"
        >
          <component :is="skill.icon" v-if="skill.icon" />
          <span v-else class="binary">010<br />101</span>
        </div>
      </aside>
      <div class="vertical-scroll" aria-hidden="true"><span /></div>
      <div class="workspace">
        <div class="editor" role="group" aria-label="C sharp source code">
          <div class="line">
            <span class="number">1</span
            ><span class="comment">// Creating value by turning ideas into reality.</span>
          </div>
          <div class="line">
            <span class="number">2</span
            ><span class="comment">// Always driven by curiosity and guided by logic.</span>
          </div>
          <div class="line">
            <span class="number">3</span
            ><span
              ><span class="keyword">public sealed record</span>&#32;<span class="type"
                >SoftwareEngineer</span
              ></span
            >
          </div>
          <div class="line"><span class="number">4</span><span>{</span></div>
          <div v-for="([name, value, href], i) in properties" :key="name" class="line">
            <span class="number">{{ i + 5 }}</span>
            <span class="property"
              ><span class="keyword">public string</span
              ><span class="property-name">{{ name }} </span><span class="operator"> =&gt; </span
              ><span class="string"
                >&quot;<a v-if="href" :href="href">{{ value }}</a
                ><template v-else>{{ value }}</template
                >&quot;;</span
              ></span
            >
          </div>
          <div class="line"><span class="number">9</span><span>}</span></div>
        </div>
        <div class="lower">
          <section class="terminal" aria-label="Build output">
            <header><SquareTerminal /> <span>TERMINAL</span><X class="close" /></header>
            <div class="terminal-body">
              <div class="command">❯ dotnet build</div>
              <div class="success">Build succeeded. 0 Warning(s). 0 Error(s).</div>
            </div>
          </section>
          <a v-if="qr" class="qr" :href="qrUrl" aria-label="Open QR code destination"
            ><img :src="qr" alt=""
          /></a>
          <div v-else-if="qrUrl" class="qr" aria-hidden="true" />
        </div>
        <footer class="status">
          <span class="branch"><GitBranch /> RS/new-feature</span><span class="separator" />
          <div class="horizontal-scroll" aria-hidden="true"><span /></div>
        </footer>
      </div>
    </article>
  </div>
</template>

<style scoped>
.card-container {
  container-type: inline-size;
  width: 100%;
  max-width: 1600px;
  margin: auto;
}
.profile-status {
  font-family: system-ui, sans-serif;
  text-align: center;
  margin: 0.75rem 0;
}
.profile-status:empty,
.profile-status-hidden {
  margin: 0;
}
.profile-status-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.developer-card {
  --bg: #06131d;
  --border: #8493ad;
  --ink: #d4dfed;
  --cyan: #00bce9;
  --teal: #00ddbb;
  --green: #65dc65;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  border: 0.19cqw solid var(--border);
  border-radius: 2.2cqw;
  overflow: hidden;
  background: var(--bg);
  color: var(--ink);
  font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
  font-size: max(0.875rem, 2.04cqw);
  line-height: 1.28;
}
.developer-card * {
  box-sizing: border-box;
}
.header {
  min-height: 6.8cqw;
  display: flex;
  border-bottom: 0.15cqw solid var(--border);
}
.ide-logo {
  width: 8.6%;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: var(--cyan);
}
.ide-logo svg {
  width: 4.7cqw;
  height: 4.7cqw;
}
.tab {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 2cqw;
  border-left: 1.45cqw solid var(--teal);
  border-right: 0.15cqw solid var(--border);
  border-top-right-radius: 2.2cqw;
  padding: 0 2cqw 0 3cqw;
  background: #0c1b27;
  font-size: 2.35cqw;
  color: #f4f6fa;
}
.file-name {
  overflow-wrap: anywhere;
}
.csharp {
  width: 3.8cqw;
  height: 3.8cqw;
  flex-shrink: 0;
}
.close {
  width: 2cqw;
  height: 2cqw;
  flex-shrink: 0;
}
.skills {
  position: absolute;
  top: 14%;
  bottom: 4%;
  left: 2.1%;
  width: 5%;
  display: flex;
  flex-direction: column;
}
.skill {
  flex: 1;
  display: grid;
  place-items: center;
  border-bottom: 0.12cqw solid #425467;
}
.skill:last-child {
  border: 0;
}
.skill svg {
  width: 3.8cqw;
  height: 3.8cqw;
  stroke-width: 1.7;
}
.binary {
  font-size: 1.95cqw;
  line-height: 1.05;
  text-align: center;
}
.vertical-scroll,
.horizontal-scroll {
  background: #42566d;
  border-radius: 1cqw;
  overflow: hidden;
}
.vertical-scroll {
  position: absolute;
  left: 8.7%;
  top: 16%;
  bottom: 4%;
  width: 0.65cqw;
}
.vertical-scroll span,
.horizontal-scroll span {
  display: block;
  background: var(--cyan);
  border-radius: inherit;
}
.vertical-scroll span {
  height: 11%;
}
.workspace {
  min-height: 47cqw;
  margin: 1.4cqw 2.2% 1.6cqw 11%;
  display: flex;
  flex-direction: column;
}
.editor {
  flex: 1;
}
.line {
  display: flex;
  align-items: baseline;
  white-space: normal;
  min-height: 2.7cqw;
}
.number {
  flex: 0 0 7.2cqw;
  text-align: center;
  color: #8999b6;
  user-select: none;
}
.comment {
  color: var(--green);
  font-style: italic;
}
.keyword {
  color: var(--cyan);
}
.type,
.command,
.branch {
  color: var(--teal);
}
.string {
  color: #ffd35e;
  overflow-wrap: anywhere;
}
.string a {
  color: inherit;
}
.developer-card a:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: 2px;
}
.property {
  display: inline-flex;
  align-items: baseline;
  min-width: 0;
  margin-left: 0.45cqw;
  padding-left: 3.4cqw;
  border-left: 0.1cqw solid #52647a;
}
.property > .keyword {
  flex-shrink: 0;
  margin-inline-end: 1ch;
}
.property-name {
  display: inline-block;
  flex: 0 0 9ch;
}
.operator {
  flex-shrink: 0;
  white-space: pre;
}
.lower {
  display: flex;
  align-items: center;
  gap: 1.2cqw;
}
.terminal {
  flex: 1;
  min-width: 0;
  border: 0.15cqw solid var(--border);
  border-radius: 1.3cqw;
  overflow: hidden;
}
.terminal header {
  display: flex;
  align-items: center;
  gap: 0.7cqw;
  background: #0c1b27;
  border-bottom: 0.12cqw solid var(--border);
  padding: 0.65cqw 1.4cqw;
  font-size: 1.65cqw;
}
.terminal header svg {
  width: 1.9cqw;
  height: 1.9cqw;
}
.terminal header .close {
  margin-left: auto;
}
.terminal-body {
  padding: 0.8cqw 1.4cqw;
  font-size: 1.85cqw;
}
.success {
  color: var(--green);
}
.qr {
  width: 12.8cqw;
  flex-shrink: 0;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
}
.qr img {
  display: block;
  width: 100%;
  height: auto;
  image-rendering: pixelated;
}
.status {
  display: flex;
  align-items: center;
  gap: 1.3cqw;
  margin-top: 0.9cqw;
  padding-right: 14cqw;
  font-size: 1.8cqw;
}
.branch {
  display: flex;
  align-items: center;
  gap: 0.6cqw;
}
.branch svg {
  width: 2cqw;
  height: 2cqw;
}
.separator {
  width: 0.12cqw;
  height: 1.8cqw;
  background: #42566d;
}
.horizontal-scroll {
  flex: 1;
  height: 0.65cqw;
}
.horizontal-scroll span {
  width: 19%;
  height: 100%;
}
@container (max-width: 600px) {
  .developer-card {
    font-size: 0.875rem;
    border-radius: 12px;
  }
  .header {
    height: auto;
    min-height: 44px;
  }
  .ide-logo {
    width: 44px;
  }
  .ide-logo svg,
  .csharp {
    width: 20px;
    height: 20px;
  }
  .tab {
    gap: 8px;
    padding-inline: 8px;
    font-size: 0.875rem;
  }
  .close {
    width: 12px;
    height: 12px;
  }
  .skills {
    position: static;
    width: auto;
    margin-inline: 12px;
    flex-direction: row;
    border-bottom: 1px solid #425467;
  }
  .skill {
    min-height: 32px;
    border: 0;
  }
  .skill svg {
    width: 18px;
    height: 18px;
  }
  .binary {
    font-size: 0.625rem;
  }
  .vertical-scroll,
  .number,
  .property > .keyword,
  .operator {
    display: none;
  }
  .workspace {
    min-height: 0;
    margin: 0;
    padding: 12px;
    gap: 12px;
  }
  .property {
    margin-left: 0;
    padding-left: 8px;
  }
  .property-name {
    flex: 0 0 10ch;
  }
  .lower {
    flex-wrap: wrap;
    gap: 8px;
  }
  .terminal {
    min-width: 160px;
  }
  .terminal header,
  .terminal-body {
    padding: 4px 8px;
    font-size: 0.75rem;
  }
  .terminal header svg {
    width: 12px;
    height: 12px;
  }
  .qr {
    width: 72px;
    min-height: 72px;
  }
  .status {
    padding-right: 0;
    font-size: 0.75rem;
  }
  .branch svg {
    width: 12px;
    height: 12px;
  }
}
@media print {
  .profile-status {
    display: none;
  }
  .developer-card {
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
}
</style>
