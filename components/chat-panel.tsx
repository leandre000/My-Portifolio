"use client"

import { useEffect, useRef, useState } from "react"
import { Copy, Send } from "lucide-react"
import { contactLink, type ChatEvent, type ChatLink } from "@/lib/chat-protocol"

type Message = { role: "user" | "assistant"; content: string; links?: ChatLink[] }
const suggestions = ["What has Shema built?", "What are his AI skills?", "Is he available for work?", "How do I contact him?"]

export function ChatPanel({ email, close }: { email: string; close: () => void }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [pending, setPending] = useState(false)
  const [announced, setAnnounced] = useState("")
  const request = useRef<AbortController>()
  const viewport = useRef<HTMLDivElement>(null)
  const questionInput = useRef<HTMLInputElement>(null)
  useEffect(() => () => request.current?.abort(), [])
  useEffect(() => {
    if (viewport.current) viewport.current.scrollTop = viewport.current.scrollHeight
  }, [messages, pending])

  async function send(userText: string) {
    const content = userText.trim()
    if (!content || request.current) return
    questionInput.current?.focus({ preventScroll: true })
    const history: Message[] = [...messages, { role: "user", content }]
    const next = new AbortController()
    request.current = next
    setInput("")
    setAnnounced("")
    setPending(true)
    setMessages([...history, { role: "assistant", content: "" }])
    let reply = ""
    let sources: ChatLink[] = []
    function apply(line: string) {
      if (!line.trim() || next.signal.aborted) return
      const event = JSON.parse(line) as ChatEvent
      if (event.type === "replace") reply = event.text
      if (event.type === "text") reply += event.text
      if (event.type === "links") sources = event.links.filter(link => /^\/(?!\/)/.test(link.path))
      setMessages([...history, { role: "assistant", content: reply, links: sources }])
    }
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: next.signal,
        body: JSON.stringify({ messages: history.slice(-8).map(({ role, content }) => ({ role, content: content.slice(0, 500) })) }),
      })
      if (!response.ok || !response.body) {
        const answer = await response.json().catch(() => ({}))
        throw new Error(response.status === 429 ? answer.error : "The chat is temporarily unavailable.")
      }
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""
      while (true) {
        const { value, done } = await reader.read()
        buffer += decoder.decode(value, { stream: !done })
        const lines = buffer.split("\n")
        buffer = lines.pop() ?? ""
        lines.forEach(apply)
        if (done) { apply(buffer); break }
      }
      if (!reply.trim() && !next.signal.aborted) throw new Error("The chat is temporarily unavailable.")
      if (!next.signal.aborted) setAnnounced(reply)
    } catch (error) {
      if (!next.signal.aborted) {
        const message = (error instanceof Error ? error.message : "The chat is temporarily unavailable.") + " You can still contact Shema."
        setMessages([...history, { role: "assistant", content: message, links: [contactLink] }])
        setAnnounced(message)
      }
    } finally {
      if (request.current === next) { request.current = undefined; setPending(false) }
    }
  }

  return <div className="flex min-h-0 flex-1 flex-col">
    <div ref={viewport} className="min-h-0 flex-1 overflow-y-auto p-4" aria-label="Chat history">
      {!messages.length && <ul className="grid gap-2">{suggestions.map(question => <li key={question}>
        <button type="button" className="action-pill w-full justify-start rounded-xl border border-line text-left text-sm" onClick={() => void send(question)}>{question}</button>
      </li>)}</ul>}
      {messages.map((message, index) => message.content ? <div key={index} className={"mb-3 flex " + (message.role === "user" ? "justify-end" : "")}>
        <div className={"max-w-[92%] rounded-2xl border border-line px-3 py-2 text-sm leading-relaxed " + (message.role === "user" ? "bg-canvas" : "bg-surface")}>
          <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{message.content}</p>
          {!!message.links?.length && <ul className="mt-1">{message.links.map(link => <li key={link.path}>
            <a href={link.path} onClick={close} className="inline-flex min-h-11 items-center text-brand underline underline-offset-2">{link.title}</a>
          </li>)}</ul>}
          {message.role === "assistant" && (!pending || index < messages.length - 1) && <button type="button" className="icon-pill text-mute" aria-label="Copy answer"
            onClick={() => void navigator.clipboard?.writeText(message.content).then(
              () => setAnnounced("Answer copied."),
              () => setAnnounced("Select the answer text to copy it."),
            )}><Copy size={15} aria-hidden /></button>}
        </div>
      </div> : <div key={index} className="skeleton mb-3 h-10 w-24 rounded-full"><span className="sr-only">Preparing an answer</span></div>)}
    </div>
    <p className="sr-only" role="status" aria-live="polite">{announced || (pending ? "Preparing an answer." : "")}</p>
    <form className="flex gap-2 border-t border-line p-3" onSubmit={event => { event.preventDefault(); void send(input) }}>
      <input ref={questionInput} aria-label="Ask about the portfolio" value={input} maxLength={500} onChange={event => setInput(event.target.value)}
        className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-canvas px-3 text-sm" placeholder="Ask a question" />
      <button aria-label="Send question" disabled={pending || !input.trim()} className="icon-pill border border-line text-brand disabled:opacity-50" type="submit"><Send size={17} aria-hidden /></button>
    </form>
    <div className="flex flex-wrap justify-between gap-2 px-4 text-xs text-mute">
      <button type="button" className="inline-flex min-h-11 items-center underline" onClick={() => {
        request.current?.abort(); request.current = undefined; setPending(false); setMessages([]); setInput(""); setAnnounced("New chat started.")
      }}>New chat</button>
      <a href={"mailto:" + email} className="inline-flex min-h-11 items-center underline">Email Shema instead</a>
    </div>
  </div>
}
