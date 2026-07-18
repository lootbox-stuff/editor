// blipScript Syntax Highlighter for Monaco Editor
export default {
  keywords: [
    'if', 'else', 'repeat', 'until'
  ],

  booleans: [
    'true', 'false'
  ],

  objects: [
    'sprite', 'input'
  ],

  blueFunctions: [
    'setx', 'sety', 'x', 'y'
  ],

  yellowFunctions: [
    'create', 'img', 'size'
  ],

  lightBlueFunctions: [
    'keyPressed'
  ],

  operators: [
    '=', '>', '<', '!', '==', '<=', '>=', '!=',
    '&&', '||', '+', '-', '*', '/', '%'
  ],

  symbols:  /[=><!~?:&|+\-*\/\^%]+/,

  escapes: /\\(?:[abfnrtv\\"']|x[0-9A-Fa-f]{1,4}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8})/,

  tokenizer: {
    root: [
      // colours
      [/[a-zA-Z_]\w*/, { cases: { 
          '@keywords': 'keyword',
          '@objects': 'tag',
          '@blueFunctions': 'type',
          '@yellowFunctions': 'type',
          '@lightBlueFunctions': 'type',
          '@booleans': 'tag',
          '@default': 'identifier'
      } }],

      { include: '@whitespace' },

      [/[{}()\[\]]/, '@brackets'],
      [/[<>](?!@symbols)/, '@brackets'],
      [/@symbols/, { cases: { '@operators': 'operator',
                              '@default'  : '' } } ],

      [/\d*\.\d+([eE][\-+]?\d+)?/, 'number.float'],
      [/\d+/, 'number'],

      [/[;,.]/, 'delimiter'],

      [/"([^"\\]|\\.)*$/, 'string.invalid' ],
      [/"/,  { token: 'string.quote', bracket: '@open', next: '@string' } ],
    ],

    string: [
      [/[^\\"]+/,  'string'],
      [/@escapes/, 'string.escape'],
      [/\\./,      'string.escape.invalid'],
      [/"/,        { token: 'string.quote', bracket: '@close', next: '@pop' } ]
    ],

    whitespace: [
      [/[ \t\r\n]+/, 'white'],
      [/#.*$/,    'comment'],
    ],
  },
};