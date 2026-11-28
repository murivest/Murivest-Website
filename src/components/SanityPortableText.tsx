import React from 'react';

import type { SanityBlock, SanityMarkDef, SanityTextChild } from '@/lib/career';

/**
 * Minimal, dependency-free renderer for Sanity portable text, styled to match
 * the Murivest careers design (no @portabletext/react package required).
 * Supports paragraphs, h2/h3, blockquotes, bullet/numbered lists, bold,
 * italic and link annotations.
 */

function renderInline(
  children: SanityTextChild[] | undefined,
  markDefs: SanityMarkDef[] | undefined,
): React.ReactNode {
  if (!children || children.length === 0) return null;

  return children.map((child, index) => {
    if (!child.text) return null;

    let node: React.ReactNode = child.text;

    for (const mark of child.marks ?? []) {
      if (mark === 'strong') {
        node = <strong className="font-medium text-[#2C2C2C]">{node}</strong>;
      } else if (mark === 'em') {
        node = <em>{node}</em>;
      } else {
        const def = markDefs?.find((d) => d._key === mark);
        if (def && def._type === 'link' && def.href) {
          node = (
            <a
              href={def.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8B7355] underline underline-offset-2 transition-colors hover:text-[#2C2C2C]"
            >
              {node}
            </a>
          );
        }
      }
    }

    return <React.Fragment key={child._key ?? index}>{node}</React.Fragment>;
  });
}

interface ListGroup {
  type: 'bullet' | 'number';
  items: React.ReactNode[];
}

export default function SanityPortableText({ value }: { value?: SanityBlock[] | null }) {
  if (!value || value.length === 0) return null;

  const nodes: React.ReactNode[] = [];
  let list: ListGroup | null = null;

  const flushList = () => {
    const current = list;
    if (!current) return;

    const items = current.items.map((item, index) => (
      <li
        key={index}
        className="text-[14px] text-[#5A5A5A] font-light leading-[1.8] flex items-start gap-2"
      >
        <span className="text-[#8B7355] mt-[2px] shrink-0">
          {current.type === 'bullet' ? '\u2022' : `${index + 1}.`}
        </span>
        <span>{item}</span>
      </li>
    ));

    nodes.push(
      current.type === 'bullet' ? (
        <ul key={`list-${nodes.length}`} className="space-y-2">
          {items}
        </ul>
      ) : (
        <ol key={`list-${nodes.length}`} className="space-y-2">
          {items}
        </ol>
      ),
    );

    list = null;
  };

  value.forEach((block, index) => {
    if (block.listItem === 'bullet' || block.listItem === 'number') {
      const type = block.listItem;
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push(renderInline(block.children, block.markDefs));
      return;
    }

    flushList();

    const content = renderInline(block.children, block.markDefs);

    switch (block.style) {
      case 'h2':
        nodes.push(
          <h4
            key={block._key ?? index}
            className="font-serif text-xl text-[#2C2C2C] mt-6 mb-2"
          >
            {content}
          </h4>,
        );
        break;
      case 'h3':
        nodes.push(
          <h5
            key={block._key ?? index}
            className="font-serif text-lg text-[#2C2C2C] mt-5 mb-2"
          >
            {content}
          </h5>,
        );
        break;
      case 'blockquote':
        nodes.push(
          <blockquote
            key={block._key ?? index}
            className="border-l-2 border-[#8B7355] pl-4 my-4 text-[14px] italic text-[#5A5A5A] leading-[1.8]"
          >
            {content}
          </blockquote>,
        );
        break;
      default:
        nodes.push(
          <p
            key={block._key ?? index}
            className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light"
          >
            {content}
          </p>,
        );
    }
  });

  flushList();

  return <div className="space-y-3">{nodes}</div>;
}
