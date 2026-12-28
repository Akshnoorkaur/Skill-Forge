const express = require("express");
const db = require("./db");
const { requireAuth, createRateLimiter } = require("./middleware/auth");

const router = express.Router();
const aiLimiter = createRateLimiter({ windowMs: 60 * 1000, max: 30 });

function queryAsync(sql, params = []) {
  return new Promise((resolve) => {
    db.query(sql, params, (err, rows) => {
      if (err) return resolve([]);
      return resolve(Array.isArray(rows) ? rows : []);
    });
  });
}

async function loadUserContext(userId, fallbackName) {
  const [users, enrolled, results] = await Promise.all([
    queryAsync("SELECT user_id, name, email FROM users WHERE user_id = ?", [userId]),
    queryAsync(
      `SELECT c.course_name, c.category, e.progress, e.completed
       FROM enrollments e
       JOIN courses c ON c.course_id = e.course_id
       WHERE e.user_id = ?
       ORDER BY e.progress ASC`,
      [userId]
    ),
    queryAsync(
      `SELECT score, percentage
       FROM assessment_results
       WHERE user_id = ?
       ORDER BY result_id DESC
       LIMIT 5`,
      [userId]
    ),
  ]);

  const user = users[0] || { user_id: userId, name: fallbackName || "Student" };
  const totalCourses = enrolled.length;
  const completedCourses = enrolled.filter(
    (c) => Number(c.completed) === 1 || Number(c.progress) >= 100
  ).length;
  const avgProgress = totalCourses
    ? Math.round(
        enrolled.reduce((sum, c) => sum + Number(c.progress || 0), 0) / totalCourses
      )
    : 0;

  const inProgress = enrolled.filter(
    (c) => Number(c.progress || 0) > 0 && Number(c.progress || 0) < 100
  );
  const nextCourse = inProgress[0] || enrolled.find((c) => Number(c.progress || 0) === 0) || null;
  const avgQuizScore = results.length
    ? Math.round(
        results.reduce((sum, r) => sum + Number(r.percentage || r.score || 0), 0) /
          results.length
      )
    : null;

  return {
    name: user.name || "Student",
    firstName: (user.name || "Student").split(" ")[0],
    totalCourses,
    completedCourses,
    avgProgress,
    enrolled,
    nextCourse,
    quizCount: results.length,
    avgQuizScore,
  };
}

function buildSmartReply(message, ctx, page) {
  const q = String(message || "").toLowerCase();
  const nextName = ctx.nextCourse?.course_name || "your first enrolled course";
  const nextPct = Number(ctx.nextCourse?.progress || 0);

  if (/hi|hello|hey|good morning|good evening|who are you|help/.test(q) && q.length < 40) {
    return {
      reply: `Hey **${ctx.firstName}**! 👋 I'm **SkillForge AI**, your personal career & learning mentor.\n\nRight now you have **${ctx.totalCourses} enrolled courses** with **${ctx.avgProgress}% average progress** and **${ctx.completedCourses} completed**.\n\nAsk me anything about what to study next, your progress, interview prep, projects, roadmaps, or account settings!`,
      suggestions: [
        "What should I study next?",
        "Analyze my progress",
        "Suggest portfolio projects",
        "Interview prep plan",
      ],
      actions: [
        { label: "Open Dashboard", to: "/dashboard" },
        { label: "My Learning", to: "/learning" },
      ],
    };
  }

  if (/next|study|continue|focus|today|what should|recommend/.test(q)) {
    const courseLines = ctx.enrolled
      .slice(0, 3)
      .map((c) => `• **${c.course_name}** — ${Number(c.progress || 0)}% complete`)
      .join("\n");

    return {
      reply: ctx.nextCourse
        ? `Based on your live SkillForge progress, **${ctx.firstName}**, here is your best next move:\n\n1. **Continue ${nextName}** (${nextPct}% done) — finish 1–2 lessons today to keep momentum strong.\n2. **Take a timed Skill Assessment** right after finishing a module to lock in the concept.\n3. **Review your Career Roadmap** to check your upcoming phase.\n\n**Your current snapshot:**\n${courseLines || "• Head to Explore Courses to enroll."}`
        : `You don't have any active courses yet, **${ctx.firstName}**. Visit **Explore Courses** to enroll in a foundational track (like HTML & CSS, JavaScript, Python, or SQL) and I'll guide you step by step!`,
      suggestions: ["Analyze my progress", "Explain my roadmap", "Take a skill assessment"],
      actions: [
        { label: "Go to My Learning", to: "/learning" },
        { label: "Explore Courses", to: "/courses" },
      ],
    };
  }

  if (/progress|score|readiness|analy|stats|how am i doing|performance/.test(q)) {
    const status =
      ctx.avgProgress >= 75
        ? "Strong momentum — you're approaching job readiness! 🚀"
        : ctx.avgProgress >= 40
        ? "Solid progress! Pushing one active course past 80% will lift your readiness fast."
        : "Great start! Consistency matters most — aim for 25–30 minutes daily.";

    return {
      reply: `Here's your live **Progress Analysis**, **${ctx.firstName}**:\n\n• **Enrolled Courses:** ${ctx.totalCourses}\n• **Completed Courses:** ${ctx.completedCourses}\n• **Overall Readiness Progress:** ${ctx.avgProgress}%\n• **Skill Assessments Taken:** ${ctx.quizCount}${ctx.avgQuizScore !== null ? ` (Avg: ${ctx.avgQuizScore}%)` : ""}\n\n**Mentor Insight:** ${status}\n\nFocusing next on **${nextName}** will give you the fastest boost.`,
      suggestions: ["What should I study next?", "How to earn badges?", "Interview prep plan"],
      actions: [
        { label: "Learning Insights", to: "/learning-insights" },
        { label: "View Progress", to: "/progress" },
      ],
    };
  }

  if (/roadmap|career|frontend|backend|full ?stack|data|cyber|ai|ml|path/.test(q)) {
    return {
      reply: `Here's a proven **4-Stage Career Roadmap** strategy for you, **${ctx.firstName}**:\n\n• **Stage 1 — Core Foundations:** Programming basics, Git, HTML/CSS/SQL depending on your role.\n• **Stage 2 — Core Framework:** React & APIs (Frontend), Node/Express & DBs (Backend), or Python/Pandas/BI (Data/AI).\n• **Stage 3 — Real Projects:** Ship 2–3 deployed portfolio projects with live links and clean READMEs.\n• **Stage 4 — Placement Prep:** DSA fundamentals, system design basics, timed assessments & mock interviews.\n\nYou can mark each phase complete inside the **Career Roadmap** page!`,
      suggestions: ["Suggest portfolio projects", "Interview prep plan", "What should I study next?"],
      actions: [
        { label: "Open Career Roadmap", to: "/roadmap" },
        { label: "Skill Assessment", to: "/assessment" },
      ],
    };
  }

  if (/project|portfolio|build|github|resume/.test(q)) {
    return {
      reply: `Here are **3 high-impact portfolio projects** to stand out to recruiters:\n\n1. **Full-Stack SaaS Dashboard** — Auth (JWT + bcrypt), REST API, database CRUD, charts & mobile responsiveness.\n2. **Smart Career / Study Tracker** — Track weekly goals, streak counters, quiz scores, and downloadable progress reports.\n3. **API-Powered Niche App** — Integrate a live external API with search, filters, caching, and error states.\n\n**Tip:** Always deploy live (Vercel/Railway), add screenshots + an architecture diagram to your README, and highlight *your own* technical decisions in interviews!`,
      suggestions: ["Interview prep plan", "Explain my roadmap", "Analyze my progress"],
      actions: [
        { label: "Explore Recommendations", to: "/recommendations" },
        { label: "Browse Courses", to: "/courses" },
      ],
    };
  }

  if (/interview|placement|dsa|job|assessment|quiz|test/.test(q)) {
    return {
      reply: `Let's get you **placement ready**, **${ctx.firstName}**! 💼\n\n• **Daily DSA:** 2 array/string/hash-map or tree problems (focus on explaining time & space complexity).\n• **Core CS:** Revise SQL joins/indexing, HTTP/REST status codes, JWT auth, and OOP basics.\n• **Mock Tests:** Use SkillForge's **Skill Assessment** tab to practice under timed conditions — your scores are graded securely on the server.\n• **Project Storytelling:** Be ready to demo *Problem → Architecture → Challenge Solved → Security/Scalability*.`,
      suggestions: ["Suggest portfolio projects", "What should I study next?", "How to earn badges?"],
      actions: [
        { label: "Start Skill Assessment", to: "/assessment" },
        { label: "View Achievements", to: "/achievements" },
      ],
    };
  }

  if (/physics|chemistry|biology|math|english|economics|history|civics|10th|11th|12th|board|ncert|notes|formula/.test(q)) {
    return {
      reply: `Great news, **${ctx.firstName}**! SkillForge now includes full **Class 10th–12th Courses & Revision Notes** alongside coding:\n\n• **Physics:** Motion, Electricity, Optics & Modern Physics + formula sheets\n• **Chemistry:** Atomic Structure, Acids/Bases, Organic & Electrochemistry\n• **Biology:** Cell Division, Genetics, Human Physiology & Biotechnology\n• **Mathematics:** Quadratics, AP, Trigonometry, Calculus & Probability\n• **English:** Grammar, Writing Templates & Literature Analysis\n• **Economics & History/Civics:** Demand/Supply, GDP, Freedom Movement & Constitution\n\nOpen **Explore Courses**, filter by **Class 10–12**, and click **Open Notes & Chapters**!`,
      suggestions: ["What should I study next?", "Analyze my progress", "Interview prep plan"],
      actions: [
        { label: "Class 10–12 Courses", to: "/courses" },
        { label: "My Learning", to: "/learning" },
      ],
    };
  }

  if (/badge|achievement|streak|reward|xp/.test(q)) {
    return {
      reply: `Unlock more **Achievements & Streaks** on SkillForge by:\n\n• Completing lessons consistently inside **My Learning**.\n• Finishing a full course to reach **100%** progress.\n• Scoring strongly on **Skill Assessments**.\n• Keeping your **Notification Preferences** enabled in Settings for learning reminders!`,
      suggestions: ["Analyze my progress", "Open notification settings", "What should I study next?"],
      actions: [
        { label: "View Achievements", to: "/achievements" },
        { label: "Notification Settings", to: "/settings" },
      ],
    };
  }

  if (/password|profile|setting|privacy|notification|email|account|security/.test(q)) {
    return {
      reply: `You can manage all of those right in **Settings**:\n\n• **Account tab:** Edit your Full Name & Email Address (updates across your dashboard & navbar immediately).\n• **Notifications tab:** Toggle Learning Reminders, Achievement Alerts, Weekly Reports & Assessment Updates.\n• **Privacy tab:** Control Profile Visibility (` + "`Private` / `Peers` / `Public`" + `), Leaderboard, Email visibility & Analytics consent.\n• **Security tab:** Change your password — must be **8+ characters** with **uppercase (A-Z)**, **lowercase (a-z)**, and **at least one number (0-9)**.`,
      suggestions: ["Analyze my progress", "What should I study next?"],
      actions: [
        { label: "Open Settings", to: "/settings" },
        { label: "View Profile", to: "/profile" },
      ],
    };
  }

  return {
    reply: `Great question, **${ctx.firstName}**! While you're on **${page || "SkillForge"}**, here's what I recommend based on your current **${ctx.avgProgress}%** average progress across **${ctx.totalCourses} courses**:\n\n• Focus on completing **${nextName}** (${nextPct}% done) next.\n• Check your weak topics with a timed **Skill Assessment**.\n• If you're asking about a specific topic (like **React, Node.js, SQL, Python, DSA, interviews, or projects**), let me know and I'll break down a tailored plan!`,
    suggestions: [
      "What should I study next?",
      "Analyze my progress",
      "Suggest portfolio projects",
      "Interview prep plan",
    ],
    actions: [
      { label: "Open Dashboard", to: "/dashboard" },
      { label: "Career Roadmap", to: "/roadmap" },
    ],
  };
}

async function tryGeminiReply(message, ctx, history, page) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const enrolledSummary = ctx.enrolled.length
    ? ctx.enrolled.map((c) => `${c.course_name} (${c.progress || 0}%)`).join(", ")
    : "None yet";

  const systemPrompt = `You are SkillForge AI, a friendly, concise, encouraging career mentor inside the SkillForge learning platform.
Student context:
- Name: ${ctx.name}
- Current page: ${page || "/dashboard"}
- Enrolled courses: ${enrolledSummary}
- Completed courses: ${ctx.completedCourses}/${ctx.totalCourses}
- Average progress: ${ctx.avgProgress}%
- Assessments taken: ${ctx.quizCount}${ctx.avgQuizScore !== null ? ` (avg ${ctx.avgQuizScore}%)` : ""}

Keep answers practical, structured with short bullets, under 180 words, and directly helpful to the student.`;

  const contents = [
    ...(Array.isArray(history) ? history.slice(-6) : []).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.text || "").slice(0, 800) }],
    })),
    { role: "user", parts: [{ text: String(message).slice(0, 1000) }] },
  ];

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.65, maxOutputTokens: 350 },
        }),
      }
    );

    if (!response.ok) return null;
    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text ? text.trim() : null;
  } catch {
    return null;
  }
}

router.post("/chat", requireAuth, aiLimiter, async (req, res) => {
  const message = String(req.body?.message || "").trim();
  const page = String(req.body?.page || "/dashboard");
  const history = Array.isArray(req.body?.history) ? req.body.history : [];

  if (!message) {
    return res.status(400).json({ message: "Please enter a message for SkillForge AI." });
  }

  try {
    const ctx = await loadUserContext(req.user.userId, req.user.name);
    const geminiText = await tryGeminiReply(message, ctx, history, page);

    if (geminiText) {
      return res.json({
        reply: geminiText,
        mode: "gemini",
        suggestions: [
          "What should I study next?",
          "Analyze my progress",
          "Interview prep plan",
        ],
        actions: [
          { label: "My Learning", to: "/learning" },
          { label: "Career Roadmap", to: "/roadmap" },
        ],
      });
    }

    const smart = buildSmartReply(message, ctx, page);
    return res.json({
      ...smart,
      mode: "smart-mentor",
    });
  } catch (err) {
    console.error("AI Mentor Error:", err);
    return res.status(500).json({
      message: "SkillForge AI is temporarily unavailable. Please try again.",
    });
  }
});

module.exports = router;
