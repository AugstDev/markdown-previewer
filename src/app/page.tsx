"use client"

import Image from "next/image";
import { marked, Marked } from "marked";
import { useEffect, useState } from "react";
export default function Home() {

  const [markdown, setMarkdown] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMarkdown(e.target.value);
  }

  return(
    <main className="bg-gradient-to-br from-[#0F0F1E] via-[#1A1A2E] to-[#16213E] flex w-screen h-screen items-center  justify-center">
      <div className="bg-[#0F0F1E]/50 p-15 box-content flex gap-4 justify-center w-1/2 rounded-4xl shadow-xl backdrop-blur-xl">
      <div className="flex flex-col gap-4 justify-center w-1/2 min-h-fit border-r-2 border-gray-500/60">
        <span className="text-xs font-semibold text-[#7877C6] tracking-[2px]">EDITOR</span>
        <textarea id="markdown" value={markdown} onChange={handleChange} className="text-sm text-gray-400 font-light p-2 w-full resize-none outline-0 h-full" placeholder="Digite seu markdown aqui."></textarea>
      </div>
      <div id="preview" className="flex flex-col gap-4 p-2 w-1/2 min-h-130">
        <span className="text-xs font-semibold text-[#7877C6] tracking-[2px]">PREVIEW</span>
        <label className="prose *:font-light prose-headings:text-gray-300 prose-p:text-gray-400 prose-strong:text-gray-300 prose-li:text-gray-400 prose-blockquote:border-[#7877C6] prose-pre:bg-black/30 prose-pre:p-5 prose-code:text-[#48DBFB]/80 prose-sm w-full" dangerouslySetInnerHTML={{__html: marked.parse(markdown)}}/>
      </div>

      </div>
    </main>
  )
}
