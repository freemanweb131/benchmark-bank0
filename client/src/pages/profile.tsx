import { useState } from "react";
import { useLocation } from "wouter";
import {
  MapPin,
  PlusCircle,
  ChevronDown,
  User,
  LogOut,
  Shield,
  Mail,
  Phone,
  Home,
  Calendar,
  Globe,
  Bell,
  Lock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Camera,
  Pencil,
  FileText,
  Fingerprint,
  Smartphone,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";
import { OWNER, logout } from "@/lib/auth";

export default function Profile() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"personal" | "security" | "notifications">("personal");
  const [isEditing, setIsEditing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [personalInfo, setPersonalInfo] = useState({
    firstName: OWNER.firstName,
    lastName: OWNER.lastName,
    email: OWNER.email,
    phone: OWNER.phone,
    dateOfBirth: OWNER.dateOfBirthDisplay,
    ssn: OWNER.ssnMasked,
    address: OWNER.addressLine,
    city: OWNER.city,
    state: OWNER.state,
    zip: OWNER.zip,
    country: OWNER.country,
    occupation: OWNER.occupation,
    employer: OWNER.employer,
  });

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const tabs = [
    { id: "personal" as const, label: "Personal Information", icon: User },
    { id: "security" as const, label: "Security", icon: Shield },
    { id: "notifications" as const, label: "Notifications", icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-[#f0f0f0]" data-testid="page-profile">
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
              <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/dashboard"); }} className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-atm-locator">
                <MapPin className="w-4 h-4" />
                ATM or Branch Locator
              </a>
              <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/dashboard"); }} className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-add-account">
                <PlusCircle className="w-4 h-4" />
                Add account
              </a>
              <a href="#" className="flex items-center gap-1 text-white/80 text-sm transition-colors" data-testid="link-others">
                Others <ChevronDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden sm:flex items-center gap-1.5 text-white text-sm font-medium" data-testid="link-my-profile-active">
              <User className="w-4 h-4" />
              <span className="hidden lg:inline">My profile</span>
            </span>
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
          <div className="md:hidden border-t border-white/10 px-4 py-3 space-y-1">
            <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/dashboard"); }} className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm"><MapPin className="w-4 h-4" /> ATM or Branch Locator</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/dashboard"); }} className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm"><PlusCircle className="w-4 h-4" /> Add account</a>
            <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 text-white/80 text-sm w-full sm:hidden"><LogOut className="w-4 h-4" /> Log out</button>
          </div>
        )}
      </div>

      {/* Profile Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <button
              onClick={() => setLocation("/dashboard")}
              className="text-gray-500 flex items-center gap-1 text-sm"
              data-testid="button-back-dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="relative" data-testid="profile-avatar">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#c8102e] to-[#8b0a1e] flex items-center justify-center">
                  <span className="text-white text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{OWNER.initials}</span>
                </div>
                <button
                  className="absolute bottom-0 right-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center"
                  data-testid="button-change-avatar"
                  aria-label="Change profile picture"
                >
                  <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-500" />
                </button>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900" data-testid="text-profile-name">{OWNER.fullName}</h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Member since March 2024</p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-xs font-medium" data-testid="badge-verified">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#c8102e]/5 text-[#c8102e] text-xs font-medium" data-testid="badge-premium">
                    Premium Member
                  </span>
                </div>
              </div>
            </div>
            <div className="sm:text-right pl-20 sm:pl-0">
              <p className="text-xs text-gray-400 uppercase tracking-wider">Customer ID</p>
              <p className="text-sm font-mono text-gray-700 mt-0.5" data-testid="text-customer-id">{OWNER.customerId}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {/* Left Sidebar - Tabs */}
          <div className="md:col-span-3">
            <nav className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="profile-nav" aria-label="Profile navigation">
              <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3 sm:py-3.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap md:w-full md:border-l-[3px] ${
                      activeTab === tab.id
                        ? "bg-[#c8102e]/5 text-[#c8102e] md:border-l-[#c8102e] border-b-2 md:border-b-0 border-b-[#c8102e]"
                        : "text-gray-600 md:border-l-transparent border-b-2 md:border-b-0 border-b-transparent"
                    }`}
                    data-testid={`tab-${tab.id}`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.id === "personal" ? "Personal" : tab.id === "security" ? "Security" : "Alerts"}</span>
                  </button>
                ))}
              </div>
            </nav>

            {/* Quick Info Card */}
            <div className="hidden md:block bg-white rounded-md shadow-sm border border-gray-200 mt-4 p-4" data-testid="card-quick-info">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">Account Overview</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs text-gray-500">Total Accounts</span>
                  <span className="text-xs font-semibold text-gray-800">4</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs text-gray-500">Active Cards</span>
                  <span className="text-xs font-semibold text-gray-800">3</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs text-gray-500">Pending Alerts</span>
                  <span className="text-xs font-semibold text-[#c8102e]">2</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs text-gray-500">Last Login</span>
                  <span className="text-xs font-semibold text-gray-800">Feb 28, 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="md:col-span-9">
            {/* Personal Information Tab */}
            {activeTab === "personal" && (
              <div className="space-y-4" data-testid="section-personal">
                <div className="bg-white rounded-md shadow-sm border border-gray-200">
                  <div className="px-4 sm:px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-1">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Personal Details</h3>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center gap-1.5 text-[#c8102e] text-sm font-medium"
                      data-testid="button-edit-personal"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      {isEditing ? "Cancel" : "Edit"}
                    </button>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-5">
                      <ProfileField icon={<User className="w-4 h-4 text-gray-400" />} label="First Name" value={personalInfo.firstName} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, firstName: v })} testId="field-first-name" />
                      <ProfileField icon={<User className="w-4 h-4 text-gray-400" />} label="Last Name" value={personalInfo.lastName} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, lastName: v })} testId="field-last-name" />
                      <ProfileField icon={<Mail className="w-4 h-4 text-gray-400" />} label="Email Address" value={personalInfo.email} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, email: v })} testId="field-email" />
                      <ProfileField icon={<Phone className="w-4 h-4 text-gray-400" />} label="Phone Number" value={personalInfo.phone} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, phone: v })} testId="field-phone" />
                      <ProfileField icon={<Calendar className="w-4 h-4 text-gray-400" />} label="Date of Birth" value={personalInfo.dateOfBirth} isEditing={false} testId="field-dob" />
                      <ProfileField icon={<Lock className="w-4 h-4 text-gray-400" />} label="Social Security Number" value={personalInfo.ssn} isEditing={false} testId="field-ssn" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-md shadow-sm border border-gray-200">
                  <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Mailing Address</h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-5">
                      <div className="sm:col-span-2">
                        <ProfileField icon={<Home className="w-4 h-4 text-gray-400" />} label="Street Address" value={personalInfo.address} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, address: v })} testId="field-address" />
                      </div>
                      <ProfileField icon={<MapPin className="w-4 h-4 text-gray-400" />} label="City" value={personalInfo.city} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, city: v })} testId="field-city" />
                      <div className="grid grid-cols-2 gap-4">
                        <ProfileField label="State" value={personalInfo.state} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, state: v })} testId="field-state" />
                        <ProfileField label="ZIP Code" value={personalInfo.zip} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, zip: v })} testId="field-zip" />
                      </div>
                      <ProfileField icon={<Globe className="w-4 h-4 text-gray-400" />} label="Country" value={personalInfo.country} isEditing={false} testId="field-country" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-md shadow-sm border border-gray-200">
                  <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Employment Information</h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-5">
                      <ProfileField icon={<FileText className="w-4 h-4 text-gray-400" />} label="Occupation" value={personalInfo.occupation} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, occupation: v })} testId="field-occupation" />
                      <ProfileField icon={<FileText className="w-4 h-4 text-gray-400" />} label="Employer" value={personalInfo.employer} isEditing={isEditing} onChange={(v) => setPersonalInfo({ ...personalInfo, employer: v })} testId="field-employer" />
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex items-center justify-end gap-3">
                    <button onClick={() => setIsEditing(false)} className="px-4 sm:px-6 py-2.5 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded" data-testid="button-cancel-edit">Cancel</button>
                    <button onClick={() => setIsEditing(false)} className="px-4 sm:px-6 py-2.5 text-sm font-medium text-white bg-[#c8102e] rounded" data-testid="button-save-changes">Save Changes</button>
                  </div>
                )}
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-4" data-testid="section-security">
                <div className="bg-white rounded-md shadow-sm border border-gray-200">
                  <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Login & Password</h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                    <SecurityRow icon={<User className="w-5 h-5 text-[#c8102e]" />} title="Login ID" description="TyroneJJr95" action="Change" testId="security-login-id" />
                    <SecurityRow icon={<Lock className="w-5 h-5 text-[#c8102e]" />} title="Password" description="Last changed 45 days ago" action="Change" testId="security-password" />
                    <SecurityRow icon={<Fingerprint className="w-5 h-5 text-[#c8102e]" />} title="Two-Factor Authentication" description="Enabled via SMS" status="active" action="Manage" testId="security-2fa" />
                    <SecurityRow icon={<Smartphone className="w-5 h-5 text-[#c8102e]" />} title="Trusted Devices" description="3 devices registered" action="Manage" testId="security-devices" />
                  </div>
                </div>

                <div className="bg-white rounded-md shadow-sm border border-gray-200">
                  <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Login Activity</h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                    <ActivityRow date="Mar 15, 2026 9:19 PM" device="Chrome on Windows" ip="73.12.45.xxx" location="West Palm Beach, FL" status="success" testId="activity-1" />
                    <ActivityRow date="Mar 14, 2026 3:42 PM" device="Mobile App (iOS)" ip="73.12.45.xxx" location="West Palm Beach, FL" status="success" testId="activity-2" />
                    <ActivityRow date="Mar 12, 2026 11:08 AM" device="Chrome on Windows" ip="73.12.45.xxx" location="West Palm Beach, FL" status="success" testId="activity-3" />
                    <ActivityRow date="Feb 20, 2026 7:55 PM" device="Unknown Browser" ip="185.42.91.xxx" location="Unknown" status="blocked" testId="activity-4" />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="space-y-4" data-testid="section-notifications">
                <div className="bg-white rounded-md shadow-sm border border-gray-200">
                  <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Alert Preferences</h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                    <NotificationToggle title="Transaction Alerts" description="Get notified for all debit and credit transactions" enabled={true} testId="notif-transactions" />
                    <NotificationToggle title="Low Balance Warning" description="Alert when account balance falls below $1,000" enabled={true} testId="notif-low-balance" />
                    <NotificationToggle title="Login Notifications" description="Email notification for every account login" enabled={true} testId="notif-login" />
                    <NotificationToggle title="Bill Payment Reminders" description="Reminders for upcoming scheduled payments" enabled={false} testId="notif-bill-pay" />
                    <NotificationToggle title="Marketing Communications" description="Product offers, promotions, and bank updates" enabled={false} testId="notif-marketing" />
                    <NotificationToggle title="Monthly Statements" description="Email notification when statements are available" enabled={true} testId="notif-statements" />
                  </div>
                </div>

                <div className="bg-white rounded-md shadow-sm border border-gray-200">
                  <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Communication Channels</h3>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <ChannelCard icon={<Mail className="w-5 h-5" />} title="Email" status="Primary" detail={OWNER.email} testId="channel-email" />
                      <ChannelCard icon={<Phone className="w-5 h-5" />} title="SMS" status="Active" detail={OWNER.phone} testId="channel-sms" />
                      <ChannelCard icon={<Smartphone className="w-5 h-5" />} title="Push" status="Active" detail="Mobile App" testId="channel-push" />
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileField({
  icon,
  label,
  value,
  isEditing,
  onChange,
  testId,
}: {
  icon?: JSX.Element;
  label: string;
  value: string;
  isEditing: boolean;
  onChange?: (value: string) => void;
  testId: string;
}) {
  return (
    <div data-testid={testId}>
      <label className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wider mb-1.5">
        {icon}
        {label}
      </label>
      {isEditing && onChange ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 text-sm text-gray-800 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#c8102e]/20 focus:border-[#c8102e]/40 bg-white"
          data-testid={`${testId}-input`}
        />
      ) : (
        <p className="text-sm font-medium text-gray-800 py-2">{value}</p>
      )}
    </div>
  );
}

function SecurityRow({
  icon,
  title,
  description,
  action,
  status,
  testId,
}: {
  icon: JSX.Element;
  title: string;
  description: string;
  action: string;
  status?: "active" | "inactive";
  testId: string;
}) {
  return (
    <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2" data-testid={testId}>
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#c8102e]/5 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-xs sm:text-sm font-medium text-gray-800">{title}</p>
            {status === "active" && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] font-medium">
                <CheckCircle2 className="w-2.5 h-2.5" /> Enabled
              </span>
            )}
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 truncate">{description}</p>
        </div>
      </div>
      <button className="text-[#c8102e] text-xs sm:text-sm font-medium flex items-center gap-1 flex-shrink-0" data-testid={`${testId}-action`}>
        {action} <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function ActivityRow({
  date,
  device,
  ip,
  location,
  status,
  testId,
}: {
  date: string;
  device: string;
  ip: string;
  location: string;
  status: "success" | "blocked";
  testId: string;
}) {
  return (
    <div className="px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2" data-testid={testId}>
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          status === "success" ? "bg-green-50" : "bg-red-50"
        }`}>
          {status === "success" ? (
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm text-gray-800 truncate">{device}</p>
          <p className="text-[10px] sm:text-xs text-gray-400">{date}</p>
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-[10px] sm:text-xs text-gray-500 font-mono">{ip}</p>
        <p className="text-[10px] sm:text-xs text-gray-400">{location}</p>
      </div>
    </div>
  );
}

function NotificationToggle({
  title,
  description,
  enabled: initialEnabled,
  testId,
}: {
  title: string;
  description: string;
  enabled: boolean;
  testId: string;
}) {
  const [enabled, setEnabled] = useState(initialEnabled);

  return (
    <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-4" data-testid={testId}>
      <div className="min-w-0">
        <p className="text-xs sm:text-sm font-medium text-gray-800">{title}</p>
        <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
          enabled ? "bg-[#c8102e]" : "bg-gray-300"
        }`}
        role="switch"
        aria-checked={enabled}
        data-testid={`${testId}-toggle`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            enabled ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function ChannelCard({
  icon,
  title,
  status,
  detail,
  testId,
}: {
  icon: JSX.Element;
  title: string;
  status: string;
  detail: string;
  testId: string;
}) {
  return (
    <div className="border border-gray-200 rounded-md p-4" data-testid={testId}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#c8102e]/5 flex items-center justify-center text-[#c8102e]">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-800">{title}</p>
          <p className="text-[10px] text-green-600 font-medium">{status}</p>
        </div>
      </div>
      <p className="text-xs text-gray-500 truncate">{detail}</p>
    </div>
  );
}
