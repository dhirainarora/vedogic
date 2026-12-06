import katex from 'katex';
import React, {useMemo} from 'react';

interface MathTextProps {
  text: string;
  className?: string;
  block?: boolean;
}

interface Segment {
  type: 'text' | 'inline-math' | 'display-math';
  content: string;
}

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let textBuffer = '';

  const flushText = () => {
    if (textBuffer) {
      segments.push({type: 'text', content: textBuffer});
      textBuffer = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuffer += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$') {
      const isDisplay = input[i + 1] === '$';
      const delimiter = isDisplay ? '$$' : '$';
      const start = i + delimiter.length;
      const end = input.indexOf(delimiter, start);

      if (end !== -1) {
        flushText();
        segments.push({
          type: isDisplay ? 'display-math' : 'inline-math',
          content: input.slice(start, end),
        });
        i = end + delimiter.length;
        continue;
      }
    }

    textBuffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

function renderLatexHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return latex;
  }
}

function renderBoldText(line: string): React.ReactNode {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  if (parts.length === 1) return line;
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-stone-950 dark:text-stone-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const MathText: React.FC<MathTextProps> = ({text, className = '', block = false}) => {
  const segments = useMemo(() => {
    if (block) {
      return [{type: 'display-math' as const, content: text}];
    }
    return parseMathSegments(text);
  }, [text, block]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          const lines = seg.content.split('\n');
          return (
            <React.Fragment key={idx}>
              {lines.map((line, lineIdx) => (
                <React.Fragment key={lineIdx}>
                  {lineIdx > 0 && <br />}
                  {renderBoldText(line)}
                </React.Fragment>
              ))}
            </React.Fragment>
          );
        }

        const html = renderLatexHtml(seg.content, seg.type === 'display-math');
        if (seg.type === 'display-math') {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{__html: html}}
            />
          );
        }

        return (
          <span
            key={idx}
            className="inline-block align-baseline"
            dangerouslySetInnerHTML={{__html: html}}
          />
        );
      })}
    </span>
  );
};
