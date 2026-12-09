"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { Locale, useLanguage } from "@/i18n/LanguageContext";
import type { AiLinkChip } from "@/lib/asiaGroupAiFallback";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: AiLinkChip[];
}

interface WidgetTexts {
  triggerLabel: string;
  title: string;
  subtitle: string;
  welcome: string;
  placeholder: string;
  resetAria: string;
  closeAria: string;
  sendAria: string;
  disclaimer: string;
  errorReply: string;
  starterPrompts: string[];
}

const AI_WIDGET_TEXTS: Record<Locale, WidgetTexts> = {
  id: {
    triggerLabel: "Tanya Cia · AI Asia Group",
    title: "Cia · Asisten AI Asia Group",
    subtitle: "Tanya produk, sertifikasi, pabrik, atau penawaran B2B",
    welcome:
      "Halo! Saya Cia, Asisten AI Asia Group. Ada yang ingin Anda tanyakan tentang produk kemasan plastik, 7 anak perusahaan, sertifikasi, lokasi pabrik, atau penawaran B2B?",
    placeholder: "Tulis pertanyaan untuk Cia...",
    resetAria: "Ulangi percakapan",
    closeAria: "Tutup Cia",
    sendAria: "Kirim pertanyaan",
    disclaimer: "Jawaban merujuk pada data resmi perusahaan Asia Group.",
    errorReply:
      "Maaf, koneksi terganggu sebentar. Silakan coba kirim ulang pertanyaan Anda.",
    starterPrompts: [
      "Produk kemasan apa saja yang tersedia?",
      "Apa saja 7 anak perusahaan Asia Group?",
      "Sertifikasi mutu & food grade apa yang dimiliki?",
      "Bagaimana cara minta penawaran / RFQ?",
    ],
  },
  en: {
    triggerLabel: "Ask Cia · Asia Group AI",
    title: "Cia · Asia Group AI Assistant",
    subtitle: "Ask about products, certifications, plants, or B2B quotes",
    welcome:
      "Hello! I'm Cia, Asia Group's AI Assistant. Ask me anything about our plastic packaging portfolio, 7 subsidiaries, ISO/HACCP/Halal/Food Grade/TKDN certifications, factory hubs, or B2B quotes.",
    placeholder: "Ask Cia a question...",
    resetAria: "Reset conversation",
    closeAria: "Close Cia",
    sendAria: "Send message",
    disclaimer: "Answers are grounded in official Asia Group records.",
    errorReply:
      "Sorry, something interrupted the connection. Please try sending your question again.",
    starterPrompts: [
      "What packaging products do you manufacture?",
      "Tell me about Asia Group's 7 subsidiaries",
      "Which quality & food-safety certifications do you hold?",
      "How can I request a B2B quotation (RFQ)?",
    ],
  },
  zh: {
    triggerLabel: "咨询 Cia · AI 助手",
    title: "Cia · Asia Group 智能助手",
    subtitle: "咨询产品包装、认证资质、厂区分布或商务询价",
    welcome:
      "您好！我是 Cia，Asia Group 智能助手。欢迎向我咨询集团的塑料包装产品、7 家成员企业、权威质量认证、印尼厂区与出口市场或 B2B 询盘流程。",
    placeholder: "向 Cia 提问...",
    resetAria: "重置对话",
    closeAria: "关闭 Cia",
    sendAria: "发送消息",
    disclaimer: "回复内容基于 Asia Group 官方公开资料生成。",
    errorReply: "抱歉，网络连接暂时中断，请重试发送您的问题。",
    starterPrompts: [
      "集团提供哪些塑料包装与工业产品？",
      "Asia Group 旗下有哪 7 家成员企业？",
      "拥有哪些质量与食品安全认证？",
      "如何申请产品报价 (RFQ)？",
    ],
  },
};

export function AiAssistantPanel({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const t = AI_WIDGET_TEXTS[locale];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const msgSeqRef = useRef(1);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${msgSeqRef.current++}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputValue("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        links?: AiLinkChip[];
        suggestions?: string[];
      };

      const replyMsg: ChatMessage = {
        id: `a-${msgSeqRef.current++}`,
        role: "assistant",
        content: res.ok && data.ok && data.reply ? data.reply : t.errorReply,
        links: data.links ?? [],
      };

      setMessages((prev) => [...prev, replyMsg]);
      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setSuggestions(data.suggestions);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${msgSeqRef.current++}`,
          role: "assistant",
          content: t.errorReply,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setSuggestions([]);
    setInputValue("");
  };

  const activeSuggestions =
    messages.length === 0 ? t.starterPrompts : suggestions;

  return (
    <div
      role="dialog"
      aria-label={t.title}
      aria-hidden={!isOpen}
      className={`${
        isOpen ? "flex" : "hidden"
      } w-[calc(100vw-1.75rem)] sm:w-96 max-w-md rounded-3xl bg-white border border-[#DCE6F2] shadow-2xl overflow-hidden flex-col max-h-[68dvh] sm:max-h-[70dvh]`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0F3460] via-[#174680] to-[#2563EB] text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
        <div className="flex items-start gap-2.5 min-w-0">
          <span className="h-8 w-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="h-4 w-4 text-[#93C5FD]" />
          </span>
          <div className="min-w-0">
            <div className="font-serif text-base font-medium flex items-center gap-2">
              <span className="truncate">{t.title}</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
            </div>
            <p className="text-[11px] text-slate-200 mt-0.5 leading-snug">
              {t.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label={t.resetAria}
              title={t.resetAria}
              className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Chat Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FBF9F5]">
        {/* Initial Greeting */}
        <div className="flex items-start gap-2.5">
          <span className="h-7 w-7 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="h-3.5 w-3.5" />
          </span>
          <div className="rounded-2xl rounded-tl-xs bg-white border border-[#EAE4D7] px-3.5 py-2.5 text-xs text-[#0F3460] leading-relaxed shadow-2xs">
            {t.welcome}
          </div>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "items-start gap-2.5"
            }`}
          >
            {msg.role === "assistant" && (
              <span className="h-7 w-7 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="h-3.5 w-3.5" />
              </span>
            )}

            <div
              className={`max-w-[85%] space-y-2 ${
                msg.role === "user"
                  ? "rounded-2xl rounded-tr-xs bg-[#0F3460] text-white px-3.5 py-2.5 text-xs leading-relaxed"
                  : "rounded-2xl rounded-tl-xs bg-white border border-[#EAE4D7] px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed shadow-2xs"
              }`}
            >
              <div className="whitespace-pre-line">{msg.content}</div>

              {msg.role === "assistant" && msg.links && msg.links.length > 0 && (
                <div className="pt-2 border-t border-[#F0EAE0] flex flex-wrap gap-1.5">
                  {msg.links.map((link) => (
                    <Link
                      key={`${msg.id}-${link.href}-${link.label}`}
                      href={link.href}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white px-2.5 py-1 text-[10px] font-semibold transition"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-2.5">
            <span className="h-7 w-7 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0">
              <Bot className="h-3.5 w-3.5" />
            </span>
            <div className="rounded-2xl rounded-tl-xs bg-white border border-[#EAE4D7] px-4 py-2.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-bounce" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-bounce [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}

        {/* Quick Prompt Chips */}
        {!isLoading && activeSuggestions.length > 0 && (
          <div className="pt-1 flex flex-wrap gap-1.5">
            {activeSuggestions.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendQuestion(prompt)}
                className="text-left rounded-full bg-white hover:bg-[#EFF6FF] border border-[#DCE6F2] hover:border-[#2563EB] px-3 py-1.5 text-[11px] font-medium text-[#0F3460] transition cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        <div ref={scrollEndRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendQuestion(inputValue);
        }}
        className="p-3 bg-white border-t border-[#EAE4D7] space-y-1.5 shrink-0"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t.placeholder}
            disabled={isLoading}
            className="flex-1 min-w-0 px-4 py-2 rounded-full bg-[#FBF9F5] border border-[#EAE4D7] text-base sm:text-xs text-[#0F3460] focus:outline-none focus:border-[#2563EB] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            aria-label={t.sendAria}
            className="h-9 w-9 rounded-full bg-[#0F3460] hover:bg-[#2563EB] disabled:opacity-40 text-white flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="text-[10px] text-slate-400 px-2">{t.disclaimer}</div>
      </form>
    </div>
  );
}

export function AiAssistantTrigger({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  const { locale } = useLanguage();
  const t = AI_WIDGET_TEXTS[locale];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={t.triggerLabel}
      className={`group flex items-center justify-end h-11 rounded-full border transition-all duration-300 ease-out cursor-pointer overflow-hidden active:scale-95 ${
        isOpen
          ? "bg-[#2563EB] border-[#60A5FA] text-white px-4 shadow-xl"
          : "bg-[#0F3460] border-[#1E4B85] text-white px-3 hover:px-4 shadow-[0_8px_24px_rgba(15,52,96,0.24)] hover:bg-[#1D4ED8]"
      }`}
    >
      <span
        className={`text-xs font-semibold whitespace-nowrap overflow-hidden transition-all duration-300 ${
          isOpen
            ? "max-w-44 opacity-100 mr-2.5"
            : "max-w-0 opacity-0 group-hover:max-w-44 group-hover:opacity-100 group-hover:mr-2.5"
        }`}
      >
        {t.triggerLabel}
      </span>
      <Sparkles className="h-4.5 w-4.5 text-[#93C5FD] group-hover:text-white shrink-0 transition-transform duration-300 group-hover:rotate-12" />
    </button>
  );
}
