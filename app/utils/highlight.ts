export interface CodeToken {
  text: string
  kind: string
}

// One named group per kind of token. What matches none of them stays plain.
const TOKEN_PATTERN = new RegExp([
  /(?<output>✓.*)/,
  /(?<prompt>^\$)/,
  /(?<string>'[^']*'|"[^"]*")/,
  /(?<keyword>\b(?:const|await|true|contract|function|external|public|address|setup)\b)/,
  /(?<call>\b\w+(?=\())/,
  /(?<tag><\/?[\w-]+|\/?>)/
].map(({ source }) => source).join('|'), 'gu')

/** Splits a line of code into coloured tokens. Meant for the short snippets of the hero, not as a parser. */
export function highlight(line: string): CodeToken[] {
  const tokens: CodeToken[] = []
  let end = 0

  for (const match of line.matchAll(TOKEN_PATTERN)) {
    if (match.index > end) tokens.push({ text: line.slice(end, match.index), kind: 'plain' })
    const [kind = 'plain'] = Object.entries(match.groups ?? {}).find(([, text]) => text) ?? []
    tokens.push({ text: match[0], kind })
    end = match.index + match[0].length
  }
  if (end < line.length) tokens.push({ text: line.slice(end), kind: 'plain' })

  return tokens
}
