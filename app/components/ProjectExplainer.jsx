"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TABS = [
  { id: "problem", icon: "◈", label: "PROBLEM" },
  { id: "arch", icon: "◉", label: "ARCHITECTURE" },
  { id: "decisions", icon: "◇", label: "DECISIONS" },
];

function buildPrompt(project, tab) {
  const base = `You are a senior software engineer explaining a project called "${project.title}" to a technical audience.
Tech stack: ${project.stack.join(", ")}.
Description: ${project.description}

Respond in plain text only — no markdown headers, no bullet symbols, no asterisks. Use short paragraphs. Max 180 words.`;

  if (tab === "problem")
    return `${base}\n\nExplain the core engineering problem this project solves. Be precise and technical. Focus on what was hard and why it mattered.`;
  if (tab === "arch")
    return `${base}\n\nDescribe the system architecture: how the components connect, how data flows, and why this structure was chosen over alternatives.`;
  if (tab === "decisions")
    return `${base}\n\nExplain 3 key engineering decisions made in this project. For each: name the decision, then explain the technical reasoning behind it. No bullet points — write in flowing prose.`;
  return base;
}

function useStreamedExplanation(project, activeTab) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const cacheRef = useRef({}); // { "projectId-tab": "cached text" }
  const abortRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const cacheKey = `${project.id}-${activeTab}`;

    if (cacheRef.current[cacheKey]) {
      setText(cacheRef.current[cacheKey]);
      setLoading(false);
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setText("");
    setLoading(true);
    setError(null);

    let accumulated = "";

    const fetchExplanation = async () => {
      try {
        const response = await fetch("/api/explain", {
          method: "POST",
          signal: abortRef.current.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ project, tab: activeTab }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `API error ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          accumulated += chunk;
          setText(accumulated);
        }

        cacheRef.current[cacheKey] = accumulated;
        setLoading(false);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to connect to AI server.");
        setLoading(false);
      }
    };

    fetchExplanation();

    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, [project, activeTab]);

  return { text, loading, error };
}

function StreamingText({ text, loading }) {
  return (
    <div
      className="text-sm leading-relaxed"
      style={{ color: "#9CA3AF", lineHeight: "1.85", minHeight: "120px" }}
    >
      {text}
      {loading && (
        <span
          className="inline-block w-0.5 h-3.5 ml-0.5 align-middle"
          style={{
            background: "#FF3B30",
            animation: "blink 0.9s step-end infinite",
          }}
        />
      )}
    </div>
  );
}

export default function ProjectExplainer({ project, onClose }) {
  const [activeTab, setActiveTab] = useState("problem");
  const { text, loading, error } = useStreamedExplanation(project, activeTab);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setActiveTab((t) => {
          const i = TABS.findIndex((x) => x.id === t);
          return TABS[Math.min(i + 1, TABS.length - 1)].id;
        });
      if (e.key === "ArrowLeft")
        setActiveTab((t) => {
          const i = TABS.findIndex((x) => x.id === t);
          return TABS[Math.max(i - 1, 0)].id;
        });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-stretch justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{ background: "rgba(11,11,12,0.72)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`AI explanation for ${project?.title}`}
    >
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease: [0.32, 0, 0.67, 0] }}
        className="relative flex flex-col overflow-y-auto"
        style={{
          width: "min(580px, 100vw)",
          background: "#0B0B0C",
          borderLeft: "1px solid #1F2937",
        }}
      >
        {/* Header */}
        <div
          className="sticky top-0 flex items-start justify-between px-8 py-5 gap-4"
          style={{
            borderBottom: "1px solid #1F2937",
            background: "#0B0B0C",
            zIndex: 10,
          }}
        >
          <div>
            <div
              style={{
                color: "#FF3B30",
                fontSize: "0.58rem",
                fontFamily: "monospace",
                letterSpacing: "0.22em",
                marginBottom: "0.3rem",
              }}
            >
              AI EXPLAINER — LLAMA 3.3 70B
            </div>
            <div
              className="font-black"
              style={{
                fontSize: "1.3rem",
                letterSpacing: "-0.03em",
                color: "#F3F4F6",
              }}
            >
              {project?.title}
            </div>
            <div
              style={{
                color: "#9CA3AF",
                fontSize: "0.75rem",
                fontFamily: "monospace",
                marginTop: "0.2rem",
              }}
            >
              {project?.category}
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 flex items-center justify-center w-8 h-8 mt-1 transition-colors duration-200"
            style={{ border: "1px solid #1F2937", color: "#9CA3AF" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#FF3B30";
              e.currentTarget.style.color = "#FF3B30";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#1F2937";
              e.currentTarget.style.color = "#9CA3AF";
            }}
            aria-label="Close panel"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div
          className="flex"
          style={{ borderBottom: "1px solid #1F2937" }}
          role="tablist"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={activeTab === tab.id}
              className="flex-1 px-3 py-3 text-xs font-mono transition-all duration-150"
              style={{
                letterSpacing: "0.07em",
                background: "transparent",
                borderBottom:
                  activeTab === tab.id
                    ? "2px solid #FF3B30"
                    : "2px solid transparent",
                color: activeTab === tab.id ? "#F3F4F6" : "#9CA3AF",
                marginBottom: "-1px",
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* AI Content */}
        <div className="flex-1 px-8 py-8">
          {/* Status bar */}
          <div
            className="flex items-center gap-2 mb-5 pb-4"
            style={{ borderBottom: "1px solid #1F2937" }}
          >
            {loading ? (
              <>
                <motion.div
                  className="w-1.5 h-1.5"
                  style={{ background: "#FF3B30" }}
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span
                  style={{
                    color: "#9CA3AF",
                    fontSize: "0.65rem",
                    fontFamily: "monospace",
                    letterSpacing: "0.12em",
                  }}
                >
                  AI IS ANALYZING...
                </span>
              </>
            ) : error ? (
              <span
                style={{
                  color: "#FF3B30",
                  fontSize: "0.65rem",
                  fontFamily: "monospace",
                }}
              >
                ⚠ {error}
              </span>
            ) : (
              <>
                <div
                  className="w-1.5 h-1.5"
                  style={{ background: "#22C55E" }}
                />
                <span
                  style={{
                    color: "#9CA3AF",
                    fontSize: "0.65rem",
                    fontFamily: "monospace",
                    letterSpacing: "0.12em",
                  }}
                >
                  GENERATED BY LLAMA 3.3 70B ·{" "}
                  {text.split(" ").filter(Boolean).length} WORDS
                </span>
              </>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {error ? (
                <div className="text-sm" style={{ color: "#9CA3AF" }}>
                  {error} — Ensure the API is reachable and try again.
                </div>
              ) : (
                <StreamingText text={text} loading={loading} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Stack context */}
          {!loading && !error && text && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 pt-6"
              style={{ borderTop: "1px solid #1F2937" }}
            >
              <div
                style={{
                  color: "#9CA3AF",
                  fontSize: "0.6rem",
                  fontFamily: "monospace",
                  letterSpacing: "0.15em",
                  marginBottom: "0.75rem",
                }}
              >
                TECH STACK
              </div>
              <div className="flex flex-wrap gap-2">
                {project?.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2 py-1"
                    style={{
                      border: "1px solid rgba(255,59,48,0.2)",
                      color: "#FF3B30",
                      background: "rgba(255,59,48,0.04)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-8 py-4 flex items-center justify-between"
          style={{ borderTop: "1px solid #1F2937" }}
        >
          <span
            style={{
              color: "#9CA3AF",
              fontSize: "0.62rem",
              fontFamily: "monospace",
              letterSpacing: "0.08em",
            }}
          >
            ← → SWITCH TABS · ESC CLOSE
          </span>
          <div className="flex gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="w-1.5 h-1.5 transition-all duration-200"
                style={{
                  background: activeTab === tab.id ? "#FF3B30" : "#1F2937",
                }}
                aria-label={`Switch to ${tab.label}`}
              />
            ))}
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}
