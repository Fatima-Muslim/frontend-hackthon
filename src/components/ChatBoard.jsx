import { CheckCheck, Send, X } from "lucide-react";
import { useState } from "react";

export default function ChatBoard({
  threads,
  activeThreadId,
  onSelectThread,
  onSendMessage,
  onClose,
}) {
  const [draft, setDraft] = useState("");
  const threadList = Object.values(threads);
  const current = threads[activeThreadId] || threadList[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.trim() || !current) return;
    onSendMessage(current.providerId, draft.trim());
    setDraft("");
  };

  return (
    <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="bg-white rounded-3xl soft-shadow border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[540px]">
        {/* Left Thread List */}
        <div className="md:col-span-4 border-b md:border-b-0 md:border-e border-slate-200 bg-[#F7FAF8] flex flex-col">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0F2A44]">Sahulat Chat</h2>
              <p className="text-[11px] text-[#1E7A3E] font-semibold">
                Direct WhatsApp-style support
              </p>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-slate-500 hover:text-[#0F2A44] rounded-lg cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-200/70">
            {threadList.map((t) => {
              const lastMsg = t.messages[t.messages.length - 1];
              const isSelected = current?.providerId === t.providerId;
              return (
                <button
                  key={t.providerId}
                  type="button"
                  onClick={() => onSelectThread(t.providerId)}
                  className={`w-full p-4 text-start flex items-center gap-3 transition-colors cursor-pointer ${
                    isSelected ? "bg-[#F3F8F4]" : "hover:bg-white"
                  }`}
                >
                  <img
                    src={t.avatarUrl}
                    alt={t.providerName}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-full object-cover shrink-0 border border-slate-200"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F2A44] truncate">
                        {t.providerName}
                      </span>
                      <span className="text-[11px] font-semibold text-[#1E7A3E] shrink-0">
                        {t.online ? "Online" : "Away"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {lastMsg?.text}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right WhatsApp-style Conversation Window */}
        <div className="md:col-span-8 flex flex-col bg-[#EFEAE2]/40">
          {current && (
            <>
              {/* Header */}
              <div className="px-5 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={current.avatarUrl}
                    alt={current.providerName}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <div className="text-sm font-bold text-[#0F2A44]">
                      {current.providerName}
                    </div>
                    <div className="text-xs text-[#1E7A3E] font-semibold">
                      {current.role} · {current.online ? "Online" : "Last seen recently"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pre-filled Messages */}
              <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[390px]">
                {current.messages.map((m) => {
                  const isUser = m.sender === "user";
                  return (
                    <div
                      key={m.id}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                          isUser
                            ? "bg-[#D9FDD3] text-[#0F2A44] rounded-ee-sm"
                            : "bg-white text-[#0F2A44] rounded-es-sm border border-slate-200/70"
                        }`}
                      >
                        <p className="leading-relaxed">{m.text}</p>
                        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500 tabular-nums">
                          <span>{m.time}</span>
                          {isUser && <CheckCheck className="h-3.5 w-3.5 text-[#1D5FA8]" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Composer */}
              <form
                onSubmit={handleSubmit}
                className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2.5"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a message in English or Roman Urdu..."
                  className="flex-1 px-4 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-2xl focus:outline-none focus:border-[#1E7A3E]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold text-white bg-[#1E7A3E] hover:bg-[#176231] rounded-2xl cursor-pointer shrink-0"
                >
                  <Send className="h-4 w-4" />
                  <span>Send</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
