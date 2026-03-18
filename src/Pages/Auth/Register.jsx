import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { register, login, storeAuth } from '../../API-call';

const TERMS_CONTENT = `
  Welcome to dp. By using our Services, you are agreeing to these terms. Please read them carefully.
  Our Services are very diverse, so sometimes additional terms or product requirements (including age requirements) may apply.

  **Using our Services**
  You must follow any policies made available to you within the Services. Using our Services does not give you ownership of any intellectual property rights in our Services or the content you access.

  **Your dp Account**
  You may need a dp Account in order to use some of our Services. To protect your dp Account, keep your password confidential. You are responsible for the activity that happens on or through your dp Account.

  **Privacy and Copyright Protection**
  dp's privacy policies explain how we treat your personal data and protect your privacy when you use our Services. By using our Services, you agree that dp can use such data in accordance with our privacy policies.

  **Modifying and Terminating our Services**
  We are constantly changing and improving our Services. We may add or remove functionalities or features, and we may suspend or stop a Service altogether.

  **Our Warranties and Disclaimers**
  OTHER THAN AS EXPRESSLY SET OUT IN THESE TERMS, NEITHER dp NOR ITS SUPPLIERS OR DISTRIBUTORS MAKE ANY SPECIFIC PROMISES ABOUT THE SERVICES. WE PROVIDE THE SERVICES "AS IS".

  **Liability for our Services**
  WHEN PERMITTED BY LAW, dp, AND dp'S SUPPLIERS AND DISTRIBUTORS, WILL NOT BE RESPONSIBLE FOR LOST PROFITS, REVENUES, OR DATA, FINANCIAL LOSSES OR INDIRECT, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES.

  **About these Terms**
  We may modify these terms or any additional terms that apply to a Service. The laws of California, U.S.A. will apply to any disputes arising out of or relating to these terms or the Services.
`;

function Panel({ isOpen, isClosed, title, children, onClose }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 10,
        background: "#fff",
        overflowY: "auto",
        padding: "2rem",
        transform: isOpen ? "translateY(0)" : isClosed ? "translateY(-110%)" : "translateY(-110%)",
        opacity: isOpen ? 1 : 0,
        transition: "transform 0.5s cubic-bezier(.22,1,.36,1), opacity 0.4s ease",
        borderRadius: "16px",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: "1rem",
          right: "1rem",
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "none",
          background: "#f0f0f0",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          color: "#666",
          transition: "background 0.2s",
        }}
        onMouseOver={e => e.currentTarget.style.background = "#e0e0e0"}
        onMouseOut={e => e.currentTarget.style.background = "#f0f0f0"}
      >
        ✕
      </button>
      {children}
    </div>
  );
}

export default function LoginForm() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [panel, setPanel] = useState(null); // null | 'terms' | 'recovery'
  const [recoverInput, setRecoverInput] = useState("");
  const [recoverSent, setRecoverSent] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "", remember: true });
  const [signupData, setSignupData] = useState({ email: "", username: "", password: "", role: "user" });
  const [slideIndex, setSlideIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const slides = [
    { emoji: "✦", text: "Connect with simplicity" },
    { emoji: "⚙", text: "Built for performance" },
    { emoji: "◉", text: "Designed for you" },
    { emoji: "◈", text: "Secure by default" },
  ];

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setSlideIndex(i => (i + 1) % slides.length);
    }, 3850);
    return () => clearInterval(interval);
  }, []);

  const handleRecoverySubmit = () => {
    if (!recoverInput.trim()) return;
    setRecoverSent(true);
    setTimeout(() => {
      setPanel(null);
      setRecoverSent(false);
      setRecoverInput("");
    }, 2500);
  };

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    
    try {
      const result = await login({
        email: loginData.email,
        password: loginData.password
      });
      
      if (result.token) {
        storeAuth(result.token, result.user, result.role);
        
        // Redirect based on role
        if (result.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setError("");
    setLoading(true);
    
    try {
      console.log('Starting registration...', signupData);
      const result = await register({
        username: signupData.username,
        email: signupData.email,
        password: signupData.password,
        role: signupData.role
      });
      console.log('Registration result:', result);
      
      if (result.token) {
        storeAuth(result.token, result.user, result.role);
        
        // Redirect based on role
        if (result.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setError(result.message || 'Registration failed');
      }
    } catch (err) {
      console.error('Full error:', err);
      setError(err.message || 'Registration failed - Check console for details');
    } finally {
      setLoading(false);
    }
  };

  const openPanel = (name) => setPanel(name);
  const closePanel = () => setPanel(null);

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #0f1923 0%, #1a3040 50%, #0d2233 100%)",
      fontFamily: "'Georgia', serif",
      padding: "1rem",
    },
    card: {
      display: "flex",
      width: "100%",
      maxWidth: 820,
      minHeight: 500,
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
      opacity: mounted ? 1 : 0,
      transform: mounted ? "translateY(0) scale(1)" : "translateY(20px) scale(0.98)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
      position: "relative",
    },
    leftPanel: {
      flex: "0 0 42%",
      background: "linear-gradient(160deg, #1a4a6b 0%, #0e2d45 60%, #091e30 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "3rem 2rem",
      position: "relative",
      overflow: "hidden",
    },
    leftBg: {
      position: "absolute",
      inset: 0,
      backgroundImage: `radial-gradient(circle at 30% 40%, rgba(79,193,183,0.12) 0%, transparent 60%),
        radial-gradient(circle at 80% 80%, rgba(34,134,176,0.1) 0%, transparent 50%)`,
    },
    slideContent: {
      position: "relative",
      zIndex: 1,
      textAlign: "center",
      color: "#fff",
    },
    slideEmoji: {
      fontSize: "3.5rem",
      marginBottom: "1rem",
      display: "block",
      opacity: 0.9,
      transition: "all 0.6s ease",
    },
    brand: {
      fontFamily: "'Georgia', serif",
      fontSize: "2.6rem",
      fontWeight: "normal",
      color: "#fff",
      letterSpacing: "0.08em",
      margin: "0 0 0.3rem",
    },
    brandAccent: {
      color: "#4FC1B7",
    },
    tagline: {
      fontSize: "0.85rem",
      color: "rgba(255,255,255,0.5)",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      marginBottom: "2.5rem",
    },
    slideText: {
      fontSize: "1rem",
      color: "rgba(255,255,255,0.7)",
      marginTop: "0.5rem",
      letterSpacing: "0.03em",
      transition: "all 0.6s ease",
    },
    dots: {
      display: "flex",
      gap: "6px",
      justifyContent: "center",
      marginTop: "2rem",
    },
    rightPanel: {
      flex: "1 1 0",
      background: "linear-gradient(145deg, #1c2535, #232d42)",
      position: "relative",
      display: "flex",
      flexDirection: "column",
    },
    formWrap: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      padding: "2.5rem 2.5rem 2rem",
    },
    tabs: {
      display: "flex",
      gap: "0",
      marginBottom: "2rem",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
    },
    tabBtn: (active) => ({
      flex: 1,
      padding: "0.7rem 0",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: "0.82rem",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: active ? "#4FC1B7" : "rgba(255,255,255,0.35)",
      fontFamily: "'Georgia', serif",
      transition: "color 0.25s ease",
      borderBottom: active ? "2px solid #4FC1B7" : "2px solid transparent",
      marginBottom: "-1px",
    }),
    inputGroup: {
      marginBottom: "1rem",
    },
    input: {
      width: "100%",
      background: "transparent",
      border: "none",
      borderBottom: "1px solid rgba(255,255,255,0.18)",
      padding: "0.7rem 0",
      color: "#fff",
      fontFamily: "'Georgia', serif",
      fontSize: "0.92rem",
      outline: "none",
      transition: "border-color 0.25s",
    },
    checkRow: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      marginBottom: "1.2rem",
    },
    checkbox: {
      width: 15,
      height: 15,
      accentColor: "#4FC1B7",
      cursor: "pointer",
    },
    checkLabel: {
      fontSize: "0.8rem",
      color: "rgba(255,255,255,0.45)",
      cursor: "pointer",
      fontFamily: "'Georgia', serif",
    },
    btn: {
      width: "100%",
      padding: "0.75rem",
      background: "linear-gradient(135deg, #4FC1B7, #2e9e94)",
      border: "none",
      borderRadius: 8,
      color: "#fff",
      fontSize: "0.82rem",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      cursor: "pointer",
      fontFamily: "'Georgia', serif",
      boxShadow: "0 4px 20px rgba(79,193,183,0.3)",
      transition: "transform 0.15s, box-shadow 0.2s",
    },
    forgotLink: {
      marginTop: "1rem",
      textAlign: "center",
      fontSize: "0.78rem",
      color: "rgba(255,255,255,0.3)",
      cursor: "pointer",
      textDecoration: "none",
      letterSpacing: "0.04em",
      transition: "color 0.2s",
      fontFamily: "'Georgia', serif",
    },
    termsLink: {
      marginTop: "0.8rem",
      textAlign: "center",
      fontSize: "0.75rem",
      color: "rgba(255,255,255,0.25)",
      cursor: "pointer",
      transition: "color 0.2s",
    },
  };

  return (
    <div style={styles.page}>
      {/* Back Arrow */}
      <Link 
        to="/" 
        style={{
          position: "absolute",
          top: "2rem",
          left: "2rem",
          width: 50,
          height: 50,
          borderRadius: "50%",
          border: "2px solid #4FC1B7",
          background: "rgba(79, 193, 183, 0.1)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.5rem",
          color: "#4FC1B7",
          textDecoration: "none",
          transition: "all 0.3s ease",
          zIndex: 100,
        }}
        onMouseOver={e => {
          e.currentTarget.style.background = "rgba(79, 193, 183, 0.2)";
          e.currentTarget.style.transform = "scale(1.1)";
        }}
        onMouseOut={e => {
          e.currentTarget.style.background = "rgba(79, 193, 183, 0.1)";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        ←
      </Link>

      <div style={styles.card}>

        {/* LEFT PANEL */}
        <div style={styles.leftPanel}>
          <div style={styles.leftBg} />
          <div style={styles.slideContent}>
            <div style={styles.brand}>
              d<span style={styles.brandAccent}>p</span>
            </div>
            <div style={styles.tagline}>Your digital platform</div>
            <span style={styles.slideEmoji}>{slides[slideIndex].emoji}</span>
            <p style={styles.slideText}>{slides[slideIndex].text}</p>
            <div style={styles.dots}>
              {slides.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setSlideIndex(i)}
                  style={{
                    width: i === slideIndex ? 20 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === slideIndex ? "#4FC1B7" : "rgba(255,255,255,0.2)",
                    cursor: "pointer",
                    transition: "all 0.4s ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={styles.rightPanel}>

          {/* TERMS PANEL */}
          <Panel
            isOpen={panel === "terms"}
            isClosed={panel !== "terms"}
            onClose={closePanel}
          >
            <h2 style={{ fontFamily: "'Georgia', serif", color: "#222", marginBottom: "0.3rem" }}>Terms of Service</h2>
            <p style={{ fontSize: "0.75rem", color: "#aaa", marginBottom: "1.5rem" }}>Last modified: September 23, 2017</p>
            {TERMS_CONTENT.trim().split("\n\n").map((para, i) => (
              <p key={i} style={{ fontSize: "0.85rem", color: "#555", lineHeight: 1.7, marginBottom: "0.8rem" }}>
                {para.startsWith("**") ? (
                  <><strong style={{ color: "#333" }}>{para.match(/\*\*(.+?)\*\*/)?.[1]}</strong><br />{para.replace(/\*\*.+?\*\*/, "").trim()}</>
                ) : para}
              </p>
            ))}
          </Panel>

          {/* RECOVERY PANEL */}
          <Panel
            isOpen={panel === "recovery"}
            isClosed={panel !== "recovery"}
            onClose={closePanel}
          >
            <h2 style={{ fontFamily: "'Georgia', serif", color: "#222", marginBottom: "0.8rem" }}>Password Recovery</h2>
            <p style={{ fontSize: "0.85rem", color: "#666", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              Enter your <strong>email address</strong> or <strong>username</strong> and we'll send you reset instructions.
            </p>
            <input
              type="text"
              value={recoverInput}
              onChange={e => setRecoverInput(e.target.value)}
              placeholder="Email or Username"
              style={{
                width: "100%",
                padding: "0.7rem 0",
                borderBottom: "1px solid #ccc",
                border: "none",
                borderBottom: "1px solid #bbb",
                marginBottom: "1rem",
                fontSize: "0.9rem",
                outline: "none",
                fontFamily: "'Georgia', serif",
                color: "#333",
              }}
            />
            <button
              onClick={handleRecoverySubmit}
              style={{
                ...styles.btn,
                width: "auto",
                padding: "0.6rem 2.5rem",
                background: "linear-gradient(135deg, #4FC1B7, #2e9e94)",
              }}
            >
              Submit
            </button>
            {recoverSent && (
              <p style={{
                marginTop: "1rem",
                color: "#4FC1B7",
                fontSize: "0.85rem",
                opacity: 1,
                transition: "opacity 0.5s",
              }}>
                ✓ An email has been sent with further instructions.
              </p>
            )}
          </Panel>

          {/* FORM */}
          <div style={styles.formWrap}>
            <div style={styles.tabs}>
              <button style={styles.tabBtn(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
              <button style={styles.tabBtn(activeTab === "signup")} onClick={() => setActiveTab("signup")}>Sign Up</button>
            </div>

            {error && (
                <div style={{
                  marginBottom: "1rem",
                  padding: "0.5rem",
                  background: "rgba(255, 59, 48, 0.1)",
                  border: "1px solid rgba(255, 59, 48, 0.3)",
                  borderRadius: "4px",
                  color: "#ff3b30",
                  fontSize: "0.8rem",
                  textAlign: "center",
                }}>
                  {error}
                </div>
              )}

            {activeTab === "login" && (
              <div>
                <div style={styles.inputGroup}>
                  <input
                    type="text"
                    style={styles.input}
                    placeholder="Email or Username"
                    value={loginData.email}
                    onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                    onFocus={e => e.target.style.borderBottomColor = "#4FC1B7"}
                    onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.18)"}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <input
                    type="password"
                    style={styles.input}
                    placeholder="Password"
                    value={loginData.password}
                    onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                    onFocus={e => e.target.style.borderBottomColor = "#4FC1B7"}
                    onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.18)"}
                  />
                </div>
                <div style={styles.checkRow}>
                  <input
                    type="checkbox"
                    id="remember"
                    style={styles.checkbox}
                    checked={loginData.remember}
                    onChange={e => setLoginData({ ...loginData, remember: e.target.checked })}
                  />
                  <label htmlFor="remember" style={styles.checkLabel}>Remember me</label>
                </div>
                <button
                  style={styles.btn}
                  onMouseOver={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(79,193,183,0.45)"; }}
                  onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 20px rgba(79,193,183,0.3)"; }}
                  onClick={handleLogin}
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Login'}
                </button>
                <div
                  style={styles.forgotLink}
                  onClick={() => openPanel("recovery")}
                  onMouseOver={e => e.currentTarget.style.color = "#4FC1B7"}
                  onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
                >
                  ← Forgot your password?
                </div>
              </div>
            )}

            {activeTab === "signup" && (
              <div>
                <div style={styles.inputGroup}>
                  <input
                    type="email"
                    style={styles.input}
                    placeholder="Email"
                    value={signupData.email}
                    onChange={e => setSignupData({ ...signupData, email: e.target.value })}
                    onFocus={e => e.target.style.borderBottomColor = "#4FC1B7"}
                    onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.18)"}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <input
                    type="text"
                    style={styles.input}
                    placeholder="Username"
                    value={signupData.username}
                    onChange={e => setSignupData({ ...signupData, username: e.target.value })}
                    onFocus={e => e.target.style.borderBottomColor = "#4FC1B7"}
                    onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.18)"}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <input
                    type="password"
                    style={styles.input}
                    placeholder="Password"
                    value={signupData.password}
                    onChange={e => setSignupData({ ...signupData, password: e.target.value })}
                    onFocus={e => e.target.style.borderBottomColor = "#4FC1B7"}
                    onBlur={e => e.target.style.borderBottomColor = "rgba(255,255,255,0.18)"}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <select
                    style={{...styles.input, cursor: 'pointer', background: 'transparent'}}
                    value={signupData.role}
                    onChange={e => setSignupData({ ...signupData, role: e.target.value })}
                  >
                    <option value="user" style={{background: '#1c2535'}}>User</option>
                    <option value="admin" style={{background: '#1c2535'}}>Admin</option>
                  </select>
                </div>
                <button
                  style={{ ...styles.btn, marginTop: "0.5rem" }}
                  onMouseOver={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(79,193,183,0.45)"; }}
                  onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 20px rgba(79,193,183,0.3)"; }}
                  onClick={handleRegister}
                  disabled={loading}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
                <div
                  style={styles.termsLink}
                  onClick={() => openPanel("terms")}
                  onMouseOver={e => e.currentTarget.style.color = "#4FC1B7"}
                  onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,0.25)"}
                >
                  By signing up, you agree to our Terms of Service →
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}