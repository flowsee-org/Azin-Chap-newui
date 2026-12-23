'use client';

import React, { useEffect, useRef } from 'react';
import {
  TextBold as Bold,
  TextBlock as Heading2,
  TextItalic as Italic,
  Link2,
  TextalignLeft as List,
  TextalignJustifyleft as ListOrdered,
  EraserSquare as RemoveFormatting,
} from 'iconsax-react';
import { sanitizeArticleHtml } from '@/lib/article-html';

type Props = {
  value: string;
  onChange: (value: string) => void;
  dir?: 'auto' | 'rtl' | 'ltr';
};

const buttonClass = 'inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#EF3F34]/40 hover:bg-[#EF3F34]/5 hover:text-[#EF3F34]';

export function ArticleRichTextEditor({ value, onChange, dir = 'auto' }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const safeHtml = sanitizeArticleHtml(value || '');
    if (editor.innerHTML !== safeHtml) editor.innerHTML = safeHtml;
  }, [value]);

  const emit = () => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const run = (command: string, argument?: string) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
    document.execCommand(command, false, argument);
    emit();
  };

  const addLink = () => {
    const url = window.prompt('آدرس کامل لینک را وارد کنید (https://...)');
    if (!url) return;
    const trimmed = url.trim();
    if (!/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(trimmed)) {
      window.alert('آدرس لینک معتبر نیست.');
      return;
    }
    run('createLink', trimmed);
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    const html = event.clipboardData.getData('text/html');
    if (!html) return;
    event.preventDefault();
    document.execCommand('insertHTML', false, sanitizeArticleHtml(html));
    emit();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-2">
        <button type="button" className={buttonClass} title="Bold" aria-label="Bold" onMouseDown={(event) => event.preventDefault()} onClick={() => run('bold')}><Bold size={15} /></button>
        <button type="button" className={buttonClass} title="Italic" aria-label="Italic" onMouseDown={(event) => event.preventDefault()} onClick={() => run('italic')}><Italic size={15} /></button>
        <button type="button" className={buttonClass} title="Heading" onMouseDown={(event) => event.preventDefault()} onClick={() => run('formatBlock', 'h2')}><Heading2 size={15} /> عنوان</button>
        <button type="button" className={buttonClass} title="Bulleted list" onMouseDown={(event) => event.preventDefault()} onClick={() => run('insertUnorderedList')}><List size={15} /> فهرست</button>
        <button type="button" className={buttonClass} title="Numbered list" onMouseDown={(event) => event.preventDefault()} onClick={() => run('insertOrderedList')}><ListOrdered size={15} /> شماره‌دار</button>
        <button type="button" className={buttonClass} title="Insert link" onMouseDown={(event) => event.preventDefault()} onClick={addLink}><Link2 size={15} /> لینک</button>
        <button type="button" className={buttonClass} title="Clear formatting" onMouseDown={(event) => event.preventDefault()} onClick={() => run('removeFormat')}><RemoveFormatting size={15} /> پاک‌کردن قالب</button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        dir={dir}
        onInput={emit}
        onPaste={handlePaste}
        className="min-h-64 space-y-3 p-4 text-sm leading-8 text-slate-800 outline-none [&_h2]:my-3 [&_h2]:text-xl [&_h2]:font-black [&_h3]:my-2 [&_h3]:text-lg [&_h3]:font-bold [&_ul]:list-disc [&_ul]:ps-6 [&_ol]:list-decimal [&_ol]:ps-6 [&_li]:my-1 [&_blockquote]:border-s-4 [&_blockquote]:border-[#EF3F34] [&_blockquote]:ps-4 [&_a]:text-[#EF3F34] [&_a]:underline"
      />
      <div className="border-t border-slate-100 px-4 py-2 text-[11px] leading-6 text-slate-400">
        قالب‌بندی متن هنگام ذخیره حفظ می‌شود. برای لینک‌ها از نشانی کامل مانند https://example.com استفاده کنید.
      </div>
    </div>
  );
}
