import { useState } from "react";
import { useLocation } from "wouter";
import {
  MapPin,
  PlusCircle,
  ChevronDown,
  User,
  CreditCard,
  ArrowRightLeft,
  MessageCircle,
  Smartphone,
  LogOut,
  Settings,
  CircleDollarSign,
  Landmark,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  Menu,
  X,
} from "lucide-react";
import { accounts, formatCurrency } from "@/lib/accounts";
import { logout } from "@/lib/auth";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const [activeCard, setActiveCard] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const cycleCard = () => {
    setActiveCard((prev) => (prev + 1) % 3);
  };

  const checking = accounts.find((a) => a.id === "checking")!;
  const business = accounts.find((a) => a.id === "business")!;
  const credit = accounts.find((a) => a.id === "credit")!;
  const savings = accounts.find((a) => a.id === "savings")!;
  const totalBalance = checking.balance + business.balance + savings.balance;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f5f7] to-[#eaeaef]" data-testid="page-dashboard">
      {/* Dashboard Top Bar */}
      <div className="bg-[#1a1a1a] text-white">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-1 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#c8102e] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-xs" style={{ fontFamily: "'Playfair Display', serif" }}>BB</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-atm-locator">
                <MapPin className="w-4 h-4" />
                ATM or Branch Locator
              </a>
              <a href="#" className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-add-account">
                <PlusCircle className="w-4 h-4" />
                Add account
              </a>
              <a href="#" className="flex items-center gap-1 text-white/80 text-sm transition-colors" data-testid="link-others">
                Others <ChevronDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/profile"); }} className="hidden sm:flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-my-profile">
              <User className="w-4 h-4" />
              <span className="hidden lg:inline">My profile</span>
            </a>
            <button
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-1.5 text-white/80 text-sm transition-colors"
              data-testid="button-logout"
              aria-label="Log out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden lg:inline">Log out</span>
            </button>
            <button
              className="md:hidden p-1 text-white/80"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 px-4 py-3 space-y-1" data-testid="mobile-nav">
            <a href="#" className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm rounded"><MapPin className="w-4 h-4" /> ATM or Branch Locator</a>
            <a href="#" className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm rounded"><PlusCircle className="w-4 h-4" /> Add account</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/profile"); }} className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm rounded sm:hidden"><User className="w-4 h-4" /> My profile</a>
            <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm rounded w-full sm:hidden"><LogOut className="w-4 h-4" /> Log out</button>
          </div>
        )}
      </div>

      {/* Dashboard Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">

          {/* Left Column - Accounts */}
          <div className="lg:col-span-8 space-y-3 sm:space-y-4">
            {/* Checkings Account */}
            <div
              onClick={() => setLocation("/account/checking")}
              className="bg-white rounded-lg border border-gray-100 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5 group"
              data-testid="card-checking"
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setLocation("/account/checking")}
            >
              <div className="px-4 sm:px-6 py-4 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c8102e]/8 flex items-center justify-center flex-shrink-0">
                      <Landmark className="w-4 h-4 sm:w-5 sm:h-5 text-[#c8102e]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">Checkings Account</h3>
                      <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 hidden sm:block">Last login: November 2, 2021, 9:19 pm</p>
                      <p className="text-[10px] sm:text-xs text-gray-400 hidden sm:block">IP: 210.70.58</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                    <p className="text-lg sm:text-2xl md:text-[28px] font-bold text-[#1a1a2e] tabular-nums" data-testid="text-checking-balance">{formatCurrency(checking.balance)}</p>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-[#c8102e] transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            {/* Business Checking Account */}
            <div
              onClick={() => setLocation("/account/business")}
              className="bg-white rounded-lg border border-gray-100 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5 group"
              data-testid="card-business-checking"
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setLocation("/account/business")}
            >
              <div className="px-4 sm:px-6 py-4 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c8102e]/8 flex items-center justify-center flex-shrink-0">
                      <CircleDollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-[#c8102e]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide truncate">(***0195) Business Checking Account</h3>
                      <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">CA</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                    <p className="text-lg sm:text-2xl md:text-[28px] font-bold text-[#1a1a2e] tabular-nums" data-testid="text-business-balance">{formatCurrency(business.balance)}</p>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-[#c8102e] transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            {/* Credit Account */}
            <div
              onClick={() => setLocation("/account/credit")}
              className="bg-white rounded-lg border border-gray-100 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5 group"
              data-testid="card-credit"
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setLocation("/account/credit")}
            >
              <div className="px-4 sm:px-6 py-4 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c8102e]/8 flex items-center justify-center flex-shrink-0">
                      <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-[#c8102e]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">Credit Account</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                    <div className="flex items-baseline gap-1 sm:gap-2">
                      <span className="text-2xl sm:text-[32px] font-bold text-[#2e7d32] tabular-nums" data-testid="text-credit-score">{credit.creditScore}</span>
                      <span className="text-xs sm:text-sm text-gray-400 font-medium">credit score</span>
                    </div>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-[#c8102e] transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            {/* Savings Account */}
            <div
              onClick={() => setLocation("/account/savings")}
              className="bg-white rounded-lg border border-gray-100 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5 group"
              data-testid="card-savings"
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setLocation("/account/savings")}
            >
              <div className="px-4 sm:px-6 py-4 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c8102e]/8 flex items-center justify-center flex-shrink-0">
                      <CircleDollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-[#c8102e]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-wide">(***0195) Savings Account</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                    <p className="text-lg sm:text-2xl md:text-[28px] font-bold text-[#1a1a2e] tabular-nums" data-testid="text-savings-balance">{formatCurrency(savings.balance)}</p>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-[#c8102e] transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
              <div className="bg-[#1a1a2e] rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center gap-2 sm:gap-3 cursor-pointer transition-all duration-200 hover:bg-[#252540] hover:shadow-lg hover:-translate-y-0.5" data-testid="action-transfer">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <ArrowRightLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-white text-xs font-semibold tracking-wide">Transfer</span>
              </div>
              <div className="bg-[#1a1a2e] rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center gap-2 sm:gap-3 cursor-pointer transition-all duration-200 hover:bg-[#252540] hover:shadow-lg hover:-translate-y-0.5" data-testid="action-cards">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-white text-xs font-semibold tracking-wide">Cards</span>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-4 sm:p-5 flex flex-col items-center justify-center gap-2 sm:gap-3 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5" data-testid="action-deposit">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#c8102e]/8 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-[#c8102e]" />
                </div>
                <span className="text-gray-700 text-xs font-semibold tracking-wide">Deposit</span>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-4 sm:p-5 flex flex-col items-center justify-center gap-2 sm:gap-3 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5" data-testid="action-chat">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#c8102e]/8 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#c8102e]" />
                </div>
                <span className="text-gray-700 text-xs font-semibold tracking-wide">24/7 Chat</span>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-lg border border-gray-100 mt-2" data-testid="section-transactions">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-50">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Recent Transactions</h3>
                  <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/account/checking"); }} className="text-[#c8102e] text-xs font-semibold flex items-center gap-1 hover:underline" data-testid="link-view-all">
                    View All <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
              <div className="divide-y divide-gray-50/80">
                {checking.transactions.slice(0, 5).map((t) => (
                  <div key={t.id} className="px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2 transition-colors hover:bg-gray-50/50" data-testid={`transaction-${t.id}`}>
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0 ${t.type === "credit" ? "bg-green-50" : "bg-red-50"}`}>
                        {t.type === "credit" ? (
                          <ArrowDownLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-800 truncate">{t.description}</p>
                        <p className="text-[10px] sm:text-[11px] text-gray-400 mt-0.5">{new Date(t.date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                      </div>
                    </div>
                    <span className={`text-xs sm:text-sm font-bold tabular-nums flex-shrink-0 ${t.type === "credit" ? "text-green-600" : "text-red-500"}`}>
                      {t.type === "credit" ? "+" : "-"}{formatCurrency(t.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Cards & Settings */}
          <div className="lg:col-span-4 space-y-4">
            {/* Bank Cards Stack */}
            <div className="relative h-[200px] sm:h-[220px] cursor-pointer mx-auto w-full max-w-[340px] lg:max-w-none" onClick={cycleCard} data-testid="section-cards">
              {[
                {
                  id: "red",
                  testId: "card-debit-red",
                  gradient: "from-[#c8102e] to-[#8b0a1e]",
                  number: "0195",
                  label: "DEBIT",
                  logoColors: ["bg-[#eb001b]", "bg-[#f79e1b]"],
                  logoSize: "w-6 h-6",
                  logoOverlap: "-ml-3",
                },
                {
                  id: "dark",
                  testId: "card-debit-dark",
                  gradient: "from-[#2a2a2a] to-[#111]",
                  number: "7291",
                  label: "CREDIT",
                  logoColors: ["bg-blue-500", "bg-blue-300"],
                  logoSize: "w-5 h-5",
                  logoOverlap: "-ml-2.5",
                },
                {
                  id: "blue",
                  testId: "card-debit-blue",
                  gradient: "from-[#1565c0] to-[#0d47a1]",
                  number: "3018",
                  label: "VISA",
                  logoColors: ["bg-yellow-400", "bg-yellow-200"],
                  logoSize: "w-5 h-5",
                  logoOverlap: "-ml-2.5",
                },
              ].map((card, index) => {
                const position = (index - activeCard + 3) % 3;
                const zIndex = position === 0 ? 30 : position === 1 ? 20 : 10;
                const topOffset = position === 0 ? 0 : position === 1 ? 16 : 32;
                const leftOffset = position === 0 ? 0 : position === 1 ? 40 : 80;
                const scale = position === 0 ? 1 : position === 1 ? 0.97 : 0.94;

                return (
                  <div
                    key={card.id}
                    className={`absolute w-[240px] sm:w-[260px] h-[150px] sm:h-[160px] rounded-xl bg-gradient-to-br ${card.gradient} shadow-lg p-4 sm:p-5 transition-all duration-500 ease-in-out`}
                    style={{
                      zIndex,
                      top: `${topOffset}px`,
                      left: `${leftOffset}px`,
                      transform: `scale(${scale})`,
                      opacity: position === 0 ? 1 : position === 1 ? 0.85 : 0.7,
                    }}
                    data-testid={card.testId}
                  >
                    <div className="flex items-start justify-between gap-1 mb-6 sm:mb-8">
                      <p className={`${position === 0 ? "text-white/70" : "text-white/50"} text-[10px] uppercase tracking-widest`}>Benchmark Bank</p>
                      <div className="flex items-center gap-1">
                        <div className={`${card.logoSize} rounded-full ${card.logoColors[0]} ${position === 0 ? "opacity-80" : "opacity-70"}`} />
                        <div className={`${card.logoSize} rounded-full ${card.logoColors[1]} ${position === 0 ? "opacity-80" : "opacity-70"} ${card.logoOverlap}`} />
                      </div>
                    </div>
                    <div className={`${position === 0 ? "text-white/80" : "text-white/60"} text-xs tracking-[0.25em] mb-3 font-mono`}>XXXX XXXX XXXX {card.number}</div>
                    <div className="flex items-end justify-between gap-1">
                      <p className={`${position === 0 ? "text-white" : "text-white/80"} text-xs font-medium`}>TYRONE JOHNSON</p>
                      <p className={`${position === 0 ? "text-white/60" : "text-white/40"} text-[10px]`}>{card.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Settings */}
            <div className="bg-white rounded-lg border border-gray-100" data-testid="section-settings">
              <div className="px-4 sm:px-5 py-4 border-b border-gray-50">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-400" />
                  Settings
                </h3>
              </div>
              <div className="divide-y divide-gray-50/80">
                <a href="#" className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-1 transition-colors hover:bg-gray-50/50" data-testid="link-manage-alerts">
                  <span className="text-sm text-gray-600">Manage Alerts</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </a>
                <a href="#" className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-1 transition-colors hover:bg-gray-50/50" data-testid="link-statements">
                  <span className="text-sm text-gray-600">Statements & Documents</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </a>
                <a href="#" className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-1 transition-colors hover:bg-gray-50/50" data-testid="link-security">
                  <span className="text-sm text-gray-600">Security Settings</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </a>
                <a href="#" className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-1 transition-colors hover:bg-gray-50/50" data-testid="link-beneficiaries">
                  <span className="text-sm text-gray-600">Manage Beneficiaries</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </a>
              </div>
            </div>

            {/* Account Summary */}
            <div className="bg-white rounded-lg border border-gray-100" data-testid="section-summary">
              <div className="px-4 sm:px-5 py-4 border-b border-gray-50">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Account Summary</h3>
              </div>
              <div className="px-4 sm:px-5 py-4 space-y-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Total Balance</span>
                  <span className="text-sm font-bold text-gray-900 tabular-nums" data-testid="text-total-balance">{formatCurrency(totalBalance)}</span>
                </div>
                <div className="w-full h-px bg-gray-100" />
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Checking</span>
                  <span className="text-sm font-medium text-gray-700 tabular-nums">{formatCurrency(checking.balance)}</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Business</span>
                  <span className="text-sm font-medium text-gray-700 tabular-nums">{formatCurrency(business.balance)}</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Savings</span>
                  <span className="text-sm font-medium text-gray-700 tabular-nums">{formatCurrency(savings.balance)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
