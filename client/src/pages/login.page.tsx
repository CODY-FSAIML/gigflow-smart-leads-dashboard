import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { LockKeyhole, Mail, Sparkles, UserRoundPlus } from "lucide-react";

import { API } from "../api/axios";
import { type AuthUser, useAuthStore } from "../store/auth.store";
import Button from "../components/ui/button";
import Card from "../components/ui/card";

interface LoginResponse {
  token: string;
  user: AuthUser;
  role?: AuthUser["role"];
  message?: string;
}

interface LoginPageProps {
  initialMode?: "login" | "register-sales";
}

function LoginPage({ initialMode = "login" }: LoginPageProps) {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);

  const [mode, setMode] = useState<"login" | "register-sales">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setFormError("");
  }, [initialMode]);

  const loginWithCredentials = async (loginEmail: string, loginPassword: string) => {
    setFormError("");

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setFormError("Email and password are required.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post<LoginResponse>("/auth/login", {
        email: loginEmail.trim(),
        password: loginPassword,
      });

      const { token, user } = response.data;

      if (!token || !user?.role) {
        throw new Error("Login response is missing session details.");
      }

      setSession(token, user);
      toast.success(`Signed in as ${user.role}`);
      navigate("/dashboard", { replace: true });
    } catch (error: any) {
      const message =
        error.response?.data?.message || error.message || "Login failed";
      setFormError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginWithCredentials(email, password);
  };

  const handleSalesRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setFormError("Name, email, and password are required.");
      return;
    }

    setLoading(true);

    try {
      await API.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      toast.success("Sales account created");
      await loginWithCredentials(email, password);
    } catch (error: any) {
      const message =
        error.response?.data?.message || error.message || "Registration failed";
      setFormError(message);
      toast.error(message);
      setLoading(false);
    }
  };

  const handleQuickLogin = async (loginEmail: string, loginPassword: string) => {
    setEmail(loginEmail);
    setPassword(loginPassword);
    await loginWithCredentials(loginEmail, loginPassword);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.16),transparent_34%),radial-gradient(circle_at_12%_82%,rgba(255,255,255,0.08),transparent_26%)]" />

      <main className="relative z-10 grid min-h-screen place-items-center px-4 py-10">
        <Card
          variant="glass"
          className="w-full max-w-[440px] p-6 sm:p-8 animate-fade-up"
        >
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-white/10">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
              Smart Leads Dashboard
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-normal text-white sm:text-4xl">
              Command your pipeline.
            </h1>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Secure CRM access with backend-owned roles and production-ready
              session persistence.
            </p>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-white/[0.035] p-1">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setFormError("");
              }}
              className={`rounded-md px-3 py-2 text-sm transition-colors ${
                mode === "login"
                  ? "bg-white text-black"
                  : "text-white/60 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register-sales");
                setFormError("");
              }}
              className={`rounded-md px-3 py-2 text-sm transition-colors ${
                mode === "register-sales"
                  ? "bg-white text-black"
                  : "text-white/60 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              Register sales
            </button>
          </div>

          <form
            onSubmit={mode === "login" ? handleLogin : handleSalesRegister}
            className="space-y-4"
            noValidate
          >
            {mode === "register-sales" && (
              <div>
                <label className="mb-2 block text-sm font-medium text-white/75">
                  Sales user name
                </label>
                <div className="relative">
                  <UserRoundPlus className="input-icon" />
                  <input
                    type="text"
                    placeholder="Ravi Sales"
                    className="input-surface input-with-icon"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-white/75">
                Email address
              </label>
              <div className="relative">
                <Mail className="input-icon" />
                <input
                  type="text"
                  placeholder={
                    mode === "register-sales"
                      ? "ravisales@gmail.com"
                      : "admin@gmai.com"
                  }
                  className="input-surface input-with-icon"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  inputMode="email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white/75">
                Password
              </label>
              <div className="relative">
                <LockKeyhole className="input-icon" />
                <input
                  type="password"
                  placeholder="Enter password"
                  className="input-surface input-with-icon"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            {formError && (
              <div className="rounded-lg border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white/75">
                {formError}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full"
              size="lg"
            >
              {mode === "login" ? "Sign in" : "Create sales account"}
            </Button>
          </form>

          {mode === "login" && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleQuickLogin("admin@gmai.com", "admin123")}
                disabled={loading}
              >
                Login as Admin
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleQuickLogin("ravisales@gmail.com", "ravi123")}
                disabled={loading}
              >
                Login as Sales
              </Button>
            </div>
          )}

          <div className="mt-5 text-center text-sm text-white/45">
            {mode === "login" ? (
              <Link to="/register" className="text-white/70 hover:text-white">
                Register a sales account
              </Link>
            ) : (
              <Link to="/login" className="text-white/70 hover:text-white">
                Back to login
              </Link>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}

export default LoginPage;
