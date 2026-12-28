import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import AppIcon from "./AppIcon";
import "../styles/AIAssistant.css";

const INITIAL_SUGGESTIONS = [
  "What should I study next?",
  "Analyze my progress",
  "Suggest portfolio projects",
  "Interview prep plan",
];

function readUserName() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    return (user?.name || "Student").split(" ")[0];
  } catch {
    return "Student";
  }
}

function renderFormattedText(text) {
  return String(text || "")
    .split("\n")
    .map((line, idx) => {
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="ai-inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return part;
      });

      return (
        <span key={idx} className="ai-msg-line">
          {parts}
          {idx < String(text || "").split("\n").length - 1 && <br />}
        </span>
      );
    });
}

function localFallbackReply(question, firstName) {
  const q = question.toLowerCase();
  if (/password|profile|setting|privacy|notification/.test(q)) {
    return {
      reply: `You can edit your profile, change your password (8+ chars, uppercase, lowercase & number), manage notification preferences, and adjust privacy settings right inside **Settings**.`,
      actions: [{ label: "Open Settings", to: "/settings" }],
    };
  }
  if (/roadmap|career|path/.test(q)) {
    return {
      reply: `Open **Career Roadmap** to track each phase, mark completed milestones, and see your readiness percentage climb in real time.`,
      actions: [{ label: "Open Career Roadmap", to: "/roadmap" }],
    };
  }
  if (/quiz|assessment|test|interview/.test(q)) {
    return {
      reply: `Start a timed quiz in **Skill Assessment** to evaluate your mastery with secure server-side grading.`,
      actions: [{ label: "Take Assessment", to: "/assessment" }],
    };
  }
  return {
    reply: `Hey **${firstName}**! I'm here to help you navigate SkillForge. Try checking **My Learning** to resume your active course, or ask about roadmaps, projects, assessments, or settings.`,
    actions: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "My Learning", to: "/learning" },
    ],
  };
}

export default function AIAssistant() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [firstName, setFirstName] = useState(readUserName);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS);
  const [messages, setMessages] = useState(() => [
    {
      id: "welcome",
      role: "assistant",
      text: `Hey **${readUserName()}**! I'm **SkillForge AI**, your personal cosmic learning & career mentor. Ask me what to study next, to analyze your progress, for project ideas, or help with any page!`,
      actions: [
        { label: "My Learning", to: "/learning" },
        { label: "Settings", to: "/settings" },
      ],
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    const sync = () => setFirstName(readUserName());
    window.addEventListener("sf-user-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("sf-user-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, sending, open]);

  const sendMessage = async (textOverride) => {
    const text = String(textOverride ?? input).trim();
    if (!text || sending) return;

    const userMsg = { id: `u-${Date.now()}`, role: "user", text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setSending(true);

    try {
      const response = await apiFetch("/api/ai/chat", {
        method: "POST",
        body: JSON.stringify({
          message: text,
          page: location.pathname,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) throw new Error("AI endpoint unavailable");
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          actions: data.actions || [],
          mode: data.mode,
        },
      ]);
      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setSuggestions(data.suggestions);
      }
    } catch {
      const fallback = localFallbackReply(text, firstName);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: fallback.reply,
          actions: fallback.actions,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const resetChat = () => {
    setSuggestions(INITIAL_SUGGESTIONS);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        text: `Fresh start, **${firstName}**! How can I help you grow today?`,
        actions: [
          { label: "Dashboard", to: "/dashboard" },
          { label: "Career Roadmap", to: "/roadmap" },
        ],
      },
    ]);
  };

  return (
    <div className="ai-widget-root">
      {open && (
        <section className="ai-panel" aria-label="SkillForge AI Mentor">
          <div className="ai-panel-header">
            <div className="ai-agent-id">
              <div className="ai-avatar">
                <AppIcon name="robot" size={19} />
              </div>
              <div>
                <h3>SkillForge AI Mentor</h3>
                <p>
                  <span className="ai-dot" /> Personalized for {firstName}
                </p>
              </div>
            </div>

            <div className="ai-header-actions">
              <button
                type="button"
                className="ai-icon-btn"
                title="Clear conversation"
                aria-label="Clear conversation"
                onClick={resetChat}
              >
                ↻
              </button>
              <button
                type="button"
                className="ai-icon-btn"
                title="Close AI Mentor"
                aria-label="Close AI Mentor"
                onClick={() => setOpen(false)}
              >
                <AppIcon name="close" size={16} />
              </button>
            </div>
          </div>

          <div className="ai-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`ai-msg ai-msg-${msg.role}`}>
                <div className="ai-bubble">
                  {renderFormattedText(msg.text)}
                  {Array.isArray(msg.actions) && msg.actions.length > 0 && (
                    <div className="ai-action-row">
                      {msg.actions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          className="ai-action-chip"
                          onClick={() => {
                            navigate(act.to);
                            if (window.innerWidth <= 640) setOpen(false);
                          }}
                        >
                          {act.label} →
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {sending && (
              <div className="ai-msg ai-msg-assistant">
                <div className="ai-bubble ai-typing" aria-label="Thinking">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="ai-suggestions">
            {suggestions.slice(0, 4).map((chip) => (
              <button
                key={chip}
                type="button"
                className="ai-suggestion-chip"
                onClick={() => sendMessage(chip)}
                disabled={sending}
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            className="ai-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              placeholder="Ask SkillForge AI anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={sending}
            />
            <button type="submit" disabled={sending || !input.trim()} aria-label="Send message">
              <AppIcon name="arrowRight" size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`ai-fab ${open ? "ai-fab-open" : ""}`}
        aria-label={open ? "Close SkillForge AI Mentor" : "Ask SkillForge AI Mentor"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ai-fab-pulse" aria-hidden="true" />
        <AppIcon name={open ? "close" : "robot"} size={21} />
        {!open && <span className="ai-fab-label">Ask AI</span>}
      </button>
    </div>
  );
}
