export type LexicalNode = Record<string, unknown> & { type: string; version: number }

export type LexicalContent = {
  root: {
    type: 'root'
    children: LexicalNode[]
    direction: 'ltr'
    format: ''
    indent: 0
    version: 1
  }
}

export function textNode(text: string, format: number = 0): LexicalNode {
  return {
    type: 'text',
    text,
    format,
    detail: 0,
    mode: 'normal',
    style: '',
    version: 1,
  }
}

export function paragraph(...children: LexicalNode[]): LexicalNode {
  return {
    type: 'paragraph',
    children,
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    textFormat: 0,
    textStyle: '',
  }
}

export function heading(tag: 'h2' | 'h3' | 'h4', text: string): LexicalNode {
  return {
    type: 'heading',
    tag,
    children: [textNode(text)],
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
  }
}

export function bold(text: string): LexicalNode {
  return textNode(text, 1)
}

export function italic(text: string): LexicalNode {
  return textNode(text, 2)
}

export function text(t: string): LexicalNode {
  return textNode(t)
}

export function listItem(...children: LexicalNode[]): LexicalNode {
  return {
    type: 'listitem',
    children,
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    value: 1,
  }
}

export function bulletList(...items: LexicalNode[]): LexicalNode {
  return {
    type: 'list',
    listType: 'bullet',
    children: items,
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    start: 1,
    tag: 'ul',
  }
}

export function numberedList(...items: LexicalNode[]): LexicalNode {
  return {
    type: 'list',
    listType: 'number',
    children: items,
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    start: 1,
    tag: 'ol',
  }
}

export function richText(...nodes: LexicalNode[]): LexicalContent {
  return {
    root: {
      type: 'root',
      children: nodes,
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  }
}
