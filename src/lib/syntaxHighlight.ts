export function highlightPython(code: string): string {
  const keywords = [
    'import', 'from', 'as', 'def', 'class', 'return', 'if', 'else', 'elif',
    'for', 'in', 'while', 'try', 'except', 'with', 'pass', 'and', 'or',
    'not', 'is', 'None', 'True', 'False', 'self', 'super', 'print',
    'lambda', 'yield', 'assert', 'break', 'continue', 'del', 'global',
    'nonlocal', 'raise', 'finally', 'async', 'await',
  ];

  const builtins = [
    'len', 'range', 'enumerate', 'zip', 'map', 'filter', 'sum', 'min',
    'max', 'open', 'str', 'int', 'float', 'list', 'dict', 'tuple', 'set',
    'type', 'isinstance', 'hasattr', 'getattr', 'setattr',
  ];

  let result = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Comments
  result = result.replace(
    /(#.*$)/gm,
    '<span class="syntax-comment">$1</span>'
  );

  // Strings (but not inside comments)
  const lines = result.split('\n');
  const processed = lines.map((line) => {
    let processedLine = line;

    // Check if line is a comment (already wrapped)
    if (line.trim().startsWith('<span class="syntax-comment">')) {
      return line;
    }

    // Strings
    processedLine = processedLine.replace(
      /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
      '<span class="syntax-string">$1</span>'
    );

    // Keywords
    keywords.forEach((kw) => {
      const regex = new RegExp(`\\b(${kw})\\b`, 'g');
      processedLine = processedLine.replace(
        regex,
        '<span class="syntax-keyword">$1</span>'
      );
    });

    // Builtins and function calls
    builtins.forEach((fn) => {
      const regex = new RegExp(`\\b(${fn})\\b(?=\\()`, 'g');
      processedLine = processedLine.replace(
        regex,
        '<span class="syntax-function">$1</span>'
      );
    });

    // Numbers
    processedLine = processedLine.replace(
      /\b(\d+\.?\d*)\b/g,
      '<span class="syntax-number">$1</span>'
    );

    return processedLine;
  });

  return processed.join('\n');
}
