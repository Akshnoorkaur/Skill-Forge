
const express = require("express");
const bcrypt = require("bcrypt");
const db = require("./db");
const { signToken, requireAuth, requireSelf, createRateLimiter } = require("./middleware/auth");

const router = express.Router();
const authLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 25 });
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_PREFERENCES = {
    notifications: {
        learningReminders: true,
        achievementAlerts: true,
        weeklyReports: true,
        assessmentUpdates: true
    },
    privacy: {
        profileVisibility: "peers",
        showProgressOnLeaderboard: true,
        showEmailOnProfile: false,
        dataAnalyticsConsent: true
    }
};

function validatePassword(password) {
    const value = String(password || "");
    if (value.length < 8) {
        return "Password must be at least 8 characters long.";
    }
    if (!/[A-Z]/.test(value)) {
        return "Password must include at least one uppercase letter (A-Z).";
    }
    if (!/[a-z]/.test(value)) {
        return "Password must include at least one lowercase letter (a-z).";
    }
    if (!/[0-9]/.test(value)) {
        return "Password must include at least one number (0-9).";
    }
    return null;
}

// Ensure user_preferences table exists without requiring manual migrations
let preferencesTableReady = false;
function ensurePreferencesTable(callback) {
    if (preferencesTableReady) return callback(null);
    const createSql = `
        CREATE TABLE IF NOT EXISTS user_preferences (
            user_id INT PRIMARY KEY,
            learning_reminders TINYINT(1) NOT NULL DEFAULT 1,
            achievement_alerts TINYINT(1) NOT NULL DEFAULT 1,
            weekly_reports TINYINT(1) NOT NULL DEFAULT 1,
            assessment_updates TINYINT(1) NOT NULL DEFAULT 1,
            profile_visibility VARCHAR(20) NOT NULL DEFAULT 'peers',
            show_leaderboard TINYINT(1) NOT NULL DEFAULT 1,
            show_email TINYINT(1) NOT NULL DEFAULT 0,
            analytics_consent TINYINT(1) NOT NULL DEFAULT 1,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
    `;
    db.query(createSql, (err) => {
        if (!err) preferencesTableReady = true;
        callback(err);
    });
}

// USER REGISTRATION
router.post("/register", authLimiter, (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const trimmedName = String(name).trim();

    if (!EMAIL_REGEX.test(normalizedEmail)) {
        return res.status(400).json({
            message: "Please enter a valid email address"
        });
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
        return res.status(400).json({
            message: passwordError
        });
    }

    const checkSql = "SELECT user_id FROM users WHERE email = ?";

    db.query(checkSql, [normalizedEmail], async (err, result) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (result.length > 0) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);

            const insertSql = `
                INSERT INTO users (name, email, password_hash)
                VALUES (?, ?, ?)
            `;

            db.query(
                insertSql,
                [trimmedName, normalizedEmail, hashedPassword],
                (err, insertResult) => {

                    if (err) {
                        console.error(err);

                        return res.status(500).json({
                            message: "Registration failed"
                        });
                    }

                    const newUserId = insertResult.insertId;

                    // AUTOMATICALLY ENROLL USER IN ALL COURSES
                    const enrollmentSql = `
                        INSERT INTO enrollments
                        (user_id, course_id, progress, completed)

                        SELECT ?, course_id, 0, 0
                        FROM courses
                    `;

                    db.query(
                        enrollmentSql,
                        [newUserId],
                        (err, enrollmentResult) => {

                            if (err || enrollmentResult.affectedRows === 0) {

                                console.error("Enrollment error:", err);

                                // Remove newly created user if enrollment fails
                                db.query(
                                    "DELETE FROM users WHERE user_id = ?",
                                    [newUserId]
                                );

                                return res.status(500).json({
                                    message: "Course enrollment failed"
                                });
                            }

                            const token = signToken({
                                userId: newUserId,
                                email: normalizedEmail,
                                name: trimmedName
                            });

                            res.status(201).json({
                                message: "Registration successful!",
                                user_id: newUserId,
                                enrolled_courses: enrollmentResult.affectedRows,
                                token,
                                user: {
                                    user_id: newUserId,
                                    name: trimmedName,
                                    email: normalizedEmail
                                }
                            });
                        }
                    );
                }
            );

        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: "Something went wrong"
            });
        }
    });
});


// USER LOGIN
router.post("/login", authLimiter, (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Please enter email and password"
        });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const sql = "SELECT user_id, name, email, password_hash FROM users WHERE email = ?";

    db.query(sql, [normalizedEmail], async (err, result) => {

        if (err) {
            console.error("LOGIN DATABASE ERROR:", err);

            return res.status(500).json({
                message: "Database error"
            });
        }

        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        try {
            const user = result[0];

            const match = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!match) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            const token = signToken({
                userId: user.user_id,
                email: user.email,
                name: user.name
            });

            res.json({
                message: "Login successful!",
                token,
                user: {
                    user_id: user.user_id,
                    name: user.name,
                    email: user.email
                }
            });

        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: "Login failed"
            });
        }
    });
});

// GET LOGGED-IN USER PROFILE (protected + self-only)
router.get(
    "/profile/:userId",
    requireAuth,
    requireSelf((req) => req.params.userId),
    (req, res) => {
    const userId = req.params.userId;

    const sql = `
        SELECT user_id, name, email
        FROM users
        WHERE user_id = ?
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) {
            console.error("PROFILE DATABASE ERROR:", err);

            return res.status(500).json({
                message: "Unable to fetch profile"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Profile fetched successfully",
            user: result[0]
        });
    });
});

// UPDATE LOGGED-IN USER PROFILE (protected + self-only)
router.put(
    "/profile/:userId",
    requireAuth,
    requireSelf((req) => req.params.userId),
    (req, res) => {
        const userId = Number(req.params.userId);
        const trimmedName = String(req.body?.name || "").trim();
        const normalizedEmail = String(req.body?.email || "").trim().toLowerCase();

        if (!trimmedName || trimmedName.length < 2) {
            return res.status(400).json({
                message: "Full name must be at least 2 characters."
            });
        }

        if (!EMAIL_REGEX.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        db.query(
            "SELECT user_id FROM users WHERE email = ? AND user_id != ?",
            [normalizedEmail, userId],
            (err, existing) => {
                if (err) {
                    console.error("UPDATE PROFILE CHECK ERROR:", err);
                    return res.status(500).json({ message: "Database error" });
                }

                if (existing.length > 0) {
                    return res.status(409).json({
                        message: "This email address is already in use by another account."
                    });
                }

                db.query(
                    "UPDATE users SET name = ?, email = ? WHERE user_id = ?",
                    [trimmedName, normalizedEmail, userId],
                    (updateErr) => {
                        if (updateErr) {
                            console.error("UPDATE PROFILE ERROR:", updateErr);
                            return res.status(500).json({ message: "Failed to update profile." });
                        }

                        const updatedUser = {
                            user_id: userId,
                            name: trimmedName,
                            email: normalizedEmail
                        };

                        const token = signToken({
                            userId,
                            email: normalizedEmail,
                            name: trimmedName
                        });

                        return res.json({
                            message: "Profile updated successfully!",
                            user: updatedUser,
                            token
                        });
                    }
                );
            }
        );
    }
);

// CHANGE PASSWORD (protected + self-only + strong password policy)
router.put(
    "/change-password/:userId",
    authLimiter,
    requireAuth,
    requireSelf((req) => req.params.userId),
    (req, res) => {
        const userId = Number(req.params.userId);
        const { currentPassword, newPassword } = req.body || {};

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Both current password and new password are required."
            });
        }

        const passwordError = validatePassword(newPassword);
        if (passwordError) {
            return res.status(400).json({ message: passwordError });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                message: "New password must be different from your current password."
            });
        }

        db.query(
            "SELECT user_id, password_hash FROM users WHERE user_id = ?",
            [userId],
            async (err, rows) => {
                if (err) {
                    console.error("CHANGE PASSWORD DB ERROR:", err);
                    return res.status(500).json({ message: "Database error" });
                }

                if (rows.length === 0) {
                    return res.status(404).json({ message: "User not found" });
                }

                try {
                    const match = await bcrypt.compare(currentPassword, rows[0].password_hash);
                    if (!match) {
                        return res.status(401).json({
                            message: "Current password is incorrect."
                        });
                    }

                    const newHash = await bcrypt.hash(newPassword, 10);
                    db.query(
                        "UPDATE users SET password_hash = ? WHERE user_id = ?",
                        [newHash, userId],
                        (updateErr) => {
                            if (updateErr) {
                                console.error("UPDATE PASSWORD ERROR:", updateErr);
                                return res.status(500).json({
                                    message: "Failed to update password."
                                });
                            }

                            return res.json({
                                message: "Password changed successfully!"
                            });
                        }
                    );
                } catch (error) {
                    console.error("CHANGE PASSWORD ERROR:", error);
                    return res.status(500).json({ message: "Unable to change password." });
                }
            }
        );
    }
);

// GET NOTIFICATION & PRIVACY PREFERENCES (protected + self-only)
router.get(
    "/preferences/:userId",
    requireAuth,
    requireSelf((req) => req.params.userId),
    (req, res) => {
        const userId = Number(req.params.userId);
        ensurePreferencesTable((tableErr) => {
            if (tableErr) {
                console.error("PREFERENCES TABLE ERROR:", tableErr);
                return res.json({ preferences: DEFAULT_PREFERENCES });
            }

            db.query(
                "SELECT * FROM user_preferences WHERE user_id = ?",
                [userId],
                (err, rows) => {
                    if (err || rows.length === 0) {
                        return res.json({ preferences: DEFAULT_PREFERENCES });
                    }

                    const r = rows[0];
                    return res.json({
                        preferences: {
                            notifications: {
                                learningReminders: Boolean(r.learning_reminders),
                                achievementAlerts: Boolean(r.achievement_alerts),
                                weeklyReports: Boolean(r.weekly_reports),
                                assessmentUpdates: Boolean(r.assessment_updates)
                            },
                            privacy: {
                                profileVisibility: r.profile_visibility || "peers",
                                showProgressOnLeaderboard: Boolean(r.show_leaderboard),
                                showEmailOnProfile: Boolean(r.show_email),
                                dataAnalyticsConsent: Boolean(r.analytics_consent)
                            }
                        }
                    });
                }
            );
        });
    }
);

// SAVE NOTIFICATION & PRIVACY PREFERENCES (protected + self-only)
router.put(
    "/preferences/:userId",
    requireAuth,
    requireSelf((req) => req.params.userId),
    (req, res) => {
        const userId = Number(req.params.userId);
        const notif = req.body?.notifications || {};
        const priv = req.body?.privacy || {};
        const allowedVisibility = ["private", "peers", "public"];
        const visibility = allowedVisibility.includes(priv.profileVisibility)
            ? priv.profileVisibility
            : "peers";

        const normalized = {
            notifications: {
                learningReminders: notif.learningReminders !== undefined ? Boolean(notif.learningReminders) : true,
                achievementAlerts: notif.achievementAlerts !== undefined ? Boolean(notif.achievementAlerts) : true,
                weeklyReports: notif.weeklyReports !== undefined ? Boolean(notif.weeklyReports) : true,
                assessmentUpdates: notif.assessmentUpdates !== undefined ? Boolean(notif.assessmentUpdates) : true
            },
            privacy: {
                profileVisibility: visibility,
                showProgressOnLeaderboard: priv.showProgressOnLeaderboard !== undefined ? Boolean(priv.showProgressOnLeaderboard) : true,
                showEmailOnProfile: priv.showEmailOnProfile !== undefined ? Boolean(priv.showEmailOnProfile) : false,
                dataAnalyticsConsent: priv.dataAnalyticsConsent !== undefined ? Boolean(priv.dataAnalyticsConsent) : true
            }
        };

        ensurePreferencesTable((tableErr) => {
            if (tableErr) {
                console.error("PREFERENCES TABLE ERROR:", tableErr);
                return res.status(500).json({
                    message: "Unable to save preferences right now."
                });
            }

            const upsertSql = `
                INSERT INTO user_preferences (
                    user_id,
                    learning_reminders,
                    achievement_alerts,
                    weekly_reports,
                    assessment_updates,
                    profile_visibility,
                    show_leaderboard,
                    show_email,
                    analytics_consent
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                    learning_reminders = VALUES(learning_reminders),
                    achievement_alerts = VALUES(achievement_alerts),
                    weekly_reports = VALUES(weekly_reports),
                    assessment_updates = VALUES(assessment_updates),
                    profile_visibility = VALUES(profile_visibility),
                    show_leaderboard = VALUES(show_leaderboard),
                    show_email = VALUES(show_email),
                    analytics_consent = VALUES(analytics_consent)
            `;

            db.query(
                upsertSql,
                [
                    userId,
                    normalized.notifications.learningReminders ? 1 : 0,
                    normalized.notifications.achievementAlerts ? 1 : 0,
                    normalized.notifications.weeklyReports ? 1 : 0,
                    normalized.notifications.assessmentUpdates ? 1 : 0,
                    normalized.privacy.profileVisibility,
                    normalized.privacy.showProgressOnLeaderboard ? 1 : 0,
                    normalized.privacy.showEmailOnProfile ? 1 : 0,
                    normalized.privacy.dataAnalyticsConsent ? 1 : 0
                ],
                (err) => {
                    if (err) {
                        console.error("SAVE PREFERENCES ERROR:", err);
                        return res.status(500).json({
                            message: "Failed to save preferences."
                        });
                    }

                    return res.json({
                        message: "Preferences saved successfully!",
                        preferences: normalized
                    });
                }
            );
        });
    }
);

module.exports = router;
