import { useState, useMemo } from "react";
import { useLocation, useParams } from "wouter";
import {
  MapPin,
  PlusCircle,
  ChevronDown,
  User,
  LogOut,
  ArrowLeft,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  ChevronRight,
  ChevronLeft,
  CreditCard,
  Landmark,
  CircleDollarSign,
  Printer,
  Menu,
  X,
} from "lucide-react";
import { getAccount, formatCurrency, formatDate, type Transaction } from "@/lib/accounts";
import { logout } from "@/lib/auth";

export default function AccountHistory() {
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const account = getAccount(params.id || "");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "credit" | "debit">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const perPage = 8;

  if (!account) {
    return (
      <div className="min-h-screen bg-[#f0f0f0] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Account not found</p>
          <button onClick={() => setLocation("/dashboard")} className="text-[#c8102e] mt-4 text-sm font-medium" data-testid="link-back-dashboard">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const filteredTransactions = useMemo(() => {
    return account.transactions.filter((t) => {
      const matchesSearch = searchQuery === "" || t.description.toLowerCase().includes(searchQuery.toLowerCase()) || t.category.toLowerCase().includes(searchQuery.toLowerCase()) || t.reference.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterType === "all" || t.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [account.transactions, searchQuery, filterType]);

  const totalPages = Math.ceil(filteredTransactions.length / perPage);
  const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * perPage, currentPage * perPage);

  const accountIcon = account.type === "checking" ? <Landmark className="w-5 h-5 text-[#c8102e]" /> : account.type === "credit" ? <CreditCard className="w-5 h-5 text-[#c8102e]" /> : <CircleDollarSign className="w-5 h-5 text-[#c8102e]" />;

  return (
    <div className="min-h-screen bg-[#f0f0f0]" data-testid="page-account-history">
      {/* Top Navigation Bar */}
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
            <button onClick={() => { logout(); setLocation("/"); }} className="hidden sm:flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="button-logout" aria-label="Log out">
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
          <div className="md:hidden border-t border-white/10 px-4 py-3 space-y-1">
            <a href="#" className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm"><MapPin className="w-4 h-4" /> ATM or Branch Locator</a>
            <a href="#" className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm"><PlusCircle className="w-4 h-4" /> Add account</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/profile"); }} className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm sm:hidden"><User className="w-4 h-4" /> My profile</a>
            <button onClick={() => { logout(); setLocation("/"); }} className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm w-full sm:hidden"><LogOut className="w-4 h-4" /> Log out</button>
          </div>
        )}
      </div>

      {/* Account Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <button onClick={() => setLocation("/dashboard")} className="text-gray-500 flex items-center gap-1 text-sm" data-testid="button-back-dashboard">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#c8102e]/10 flex items-center justify-center flex-shrink-0">
                {accountIcon}
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-bold text-gray-900 uppercase tracking-wide" data-testid="text-account-name">{account.name}</h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Account {account.number}</p>
              </div>
            </div>
            <div className="sm:text-right pl-13 sm:pl-0">
              {account.type === "credit" ? (
                <div>
                  <div className="flex items-center gap-2 sm:justify-end">
                    <span className="text-3xl sm:text-4xl font-bold text-[#2e7d32]" data-testid="text-account-balance">{account.creditScore}</span>
                    <span className="text-sm text-gray-500">credit score</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Available Credit: {formatCurrency(account.availableBalance)}</p>
                </div>
              ) : (
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900" data-testid="text-account-balance">{formatCurrency(account.balance)}</p>
                  <p className="text-xs text-gray-400 mt-1">Available Balance: {formatCurrency(account.availableBalance)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {account.type !== "credit" && <div className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="section-transaction-history">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Transaction History</h2>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/20 focus:border-[#c8102e]/40 w-full sm:w-[220px]"
                  data-testid="input-search-transactions"
                />
              </div>
              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button
                  onClick={() => { setFilterType("all"); setCurrentPage(1); }}
                  className={`px-3 py-2 text-xs font-medium transition-colors ${filterType === "all" ? "bg-[#c8102e] text-white" : "bg-white text-gray-600"}`}
                  data-testid="filter-all"
                >
                  All
                </button>
                <button
                  onClick={() => { setFilterType("credit"); setCurrentPage(1); }}
                  className={`px-3 py-2 text-xs font-medium transition-colors border-l border-gray-300 ${filterType === "credit" ? "bg-[#c8102e] text-white" : "bg-white text-gray-600"}`}
                  data-testid="filter-credits"
                >
                  Credits
                </button>
                <button
                  onClick={() => { setFilterType("debit"); setCurrentPage(1); }}
                  className={`px-3 py-2 text-xs font-medium transition-colors border-l border-gray-300 ${filterType === "debit" ? "bg-[#c8102e] text-white" : "bg-white text-gray-600"}`}
                  data-testid="filter-debits"
                >
                  Debits
                </button>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-600 border border-gray-300 rounded bg-white" data-testid="button-print">
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
            </div>
          </div>

          {/* Desktop Table Header */}
          <div className="hidden md:grid px-6 py-3 bg-gray-50 border-b border-gray-100 grid-cols-12 gap-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <div className="col-span-1">Date</div>
            <div className="col-span-4">Description</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Reference</div>
            <div className="col-span-1 text-center">Status</div>
            <div className="col-span-2 text-right">Amount</div>
          </div>

          <div className="divide-y divide-gray-50">
            {paginatedTransactions.length === 0 ? (
              <div className="px-4 sm:px-6 py-12 text-center text-gray-400 text-sm" data-testid="text-no-transactions">
                No transactions found matching your criteria
              </div>
            ) : (
              paginatedTransactions.map((transaction) => (
                <TransactionRow key={transaction.id} transaction={transaction} />
              ))
            )}
          </div>

          {totalPages > 1 && (
            <div className="px-4 sm:px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-500">
                Showing {((currentPage - 1) * perPage) + 1}–{Math.min(currentPage * perPage, filteredTransactions.length)} of {filteredTransactions.length} transactions
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 bg-white text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed"
                  data-testid="button-prev-page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 flex items-center justify-center rounded text-xs font-medium ${
                      page === currentPage
                        ? "bg-[#c8102e] text-white"
                        : "border border-gray-300 bg-white text-gray-600"
                    }`}
                    data-testid={`button-page-${page}`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 bg-white text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed"
                  data-testid="button-next-page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>}
      </div>
    </div>
  );
}

function TransactionRow({ transaction }: { transaction: Transaction }) {
  return (
    <>
      {/* Desktop Row */}
      <div className="hidden md:grid px-6 py-3.5 grid-cols-12 gap-4 items-center" data-testid={`transaction-row-${transaction.id}`}>
        <div className="col-span-1">
          <p className="text-xs text-gray-600">{formatDate(transaction.date)}</p>
        </div>
        <div className="col-span-4">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              transaction.type === "credit" ? "bg-green-50" : "bg-red-50"
            }`}>
              {transaction.type === "credit" ? (
                <ArrowDownLeft className="w-3.5 h-3.5 text-green-600" />
              ) : (
                <ArrowUpRight className="w-3.5 h-3.5 text-red-500" />
              )}
            </div>
            <p className="text-sm text-gray-800">{transaction.description}</p>
          </div>
        </div>
        <div className="col-span-2">
          <span className="inline-flex px-2 py-0.5 rounded-full bg-gray-100 text-xs text-gray-600">{transaction.category}</span>
        </div>
        <div className="col-span-2">
          <p className="text-xs text-gray-400 font-mono">{transaction.reference}</p>
        </div>
        <div className="col-span-1 text-center">
          <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${
            transaction.status === "completed"
              ? "bg-green-50 text-green-700"
              : transaction.status === "pending"
                ? "bg-yellow-50 text-yellow-700"
                : "bg-red-50 text-red-600"
          }`}>
            {transaction.status === "completed" ? "Completed" : transaction.status === "pending" ? "Pending" : "Failed"}
          </span>
        </div>
        <div className="col-span-2 text-right">
          <p className={`text-sm font-semibold ${transaction.type === "credit" ? "text-green-600" : "text-red-500"}`}>
            {transaction.type === "credit" ? "+" : "-"}{formatCurrency(transaction.amount)}
          </p>
        </div>
      </div>

      {/* Mobile Row */}
      <div className="md:hidden px-4 py-3" data-testid={`transaction-row-mobile-${transaction.id}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              transaction.type === "credit" ? "bg-green-50" : "bg-red-50"
            }`}>
              {transaction.type === "credit" ? (
                <ArrowDownLeft className="w-3.5 h-3.5 text-green-600" />
              ) : (
                <ArrowUpRight className="w-3.5 h-3.5 text-red-500" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-gray-800 truncate">{transaction.description}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[10px] text-gray-400">{formatDate(transaction.date)}</p>
                <span className="inline-flex px-1.5 py-0 rounded-full bg-gray-100 text-[10px] text-gray-500">{transaction.category}</span>
              </div>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className={`text-sm font-semibold ${transaction.type === "credit" ? "text-green-600" : "text-red-500"}`}>
              {transaction.type === "credit" ? "+" : "-"}{formatCurrency(transaction.amount)}
            </p>
            <span className={`inline-flex px-1.5 py-0 rounded-full text-[9px] font-medium ${
              transaction.status === "completed"
                ? "bg-green-50 text-green-700"
                : transaction.status === "pending"
                  ? "bg-yellow-50 text-yellow-700"
                  : "bg-red-50 text-red-600"
            }`}>
              {transaction.status === "completed" ? "Completed" : transaction.status === "pending" ? "Pending" : "Failed"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
