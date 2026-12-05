"use client";

import { useState } from "react";
import { Terminal } from "lucide-react";

const responses: Record<string, string> = {
  about: "Emmanuel Asuva — software developer, AWS Cloud Practitioner and visual storyteller.",
  skills: "Frontend: React, Next.js, TypeScript, Tailwind CSS. Backend: Python, Flask, Node.js, SQL.",
  projects: "Featured work: Maliwise, Maradona Barber Shop, Kuhis Parlour and the Quote Generator.",
  cloud: "AWS account setup, website deployment, storage, backups, billing review and budget alerts.",
  contact: "Email: aligulaemmanuel@gmail.com | WhatsApp: +254 790 197 316",
  help: "Available commands: about, skills, projects, cloud, contact, clear",
};

export default function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState([
    "emmanuel@portfolio:~$ welcome",
    "Type 'help' to explore Emmanuel's portfolio.",
  ]);

  function runCommand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setLines([]);
    } else {
      setLines((current) => [...current, `emmanuel@portfolio:~$ ${command}`, responses[command] || `Command not found: ${command}. Type 'help'.`]);
    }
    setInput("");
  }

  return (
    <section className="theme-dark-section py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-8 md:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#65dbea]">Interactive terminal</p>
            <h2 className="mt-3 text-5xl font-bold leading-tight">Explore the profile <span className="text-[#65dbea]">by command.</span></h2>
            <p className="mt-5 leading-8 text-[#9dafbb]">Try <strong>about</strong>, <strong>skills</strong>, <strong>projects</strong>, <strong>cloud</strong> or <strong>contact</strong>.</p>
          </div>
          <div className="overflow-hidden rounded-[22px] border border-[#65dbea]/20 bg-[#050e1a] shadow-[0_24px_70px_rgba(0,0,0,.35)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 flex items-center gap-2 text-xs text-[#9dafbb]"><Terminal size={14}/> emmanuel-terminal</span>
            </div>
            <div className="h-72 overflow-y-auto p-5 font-mono text-sm leading-7 text-[#d7f4f3]" role="log" aria-live="polite">
              {lines.map((line, index) => <p key={`${line}-${index}`}>{line}</p>)}
            </div>
            <form onSubmit={runCommand} className="flex items-center border-t border-white/10 px-5">
              <label htmlFor="terminal-command" className="font-mono text-sm text-[#d7ff64]">emmanuel@portfolio:~$</label>
              <input id="terminal-command" value={input} onChange={(event) => setInput(event.target.value)} className="min-w-0 flex-1 bg-transparent px-3 py-4 font-mono text-sm text-white outline-none" autoComplete="off" aria-label="Terminal command"/>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
