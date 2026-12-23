<script setup lang="ts">
// A window where code writes itself, one snippet after the other.
const props = withDefaults(
  defineProps<{
    snippets: CodeSnippet[]
    hasLineNumbers?: boolean
  }>(),
  { hasLineNumbers: false }
)

const { textIndex, typedLength } = useTypewriter(props.snippets.map(({ code }) => code))

const highlightedSnippets = props.snippets.map(({ code }) => code.split('\n').map(highlight))
const lineCount = Math.max(...highlightedSnippets.map(lines => lines.length))

const typedLines = computed(() => {
  const lines: CodeToken[][] = []
  let remaining = typedLength.value

  for (const tokens of highlightedSnippets[textIndex.value]!) {
    if (remaining < 0) break
    lines.push(cutTokens(tokens, remaining))
    remaining -= tokens.reduce((length, { text }) => length + text.length, 0) + '\n'.length
  }
  return lines
})

function cutTokens(tokens: CodeToken[], length: number) {
  let remaining = length
  return tokens.flatMap(({ text, kind }) => {
    const visible = text.slice(0, Math.max(remaining, 0))
    remaining -= text.length
    return visible ? [{ text: visible, kind }] : []
  })
}
</script>

<template>
  <div class="code-window" aria-hidden="true">
    <div class="code-tabs">
      <span v-for="(snippet, index) in snippets" :key="snippet.title" :class="{ 'is-active': index === textIndex }">
        {{ snippet.title }}
      </span>
    </div>
    <div class="code-body" :class="{ 'has-line-numbers': hasLineNumbers }" :style="{ '--line-count': lineCount }">
      <div v-for="(tokens, line) in typedLines" :key="line" class="code-line">
        <span v-for="(token, index) in tokens" :key="index" :class="`is-${token.kind}`">{{ token.text }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.code-window {
  backdrop-filter: blur(14px);
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  border: 1px solid var(--line);
  border-radius: 0.875rem;
  box-shadow: 0 2rem 4rem -2rem rgb(2 12 18 / 0.65);
  font-family: var(--font-code);
  font-size: var(--code-size, 0.8125rem);
  overflow: hidden;
  text-align: left;
}

.code-tabs {
  border-bottom: 1px solid var(--line);
  color: var(--text-muted);
  display: flex;
}

.code-tabs span {
  padding: 0.5rem 0.875rem;
  transition: background 300ms ease, color 300ms ease;
  white-space: nowrap;
}

.code-tabs .is-active {
  background: var(--surface-raised);
  color: var(--text);
}

/* The height is known in advance, so nothing moves while the code is typed. */
.code-body {
  --line-height: 1.6em;

  counter-reset: line;
  line-height: var(--line-height);
  min-height: calc(var(--line-count) * var(--line-height) + 1.75rem);
  padding: 0.875rem;
}

.code-line {
  min-height: var(--line-height);
  white-space: pre;
}

.has-line-numbers .code-line::before {
  color: var(--text-muted);
  content: counter(line);
  counter-increment: line;
  display: inline-block;
  margin-right: 1rem;
  opacity: 0.55;
  text-align: right;
  width: 1.25rem;
}

.code-line:last-child::after {
  animation: blink 1.1s steps(2, jump-none) infinite;
  background: var(--accent);
  content: '';
  display: inline-block;
  height: 1.15em;
  margin-left: 1px;
  vertical-align: text-bottom;
  width: 0.55em;
}

.is-keyword,
.is-tag {
  color: var(--azure);
}

.is-string,
.is-output {
  color: var(--accent);
}

.is-call {
  color: color-mix(in srgb, var(--sun) 75%, var(--text));
}

.is-prompt {
  color: var(--text-muted);
}

@keyframes blink {
  to { opacity: 0; }
}
</style>
