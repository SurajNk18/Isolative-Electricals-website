import React, { useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Eye,
  Filter,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Phone,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { auth, googleProvider, PRIMARY_ADMIN_EMAIL } from '../firebase';
import {
  addAuthorizedAdmin,
  checkIsAuthorizedAdmin,
  deleteEnquiryRecord,
  listAuthorizedAdmins,
  removeAuthorizedAdmin,
  subscribeToEnquiries,
  updateEnquiryStatus,
  type AdminUserRecord,
  type EnquiryStatus,
  type ServiceEnquiryRecord,
} from '../services/enquiryService';

const STATUS_BADGE_MAP: Record<
  EnquiryStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    badgeClass: 'bg-orange-50 text-[#EA5B25] border-orange-200',
  },
  'in-review': {
    label: 'In Review',
    badgeClass: 'bg-blue-50 text-[#234075] border-blue-200',
  },
  quoted: {
    label: 'Quoted',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  closed: {
    label: 'Closed',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

function formatTimestamp(record: ServiceEnquiryRecord): string {
  if (!record.submittedAt) return 'Pending timestamp';
  return record.submittedAt.toDate().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  const guarded = /^[=@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\r\n]/.test(guarded)) {
    return `"${guarded.replace(/"/g, '""')}"`;
  }
  return guarded;
}

export const REPLY_EMAIL_SUBJECT = 'Re: Service Enquiry – Isolative Electricals Pvt. Ltd.';

export function buildReplyEmailDetails(record: ServiceEnquiryRecord): {
  toEmail: string;
  subject: string;
  body: string;
  gmailComposeUrl: string;
} {
  const toEmail = (record.email || '').replace(/[\r\n\s]+/g, '').trim();
  const subject = REPLY_EMAIL_SUBJECT;
  const rawMessage = (record.message || '').replace(/\r\n/g, '\n').trim();
  const messageSnippet =
    rawMessage.length > 450 ? `${rawMessage.slice(0, 447)}...` : rawMessage;

  const bodyLines = [
    `Dear ${record.customerName || 'Customer'},`,
    '',
    'Thank you for contacting Isolative Electricals Private Limited regarding your service enquiry.',
    '',
    '--- Enquiry Reference Details ---',
    `Enquiry Reference ID: ${record.enquiryId}`,
    `Customer Name: ${record.customerName || 'Not specified'}`,
    `Company Name: ${record.companyName || 'Not specified'}`,
    `Email Address: ${toEmail || 'Not specified'}`,
    `Phone Number: ${record.phone || 'Not specified'}`,
    `Service Required: ${record.serviceRequired || 'Not specified'}`,
    `Submission Date & Time: ${formatTimestamp(record)}`,
    '',
    'Customer Message / Requirements:',
    messageSnippet || 'Not specified',
    '',
    'Best regards,',
    'Isolative Electricals Private Limited',
    'Phone: +91 97665 44040',
  ];

  const body = bodyLines.join('\n');
  const gmailComposeUrl = toEmail
    ? `https://mail.google.com/mail/u/1/?view=cm&fs=1&to=${encodeURIComponent(toEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : '';

  return { toEmail, subject, body, gmailComposeUrl };
}

export const AdminDashboardPage: React.FC = () => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [checkingAuthz, setCheckingAuthz] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [enquiries, setEnquiries] = useState<ServiceEnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [dataError, setDataError] = useState('');

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Modal & Row actions
  const [selectedEnquiry, setSelectedEnquiry] = useState<ServiceEnquiryRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);
  const [copiedReply, setCopiedReply] = useState(false);

  // Admin Access Management (Primary admin only)
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [adminActionMsg, setAdminActionMsg] = useState('');

  const isPrimaryAdmin =
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    document.title = 'Enquiries Admin Dashboard | Isolative Electricals Private Limited';
  }, []);

  useEffect(() => {
    let generation = 0;
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      const current = ++generation;
      setIsAuthorized(false);
      setEnquiries([]);
      setSelectedEnquiry(null);
      setAdminUsers([]);
      setShowAdminPanel(false);
      setCheckingAuthz(Boolean(currentUser));
      setUser(currentUser);
      setAuthReady(true);
      setAuthError('');

      if (!currentUser) return;
      try {
        const allowed = await checkIsAuthorizedAdmin(
          currentUser.uid,
          currentUser.email,
          currentUser.emailVerified
        );
        if (current === generation) setIsAuthorized(allowed);
      } catch {
        if (current === generation) setIsAuthorized(false);
      } finally {
        if (current === generation) setCheckingAuthz(false);
      }
    });

    return () => { generation++; unsub(); };
  }, []);

  useEffect(() => {
    if (!authReady || !user || !isAuthorized) {
      return;
    }

    setLoadingEnquiries(true);
    setDataError('');

    const unsub = subscribeToEnquiries(
      (records) => {
        setEnquiries(records);
        setLoadingEnquiries(false);
      },
      (err) => {
        setLoadingEnquiries(false);
        setDataError(err.message || 'Unable to load enquiries from Firestore.');
      }
    );

    return () => unsub();
  }, [authReady, user, isAuthorized]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Sign-in failed.';
      setAuthError(message);
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      setDataError('Sign out failed. Please try again.');
      return;
    }
    setEnquiries([]);
    setIsAuthorized(false);
  };

  const handleCopyUid = async () => {
    if (!user || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(user.uid);
    } catch {
      window.alert('Could not copy. Please select and copy the text manually.');
      return;
    }
    setCopiedUid(true);
    setTimeout(() => setCopiedUid(false), 2000);
  };

  const loadAdminsList = async () => {
    if (!isPrimaryAdmin) return;
    setLoadingAdmins(true);
    try {
      const list = await listAuthorizedAdmins();
      setAdminUsers(list);
    } catch (err) {
      setAdminActionMsg(err instanceof Error ? err.message : 'Could not load admin users.');
    } finally {
      setLoadingAdmins(false);
    }
  };

  const handleToggleAdminPanel = () => {
    const next = !showAdminPanel;
    setShowAdminPanel(next);
    if (next && isPrimaryAdmin) {
      void loadAdminsList();
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isPrimaryAdmin) return;
    if (!newAdminUid.trim() || !newAdminEmail.trim()) {
      setAdminActionMsg('Both Firebase UID and Email are required.');
      return;
    }
    setAdminActionMsg('');
    try {
      await addAuthorizedAdmin(newAdminUid, newAdminEmail, newAdminName, user.uid);
      setNewAdminUid('');
      setNewAdminEmail('');
      setNewAdminName('');
      setAdminActionMsg('Authorized admin added successfully.');
      await loadAdminsList();
    } catch (err) {
      setAdminActionMsg(err instanceof Error ? err.message : 'Failed to add admin.');
    }
  };

  const handleRemoveAdmin = async (uid: string) => {
    if (!isPrimaryAdmin) return;
    try {
      await removeAuthorizedAdmin(uid);
      await loadAdminsList();
    } catch (err) {
      setAdminActionMsg(err instanceof Error ? err.message : 'Failed to remove admin.');
    }
  };

  const uniqueServices = useMemo(() => {
    const set = new Set<string>();
    enquiries.forEach((item) => {
      if (item.serviceRequired) set.add(item.serviceRequired);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [enquiries]);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (serviceFilter !== 'all' && item.serviceRequired !== serviceFilter) return false;

      if (fromDate && item.submittedAt) {
        const start = new Date(`${fromDate}T00:00:00`);
        if (item.submittedAt.toDate() < start) return false;
      }
      if (toDate && item.submittedAt) {
        const end = new Date(`${toDate}T23:59:59`);
        if (item.submittedAt.toDate() > end) return false;
      }

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.enquiryId.toLowerCase().includes(q) ||
        item.customerName.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.serviceRequired.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, serviceFilter, fromDate, toDate, searchQuery]);

  const stats = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === 'new').length,
      inReviewCount: enquiries.filter((e) => e.status === 'in-review').length,
      quotedCount: enquiries.filter((e) => e.status === 'quoted').length,
    };
  }, [enquiries]);

  const handleStatusChange = async (enquiryId: string, nextStatus: EnquiryStatus) => {
    setUpdatingId(enquiryId);
    try {
      await updateEnquiryStatus(enquiryId, nextStatus);
      if (selectedEnquiry?.enquiryId === enquiryId) {
        setSelectedEnquiry((prev) => (prev?.enquiryId === enquiryId ? { ...prev, status: nextStatus } : prev));
      }
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (item: ServiceEnquiryRecord) => {
    setUpdatingId(item.enquiryId);
    try {
      await deleteEnquiryRecord(item.enquiryId, item.dedupHash);
      setConfirmDeleteId(null);
      if (selectedEnquiry?.enquiryId === item.enquiryId) {
        setSelectedEnquiry(null);
      }
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to delete record.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Unique Enquiry ID',
      'Submission Date and Time',
      'Customer Name',
      'Company Name',
      'Email Address',
      'Phone Number',
      'Service Required',
      'Message / Requirements',
      'Status',
    ];

    const rows = filteredEnquiries.map((item) => [
      item.enquiryId,
      formatTimestamp(item),
      item.customerName,
      item.companyName || '-',
      item.email,
      item.phone,
      item.serviceRequired,
      item.message,
      item.status,
    ]);

    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map((cell) => escapeCsvCell(String(cell))).join(','))
        .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `isolative-electricals-enquiries-${dateStamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setServiceFilter('all');
    setFromDate('');
    setToDate('');
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'all' ||
    serviceFilter !== 'all' ||
    Boolean(fromDate) ||
    Boolean(toDate);

  if (!authReady || checkingAuthz) {
    return (
      <section className="min-h-[70vh] bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-slate-600">
          <Loader2 className="w-8 h-8 animate-spin text-[#234075]" />
          <p className="text-sm font-medium">Verifying admin credentials...</p>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[75vh] bg-[#F8FAFC] py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#234075]/10 text-[#234075] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-mono-tabular text-[#EA5B25] uppercase tracking-wider">
              Protected Engineering Portal
            </p>
            <h1 className="text-2xl font-bold text-[#0F172A]">
              Enquiries Admin Dashboard
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in with an authorized Google account to access, manage, and export customer
              service enquiries stored in Cloud Firestore.
            </p>
          </div>

          {authError && (
            <div className="flex items-start gap-2 text-left text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={signingIn}
            className="w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm font-bold text-white bg-[#234075] hover:bg-[#1a315b] disabled:opacity-60 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            {signingIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-[#EB962A]" />
                <span>Sign in with Google</span>
              </>
            )}
          </button>
        </div>
      </section>
    );
  }

  if (!isAuthorized) {
    return (
      <section className="min-h-[75vh] bg-[#F8FAFC] py-16 px-4 flex items-center justify-center">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-red-200 p-8 sm:p-10 shadow-sm text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#0F172A]">Access Restricted</h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your account (<strong className="text-[#0F172A]">{user.email}</strong>) is not
              authorized to view customer enquiry records. Only approved Isolative Electricals
              administrators can access this database.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left space-y-2">
            <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Your Firebase Account UID (Share with Primary Admin for Access)
            </span>
            <div className="flex items-center justify-between gap-2">
              <code className="text-xs font-mono text-[#234075] break-all">{user.uid}</code>
              <button
                type="button"
                onClick={handleCopyUid}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 shrink-0 cursor-pointer"
              >
                {copiedUid ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUid ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1528] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out &amp; Switch Account</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Corporate Admin Banner */}
      <section className="bg-[#0B1528] text-white border-b border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono-tabular text-[#EB962A] uppercase tracking-wider mb-1.5">
              Cloud Firestore Backup &amp; Enquiry Management
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Service Enquiries Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Signed in as <span className="text-white font-semibold">{user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isPrimaryAdmin && (
              <button
                type="button"
                onClick={handleToggleAdminPanel}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4 text-[#EB962A]" />
                <span>Manage Admins</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredEnquiries.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV / Excel ({filteredEnquiries.length})</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Optional Admin Access Management Drawer */}
        {showAdminPanel && isPrimaryAdmin && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-[#EA5B25]" />
                  <span>Authorized Admin Users</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Primary admin ({PRIMARY_ADMIN_EMAIL}) always has access. Grant team members
                  access by adding their Firebase UID and verified Google email.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAdminPanel(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                aria-label="Close admin management"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddAdmin} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="Firebase User UID *"
                value={newAdminUid}
                onChange={(e) => setNewAdminUid(e.target.value)}
                className="px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#234075]"
                required
              />
              <input
                type="email"
                placeholder="Google Email Address *"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                className="px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#234075]"
                required
              />
              <input
                type="text"
                placeholder="Name / Role (Optional)"
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                className="px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#234075]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#234075] hover:bg-[#1a315b] rounded-lg transition-colors cursor-pointer"
              >
                Grant Admin Access
              </button>
            </form>

            {adminActionMsg && (
              <p className="text-xs font-medium text-[#234075] bg-blue-50 border border-blue-100 px-3 py-2 rounded-lg">
                {adminActionMsg}
              </p>
            )}

            <div className="space-y-2">
              {loadingAdmins ? (
                <p className="text-xs text-slate-500">Loading admin directory...</p>
              ) : adminUsers.length === 0 ? (
                <p className="text-xs text-slate-500">No additional team admins added yet.</p>
              ) : (
                adminUsers.map((adm) => (
                  <div
                    key={adm.uid}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#0F172A]">{adm.email}</span>
                      {adm.displayName && (
                        <span className="text-slate-500 ml-2">({adm.displayName})</span>
                      )}
                      <span className="block font-mono text-[11px] text-slate-500">
                        UID: {adm.uid}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveAdmin(adm.uid)}
                      className="px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg border border-red-200 cursor-pointer"
                    >
                      Revoke
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Stats Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200/90 p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Enquiries
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-[#234075] mt-1 tabular-nums">
              {stats.total}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200/90 p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              New / Pending
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-[#EA5B25] mt-1 tabular-nums">
              {stats.newCount}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200/90 p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              In Review
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1 tabular-nums">
              {stats.inReviewCount}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200/90 p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Quoted
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-[#EB962A] mt-1 tabular-nums">
              {stats.quotedCount}
            </p>
          </div>
        </div>

        {/* Search & Multi-Faceted Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#234075] uppercase tracking-wider">
              <Filter className="w-4 h-4 text-[#EA5B25]" />
              <span>Search &amp; Filter Enquiries</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-[#EA5B25] hover:underline cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search ID, name, company, email, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#234075]"
              />
            </div>

            <div className="lg:col-span-2">
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#234075]"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="in-review">In Review</option>
                <option value="quoted">Quoted</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                aria-label="Filter by service required"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#234075]"
              >
                <option value="all">All Services</option>
                {uniqueServices.map((srv) => (
                  <option key={srv} value={srv}>
                    {srv}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <input
                type="date"
                aria-label="From date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#234075]"
              />
            </div>

            <div className="lg:col-span-2">
              <input
                type="date"
                aria-label="To date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#234075]"
              />
            </div>
          </div>
        </div>

        {dataError && (
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{dataError}</span>
          </div>
        )}

        {/* Enquiries Data Table */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[980px]">
              <thead>
                <tr className="bg-[#234075] text-white text-xs font-bold uppercase tracking-wider">
                  <th scope="col" className="py-3.5 px-4">Enquiry ID</th>
                  <th scope="col" className="py-3.5 px-4">Date &amp; Time</th>
                  <th scope="col" className="py-3.5 px-4">Customer &amp; Company</th>
                  <th scope="col" className="py-3.5 px-4">Contact Details</th>
                  <th scope="col" className="py-3.5 px-4">Service Required</th>
                  <th scope="col" className="py-3.5 px-4">Status</th>
                  <th scope="col" className="py-3.5 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {loadingEnquiries ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center text-slate-500">
                      <Loader2 className="w-6 h-6 animate-spin text-[#234075] mx-auto mb-2" />
                      <span>Loading enquiries from Cloud Firestore...</span>
                    </td>
                  </tr>
                ) : filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-14 text-center text-slate-500">
                      {enquiries.length === 0
                        ? 'No service enquiries have been submitted yet.'
                        : 'No enquiries match your active search or filter criteria.'}
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((item) => {
                    const statusMeta = STATUS_BADGE_MAP[item.status] || STATUS_BADGE_MAP.new;
                    return (
                      <tr key={item.enquiryId} className="hover:bg-slate-50/90 transition-colors">
                        <td className="py-4 px-4 align-top whitespace-nowrap">
                          <span className="inline-block font-mono text-xs font-bold text-[#234075] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
                            {item.enquiryId}
                          </span>
                        </td>
                        <td className="py-4 px-4 align-top text-xs text-slate-600 whitespace-nowrap">
                          {formatTimestamp(item)}
                        </td>
                        <td className="py-4 px-4 align-top">
                          <p className="font-bold text-[#0F172A]">{item.customerName}</p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {item.companyName || 'Individual / Not Specified'}
                          </p>
                        </td>
                        <td className="py-4 px-4 align-top space-y-1 text-xs">
                          <a
                            href={`mailto:${item.email}`}
                            className="flex items-center gap-1.5 text-[#234075] hover:underline break-all"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#EA5B25] shrink-0" />
                            <span>{item.email}</span>
                          </a>
                          <a
                            href={`tel:${item.phone.replace(/\s+/g, '')}`}
                            className="flex items-center gap-1.5 text-slate-700 hover:text-[#234075] font-mono tabular-nums"
                          >
                            <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{item.phone}</span>
                          </a>
                        </td>
                        <td className="py-4 px-4 align-top max-w-xs">
                          <p className="font-semibold text-[#0F172A] text-xs">
                            {item.serviceRequired}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                            {item.message}
                          </p>
                        </td>
                        <td className="py-4 px-4 align-top whitespace-nowrap">
                          <select
                            aria-label={`Status for ${item.enquiryId}`}
                            value={item.status}
                            disabled={updatingId === item.enquiryId}
                            onChange={(e) =>
                              handleStatusChange(item.enquiryId, e.target.value as EnquiryStatus)
                            }
                            className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${statusMeta.badgeClass}`}
                          >
                            <option value="new">New</option>
                            <option value="in-review">In Review</option>
                            <option value="quoted">Quoted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td className="py-4 px-4 align-top whitespace-nowrap text-center">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedEnquiry(item)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#234075] bg-blue-50 hover:bg-[#234075] hover:text-white border border-blue-200 rounded-lg transition-colors cursor-pointer"
                              title="View full enquiry details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View</span>
                            </button>

                            {confirmDeleteId === item.enquiryId ? (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={updatingId === item.enquiryId}
                                  onClick={() => handleDelete(item)}
                                  className="px-2 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(item.enquiryId)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                title="Delete enquiry"
                                aria-label={`Delete ${item.enquiryId}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          <div className="py-3 px-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing {filteredEnquiries.length} of {enquiries.length} stored enquiries
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              Cloud Firestore Real-Time Backup Active
            </span>
          </div>
        </div>
      </div>

      {/* Full Enquiry Details Modal */}
      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/75 backdrop-blur-xs"
          onClick={() => setSelectedEnquiry(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-gradient-to-r from-[#0B1528] to-[#234075] text-white flex items-start justify-between gap-4">
              <div>
                <span className="inline-block font-mono text-xs font-bold text-[#EB962A] bg-white/10 px-2.5 py-1 rounded mb-2">
                  {selectedEnquiry.enquiryId}
                </span>
                <h3 className="text-xl font-bold">{selectedEnquiry.customerName}</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Submitted {formatTimestamp(selectedEnquiry)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                    Company Name
                  </span>
                  <span className="font-semibold text-[#0F172A]">
                    {selectedEnquiry.companyName || 'Not specified'}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                    Service Required
                  </span>
                  <span className="font-semibold text-[#234075]">
                    {selectedEnquiry.serviceRequired}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="font-semibold text-[#234075] hover:underline break-all"
                  >
                    {selectedEnquiry.email}
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                    Phone Number
                  </span>
                  <a
                    href={`tel:${selectedEnquiry.phone.replace(/\s+/g, '')}`}
                    className="font-mono font-semibold text-[#0F172A] hover:text-[#EA5B25]"
                  >
                    {selectedEnquiry.phone}
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#234075] uppercase tracking-wider mb-2">
                  Message / Requirements
                </h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedEnquiry.message}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">Status:</span>
                  <select
                    value={selectedEnquiry.status}
                    disabled={updatingId === selectedEnquiry.enquiryId}
                    onChange={(e) =>
                      handleStatusChange(
                        selectedEnquiry.enquiryId,
                        e.target.value as EnquiryStatus
                      )
                    }
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="new">New</option>
                    <option value="in-review">In Review</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(() => {
                    const reply = buildReplyEmailDetails(selectedEnquiry);
                    const handleCopyReply = async () => {
                      if (!navigator.clipboard) return;
                      const formattedText = `To: ${reply.toEmail}\nSubject: ${reply.subject}\n\n${reply.body}`;
                      try {
                        await navigator.clipboard.writeText(formattedText);
                      } catch {
                        window.alert('Could not copy. Please select and copy the text manually.');
                        return;
                      }
                      setCopiedReply(true);
                      setTimeout(() => setCopiedReply(false), 2500);
                    };

                    return (
                      <>
                        {reply.gmailComposeUrl ? (
                          <a
                            href={reply.gmailComposeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Reply via Email</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-400 bg-slate-100 rounded-lg cursor-not-allowed">
                            <Mail className="w-3.5 h-3.5" />
                            <span>No Customer Email</span>
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={handleCopyReply}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#234075] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                          title="Copy To, Subject, and Body if no email app is configured"
                        >
                          {copiedReply ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-700">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Reply</span>
                            </>
                          )}
                        </button>
                      </>
                    );
                  })()}
                  <button
                    type="button"
                    onClick={() => {
                      setCopiedReply(false);
                      setSelectedEnquiry(null);
                    }}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
