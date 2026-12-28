import React from "react";
import { checkPasswordStrength } from "../utils/password";

const RULES = [
  { key: "length", label: "At least 8 characters" },
  { key: "upper", label: "One uppercase letter (A-Z)" },
  { key: "lower", label: "One lowercase letter (a-z)" },
  { key: "number", label: "One number (0-9)" },
];

export default function PasswordRules({ password = "" }) {
  const { checks, score } = checkPasswordStrength(password);
  const barColors = ["#ef4444", "#f59e0b", "#eab308", "#22c55e"];

  return (
    <div style={{ marginTop: 8 }}>
      {password.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: 5,
            marginBottom: 8,
          }}
          aria-label="Password strength meter"
        >
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 99,
                background: idx < score ? barColors[score - 1] : "rgba(255,255,255,0.12)",
                transition: "background 0.2s ease",
              }}
            />
          ))}
        </div>
      )}

      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
          gap: "4px 12px",
          fontSize: 12,
        }}
      >
        {RULES.map((rule) => {
          const passed = checks[rule.key];
          return (
            <li
              key={rule.key}
              style={{
                color: passed ? "#4ade80" : "#94a3b8",
                display: "flex",
                alignItems: "center",
                gap: 6,
                transition: "color 0.2s ease",
              }}
            >
              <span aria-hidden="true">{passed ? "✓" : "○"}</span>
              <span>{rule.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
