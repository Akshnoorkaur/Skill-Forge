import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { apiFetch, clearAuthSession } from "../services/api";
import { checkPasswordStrength } from "../utils/password";
import PasswordRules from "../components/PasswordRules";
import AppIcon, { CosmicIconBadge } from "../components/AppIcon";
import "../styles/Settings.css";

const DEFAULT_NOTIFICATIONS = {
  learningReminders: true,
  achievementAlerts: true,
  weeklyReports: true,
  assessmentUpdates: true,
};

const DEFAULT_PRIVACY = {
  profileVisibility: "peers",
  showProgressOnLeaderboard: true,
  showEmailOnProfile: false,
  dataAnalyticsConsent: true,
};

const DEFAULT_APPEARANCE = {
  compactMode: false,
  reduceMotion: false,
};

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
}

function Settings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const validTabs = ["Account", "Notifications", "Privacy", "Appearance", "Security"];
  const initialTab = validTabs.includes(searchParams.get("tab"))
    ? searchParams.get("tab")
    : "Account";
  const [activeTab, setActiveTabState] = useState(initialTab);

  const setActiveTab = (tab) => {
    setActiveTabState(tab);
    setSearchParams({ tab }, { replace: true });
  };

  useEffect(() => {
    const paramTab = searchParams.get("tab");
    if (paramTab && validTabs.includes(paramTab) && paramTab !== activeTab) {
      setActiveTabState(paramTab);
    }
  }, [searchParams]);
  const [user, setUser] = useState(readStoredUser);
  const userId = user?.user_id || user?.id;

  // Edit profile state
  const [profileName, setProfileName] = useState(user.name || "");
  const [profileEmail, setProfileEmail] = useState(user.email || "");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState({ type: "", text: "" });

  // Notification preferences state
  const [notifications, setNotifications] = useState(() => {
    try {
      const cached = JSON.parse(localStorage.getItem("sf_notifications") || "null");
      return { ...DEFAULT_NOTIFICATIONS, ...(cached || {}) };
    } catch {
      return DEFAULT_NOTIFICATIONS;
    }
  });
  const [notifSaving, setNotifSaving] = useState(false);
  const [notifFeedback, setNotifFeedback] = useState({ type: "", text: "" });

  // Privacy settings state
  const [privacy, setPrivacy] = useState(() => {
    try {
      const cached = JSON.parse(localStorage.getItem("sf_privacy") || "null");
      return { ...DEFAULT_PRIVACY, ...(cached || {}) };
    } catch {
      return DEFAULT_PRIVACY;
    }
  });
  const [privacySaving, setPrivacySaving] = useState(false);
  const [privacyFeedback, setPrivacyFeedback] = useState({ type: "", text: "" });

  // Appearance settings state (persisted locally)
  const [appearance, setAppearance] = useState(() => {
    try {
      const cached = JSON.parse(localStorage.getItem("sf_appearance") || "null");
      return { ...DEFAULT_APPEARANCE, ...(cached || {}) };
    } catch {
      return DEFAULT_APPEARANCE;
    }
  });
  const [appearanceFeedback, setAppearanceFeedback] = useState("");

  // Change password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirmNew, setShowConfirmNew] = useState(false);
  const [passSaving, setPassSaving] = useState(false);
  const [passFeedback, setPassFeedback] = useState({ type: "", text: "" });

  const settingsMenu = [
    { name: "Account", icon: "user", variant: "violet" },
    { name: "Notifications", icon: "bell", variant: "amber" },
    { name: "Privacy", icon: "shield", variant: "cyan" },
    { name: "Appearance", icon: "palette", variant: "magenta" },
    { name: "Security", icon: "lock", variant: "emerald" },
  ];

  // Fetch saved preferences from backend on mount
  useEffect(() => {
    if (!userId) return;
    let active = true;

    apiFetch(`/api/auth/preferences/${userId}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.preferences) return;
        if (data.preferences.notifications) {
          setNotifications({ ...DEFAULT_NOTIFICATIONS, ...data.preferences.notifications });
          localStorage.setItem(
            "sf_notifications",
            JSON.stringify(data.preferences.notifications)
          );
        }
        if (data.preferences.privacy) {
          setPrivacy({ ...DEFAULT_PRIVACY, ...data.preferences.privacy });
          localStorage.setItem("sf_privacy", JSON.stringify(data.preferences.privacy));
        }
      })
      .catch(() => {
        // Keep cached defaults seamlessly if offline
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileFeedback({ type: "", text: "" });

    const trimmedName = profileName.trim();
    const trimmedEmail = profileEmail.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setProfileFeedback({
        type: "error",
        text: "Full name must be at least 2 characters long.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setProfileFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (!userId) {
      setProfileFeedback({
        type: "error",
        text: "Session expired. Please log in again.",
      });
      return;
    }

    try {
      setProfileSaving(true);
      const response = await apiFetch(`/api/auth/profile/${userId}`, {
        method: "PUT",
        body: JSON.stringify({ name: trimmedName, email: trimmedEmail }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile.");
      }

      const updatedUser = data.user || { ...user, name: trimmedName, email: trimmedEmail };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      setUser(updatedUser);
      setProfileName(updatedUser.name);
      setProfileEmail(updatedUser.email);
      window.dispatchEvent(new Event("sf-user-updated"));

      setProfileFeedback({
        type: "success",
        text: data.message || "Profile updated successfully!",
      });
    } catch (err) {
      setProfileFeedback({
        type: "error",
        text: err.message || "Failed to update profile.",
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const persistPreferences = async (nextNotifications, nextPrivacy, setSaving, setFeedback) => {
    setFeedback({ type: "", text: "" });
    localStorage.setItem("sf_notifications", JSON.stringify(nextNotifications));
    localStorage.setItem("sf_privacy", JSON.stringify(nextPrivacy));

    if (!userId) {
      setFeedback({ type: "success", text: "Preferences saved locally." });
      return;
    }

    try {
      setSaving(true);
      const response = await apiFetch(`/api/auth/preferences/${userId}`, {
        method: "PUT",
        body: JSON.stringify({
          notifications: nextNotifications,
          privacy: nextPrivacy,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save preferences to server.");
      }

      setFeedback({
        type: "success",
        text: data.message || "Preferences saved successfully!",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Saved locally, but server sync failed.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPassFeedback({ type: "", text: "" });

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      setPassFeedback({
        type: "error",
        text: "Please fill in all password fields.",
      });
      return;
    }

    const strength = checkPasswordStrength(newPassword);
    if (!strength.valid) {
      setPassFeedback({ type: "error", text: strength.error });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPassFeedback({
        type: "error",
        text: "New password and confirmation do not match.",
      });
      return;
    }

    if (currentPassword === newPassword) {
      setPassFeedback({
        type: "error",
        text: "New password must be different from your current password.",
      });
      return;
    }

    if (!userId) {
      setPassFeedback({
        type: "error",
        text: "Session expired. Please log in again.",
      });
      return;
    }

    try {
      setPassSaving(true);
      const response = await apiFetch(`/api/auth/change-password/${userId}`, {
        method: "PUT",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to change password.");
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setPassFeedback({
        type: "success",
        text: data.message || "Password changed successfully!",
      });
    } catch (err) {
      setPassFeedback({
        type: "error",
        text: err.message || "Unable to change password.",
      });
    } finally {
      setPassSaving(false);
    }
  };

  const handleSaveAppearance = (next) => {
    setAppearance(next);
    localStorage.setItem("sf_appearance", JSON.stringify(next));
    setAppearanceFeedback("Appearance preference saved!");
    setTimeout(() => setAppearanceFeedback(""), 2500);
  };

  const renderFeedback = (feedback) => {
    if (!feedback?.text) return null;
    return (
      <div
        className={`settings-alert ${feedback.type === "success" ? "success" : "error"}`}
        role="status"
      >
        {feedback.text}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Account":
        return (
          <div className="settings-content">
            <div className="settings-section-header">
              <h2>Edit Profile</h2>
              <p>Update your personal account details saved across SkillForge.</p>
            </div>

            <form className="settings-card" onSubmit={handleSaveProfile}>
              <div className="settings-profile">
                <div className="settings-avatar">
                  {(profileName || user.name || "S").charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3>{user.name || "Student"}</h3>
                  <p>{user.email || "No email available"}</p>
                </div>
              </div>

              <div className="settings-divider"></div>

              <div className="settings-field">
                <label htmlFor="settings-full-name">Full Name</label>
                <input
                  id="settings-full-name"
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="settings-field">
                <label htmlFor="settings-email">Email Address</label>
                <input
                  id="settings-email"
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              {renderFeedback(profileFeedback)}

              <div className="settings-actions-row">
                <button
                  type="button"
                  className="settings-secondary-btn"
                  onClick={() => {
                    setProfileName(user.name || "");
                    setProfileEmail(user.email || "");
                    setProfileFeedback({ type: "", text: "" });
                  }}
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="settings-primary-btn"
                  disabled={profileSaving}
                >
                  {profileSaving ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </form>
          </div>
        );

      case "Notifications":
        return (
          <div className="settings-content">
            <div className="settings-section-header">
              <h2>Notification Preferences</h2>
              <p>Choose which alerts and updates you want to receive.</p>
            </div>

            <div className="settings-card">
              {[
                {
                  key: "learningReminders",
                  title: "Learning Reminders",
                  description: "Get gentle nudges to keep your study streak active.",
                },
                {
                  key: "achievementAlerts",
                  title: "Achievement Alerts",
                  description: "Stay notified when you unlock new badges and milestones.",
                },
                {
                  key: "weeklyReports",
                  title: "Weekly Progress Reports",
                  description: "Receive a weekly summary of completed lessons and time spent.",
                },
                {
                  key: "assessmentUpdates",
                  title: "Assessment & Skill Updates",
                  description: "Get notified when new skill assessments match your career track.",
                },
              ].map((item) => (
                <div className="settings-option" key={item.key}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={Boolean(notifications[item.key])}
                      onChange={(e) =>
                        setNotifications((prev) => ({
                          ...prev,
                          [item.key]: e.target.checked,
                        }))
                      }
                    />
                    <span className="settings-slider"></span>
                  </label>
                </div>
              ))}

              {renderFeedback(notifFeedback)}

              <div className="settings-actions-row">
                <button
                  type="button"
                  className="settings-primary-btn"
                  disabled={notifSaving}
                  onClick={() =>
                    persistPreferences(
                      notifications,
                      privacy,
                      setNotifSaving,
                      setNotifFeedback
                    )
                  }
                >
                  {notifSaving ? "Saving..." : "Save Preferences"}
                </button>
              </div>
            </div>
          </div>
        );

      case "Privacy":
        return (
          <div className="settings-content">
            <div className="settings-section-header">
              <h2>Privacy Settings</h2>
              <p>Control who can see your learning profile and how data is used.</p>
            </div>

            <div className="settings-card">
              <div className="settings-field">
                <label htmlFor="privacy-visibility">Profile Visibility</label>
                <select
                  id="privacy-visibility"
                  className="settings-select"
                  value={privacy.profileVisibility}
                  onChange={(e) =>
                    setPrivacy((prev) => ({
                      ...prev,
                      profileVisibility: e.target.value,
                    }))
                  }
                >
                  <option value="private">Private — Only you can view your profile</option>
                  <option value="peers">SkillForge Peers — Visible to fellow learners</option>
                  <option value="public">Public — Anyone with your link can view</option>
                </select>
              </div>

              <div className="settings-divider"></div>

              {[
                {
                  key: "showProgressOnLeaderboard",
                  title: "Show Progress on Leaderboard",
                  description: "Display your streak and readiness score in student rankings.",
                },
                {
                  key: "showEmailOnProfile",
                  title: "Show Email Address on Profile",
                  description: "Allow others to see your registered email address.",
                },
                {
                  key: "dataAnalyticsConsent",
                  title: "Personalized Learning Analytics",
                  description: "Use completed lessons and quiz scores to tailor recommendations.",
                },
              ].map((item) => (
                <div className="settings-option" key={item.key}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={Boolean(privacy[item.key])}
                      onChange={(e) =>
                        setPrivacy((prev) => ({
                          ...prev,
                          [item.key]: e.target.checked,
                        }))
                      }
                    />
                    <span className="settings-slider"></span>
                  </label>
                </div>
              ))}

              {renderFeedback(privacyFeedback)}

              <div className="settings-actions-row">
                <button
                  type="button"
                  className="settings-primary-btn"
                  disabled={privacySaving}
                  onClick={() =>
                    persistPreferences(
                      notifications,
                      privacy,
                      setPrivacySaving,
                      setPrivacyFeedback
                    )
                  }
                >
                  {privacySaving ? "Saving..." : "Save Privacy Settings"}
                </button>
              </div>
            </div>
          </div>
        );

      case "Appearance":
        return (
          <div className="settings-content">
            <div className="settings-section-header">
              <h2>Appearance</h2>
              <p>Customize how SkillForge looks on your screen.</p>
            </div>

            <div className="settings-card">
              <div className="settings-option">
                <div>
                  <h3>Dark Theme</h3>
                  <p>Keep the classic SkillForge dark appearance.</p>
                </div>
                <span className="settings-active-label">Active</span>
              </div>

              <div className="settings-divider"></div>

              <div className="settings-option">
                <div>
                  <h3>Compact Layout</h3>
                  <p>Slightly reduce card spacing on smaller screens.</p>
                </div>
                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={appearance.compactMode}
                    onChange={(e) =>
                      handleSaveAppearance({
                        ...appearance,
                        compactMode: e.target.checked,
                      })
                    }
                  />
                  <span className="settings-slider"></span>
                </label>
              </div>

              <div className="settings-option">
                <div>
                  <h3>Reduce Animations</h3>
                  <p>Minimize motion effects across cards and navigation.</p>
                </div>
                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={appearance.reduceMotion}
                    onChange={(e) =>
                      handleSaveAppearance({
                        ...appearance,
                        reduceMotion: e.target.checked,
                      })
                    }
                  />
                  <span className="settings-slider"></span>
                </label>
              </div>

              {appearanceFeedback && (
                <div className="settings-alert success">{appearanceFeedback}</div>
              )}
            </div>
          </div>
        );

      case "Security":
        return (
          <div className="settings-content">
            <div className="settings-section-header">
              <h2>Security &amp; Password</h2>
              <p>Update your password and manage active login sessions.</p>
            </div>

            <form className="settings-card" onSubmit={handleChangePassword} noValidate>
              <h3 className="settings-card-subtitle">Change Password</h3>

              <div className="settings-field">
                <label htmlFor="current-password">Current Password</label>
                <div className="settings-input-wrap">
                  <input
                    id="current-password"
                    type={showCurrent ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    required
                  />
                  <button
                    type="button"
                    className="settings-eye-btn"
                    aria-label={showCurrent ? "Hide current password" : "Show current password"}
                    onClick={() => setShowCurrent((v) => !v)}
                  >
                    <AppIcon name={showCurrent ? "eyeOff" : "eye"} size={16} />
                  </button>
                </div>
              </div>

              <div className="settings-field">
                <label htmlFor="new-password">New Password</label>
                <div className="settings-input-wrap">
                  <input
                    id="new-password"
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Create a strong new password"
                    required
                  />
                  <button
                    type="button"
                    className="settings-eye-btn"
                    aria-label={showNew ? "Hide new password" : "Show new password"}
                    onClick={() => setShowNew((v) => !v)}
                  >
                    <AppIcon name={showNew ? "eyeOff" : "eye"} size={16} />
                  </button>
                </div>
                <PasswordRules password={newPassword} />
              </div>

              <div className="settings-field">
                <label htmlFor="confirm-new-password">Confirm New Password</label>
                <div className="settings-input-wrap">
                  <input
                    id="confirm-new-password"
                    type={showConfirmNew ? "text" : "password"}
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    required
                  />
                  <button
                    type="button"
                    className="settings-eye-btn"
                    aria-label={showConfirmNew ? "Hide confirm password" : "Show confirm password"}
                    onClick={() => setShowConfirmNew((v) => !v)}
                  >
                    <AppIcon name={showConfirmNew ? "eyeOff" : "eye"} size={16} />
                  </button>
                </div>
              </div>

              {renderFeedback(passFeedback)}

              <div className="settings-actions-row">
                <button
                  type="submit"
                  className="settings-primary-btn"
                  disabled={passSaving}
                >
                  {passSaving ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>

            <div className="settings-card" style={{ marginTop: 18 }}>
              <div className="settings-option">
                <div>
                  <h3>Logout</h3>
                  <p>Sign out of your SkillForge account on this browser.</p>
                </div>
                <button
                  type="button"
                  className="settings-logout-btn"
                  onClick={() => {
                    clearAuthSession();
                    localStorage.removeItem("rememberMe");
                    window.location.href = "/login";
                  }}
                >
                  Log Out
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account, notifications, privacy, and security.</p>
        </div>
      </div>

      <div className="settings-layout">
        <div className="settings-navigation">
          <h3>Settings</h3>

          {settingsMenu.map((item) => (
            <button
              type="button"
              key={item.name}
              className={`settings-nav-item ${activeTab === item.name ? "active" : ""}`}
              onClick={() => setActiveTab(item.name)}
            >
              <CosmicIconBadge name={item.icon} size={15} variant={item.variant} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="settings-main">{renderContent()}</div>
      </div>
    </div>
  );
}

export default Settings;
