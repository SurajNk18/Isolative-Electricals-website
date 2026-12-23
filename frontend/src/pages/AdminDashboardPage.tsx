import { SiteEditor } from "../components/SiteEditor";
import { WorkPanel } from '../components/WorkPanel';
import { customerKey, fetchActivity, money, summary, type Activity } from '../services/work';
import { Modal } from '../components/Modal';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Check,
  Copy,
  Download,
  Eye,
  FileText,
  Filter,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  addAuthorizedAdmin,
  listAuthorizedAdmins,
  removeAuthorizedAdmin,
  type AdminUserRecord,
} from '../services/adminService';
import {
  getCurrentAdmin,
  loginAdmin,
  logoutAdmin,
  type AdminRole,
  type AuthUserProfile,
} from '../services/authService';
import {
  deleteCareerApplication,
  fetchCareerApplications,
  updateCareerApplicationStatus,
  type CareerApplicationRecord,
  type CareerApplicationStatus,
} from '../services/careerService';
import {
  deleteEnquiryRecord,
  downloadEnquiryPdf,
  fetchEnquiries,
  saveFollowUp,
  updateEnquiryStatus,
  type EnquiryStatus,
  type ServiceEnquiryRecord,
} from '../services/enquiryService';
import { notifyError, notifySuccess } from '../notifications/notificationService';

const STATUS_BADGE_MAP: Record<
  EnquiryStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    badgeClass: 'bg-orange-50 text-[#A5370C] border-orange-200',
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

const CAREER_STATUS_BADGE_MAP: Record<
  CareerApplicationStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    badgeClass: 'bg-orange-50 text-[#A5370C] border-orange-200',
  },
  reviewed: {
    label: 'Reviewed',
    badgeClass: 'bg-blue-50 text-[#234075] border-blue-200',
  },
  shortlisted: {
    label: 'Shortlisted',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  rejected: {
    label: 'Rejected',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-300',
  },
};

function formatIsoTimestamp(raw: string | null | undefined): string {
  if (!raw) return 'Pending timestamp';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return 'Pending timestamp';
  return parsed.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  const guarded = /^\s*[=+@-]|^[\t\r\n]/.test(str) ? `'${str}` : str;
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
    `Submission Date & Time: ${formatIsoTimestamp(record.submittedAt)}`,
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
    ? `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${encodeURIComponent(toEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : '';

  return { toEmail, subject, body, gmailComposeUrl };
}

export const AdminDashboardPage: React.FC = () => {
  const [session, setSession] = useState(0);
  const reset = useCallback(() => setSession(value => value + 1), []);
  useEffect(() => {
    const expired = () => {
      reset();
      notifyError('Please sign in again.', 'Session expired');
    };
    window.addEventListener('admin-session-expired', expired);
    return () => window.removeEventListener('admin-session-expired', expired);
  }, [reset]);
  return <Dashboard key={session} reset={reset} />;
};

function Dashboard({ reset }: { reset: () => void }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<AuthUserProfile | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<'enquiries' | 'careers'>('enquiries');

  const [activity, setActivity] = useState<Activity[]>([]);
  const [customer, setCustomer] = useState('');
  const [stageFilter, setStageFilter] = useState('');
  const [enquiries, setEnquiries] = useState<ServiceEnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [dataError, setDataError] = useState('');

  // Enquiries Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [dueOnly, setDueOnly] = useState(false);
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const [followUpError, setFollowUpError] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Careers Applications state
  const [applications, setApplications] = useState<CareerApplicationRecord[]>([]);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [careerSearchQuery, setCareerSearchQuery] = useState('');
  const [careerStatusFilter, setCareerStatusFilter] = useState<string>('all');
  const [selectedApplication, setSelectedApplication] = useState<CareerApplicationRecord | null>(null);
  const [confirmDeleteAppId, setConfirmDeleteAppId] = useState<string | null>(null);

  // Modal & Row actions
  const [selectedEnquiry, setSelectedEnquiry] = useState<ServiceEnquiryRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [copiedReply, setCopiedReply] = useState(false);
  const [downloadingPdfId, setDownloadingPdfId] = useState<string | null>(null);

  // Admin Access Management (Primary admin only)
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<AdminRole>('ADMIN');
  const [adminActionMsg, setAdminActionMsg] = useState('');

  const isPrimaryAdmin = Boolean(user?.primaryAdmin);


  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const profile = await getCurrentAdmin();
        if (active) {
          setUser(profile);
        }
      } catch {
        if (active) {
          setAuthError("Could not check your session. Check your connection and try again.");
          setUser(null);
        }
      } finally {
        if (active) {
          setAuthReady(true);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const loadEnquiries = useCallback(async () => {
    if (!user) return;
    setLoadingEnquiries(true);
    setDataError('');
    try {
      const [records, history] = await Promise.all([fetchEnquiries(), fetchActivity()]);
      setActivity(history);
      setEnquiries(records);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load enquiries.';
      setDataError(msg);
      notifyError(msg, 'Load Failed');
    } finally {
      setLoadingEnquiries(false);
    }
  }, [user]);

  const loadApplications = useCallback(async () => {
    if (!user) return;
    setLoadingApplications(true);
    setDataError('');
    try {
      const records = await fetchCareerApplications();
      setApplications(records);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load career applications.';
      setDataError(msg);
      notifyError(msg, 'Load Failed');
    } finally {
      setLoadingApplications(false);
    }
  }, [user]);

  useEffect(() => {
    if (!authReady || !user) return;
    void loadEnquiries();
    void loadApplications();
  }, [authReady, user, loadEnquiries, loadApplications]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signingIn) return;
    setAuthError('');
    if (!loginEmail.trim() || !loginPassword) {
      setAuthError('Please enter both your admin email address and password.');
      return;
    }

    setSigningIn(true);
    try {
      const profile = await loginAdmin(loginEmail, loginPassword);
      setUser(profile);
      setLoginPassword('');
      notifySuccess(`Signed in as ${profile.email}`, 'Welcome Back');
    } catch (err) {
      const message =
        err instanceof Error && !err.message.toLowerCase().includes('failed to fetch')
          ? err.message
          : 'Unable to sign in. Please verify your credentials and backend connection.';
      setAuthError(message);
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await logoutAdmin();
    } catch {
      notifyError('Sign out could not be confirmed. Please retry before leaving this device.');
      return;
    }
    reset();
    notifySuccess('You have signed out.', 'Signed out');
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
    if (!newAdminEmail.trim() || newAdminPassword.length < 8) {
      setAdminActionMsg('Valid email and password (minimum 8 characters) are required.');
      return;
    }
    setAdminActionMsg('');
    try {
      await addAuthorizedAdmin(newAdminEmail, newAdminName, newAdminPassword, newAdminRole);
      setNewAdminEmail('');
      setNewAdminName('');
      setNewAdminPassword('');
      setNewAdminRole('ADMIN');
      setAdminActionMsg('Authorized admin added successfully.');
      notifySuccess('Authorized admin account provisioned.', 'Admin Added');
      await loadAdminsList();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to add admin.';
      setAdminActionMsg(msg);
      notifyError(msg, 'Admin Creation Failed');
    }
  };

  const handleRemoveAdmin = async (adminId: number) => {
    if (!isPrimaryAdmin) return;
    try {
      await removeAuthorizedAdmin(adminId);
      notifySuccess('Admin access revoked.', 'Admin Removed');
      await loadAdminsList();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to remove admin.';
      setAdminActionMsg(msg);
      notifyError(msg, 'Revoke Failed');
    }
  };

  const uniqueServices = useMemo(() => {
    const set = new Set<string>();
    enquiries.forEach((item) => {
      if (item.serviceRequired) set.add(item.serviceRequired);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [enquiries]);

  const history = useMemo(() => {
    const groups = new Map<string, Activity[]>();
    for (const event of activity) {
      const list = groups.get(event.enquiryId) ?? [];
      list.push(event);
      groups.set(event.enquiryId, list);
    }
    return groups;
  }, [activity]);

  const customers = useMemo(() => {
    const groups = new Map<string, ServiceEnquiryRecord[]>();
    for (const item of enquiries) {
      const key = customerKey(item);
      const list = groups.get(key) ?? [];
      list.push(item);
      groups.set(key, list);
    }
    return groups;
  }, [enquiries]);

  const jobs = [...history.values()].map(summary);
  const selectedHistory = selectedEnquiry ? history.get(selectedEnquiry.enquiryId) ?? [] : [];
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      if (customer && customerKey(item) !== customer) return false;
      const job = summary(history.get(item.enquiryId) ?? []);
      if (stageFilter === 'Overdue invoices') {
        if (!job.invoice?.date || job.invoice.date >= today || !job.balance) return false;
      } else if (stageFilter && job.stage !== stageFilter) return false;
      if (dueOnly && (!item.followUpOn || item.followUpOn > today || item.status === 'closed')) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (serviceFilter !== 'all' && item.serviceRequired !== serviceFilter) return false;

      if (fromDate && item.submittedAt) {
        const start = new Date(`${fromDate}T00:00:00`);
        if (new Date(item.submittedAt) < start) return false;
      }
      if (toDate && item.submittedAt) {
        const end = new Date(`${toDate}T23:59:59`);
        if (new Date(item.submittedAt) > end) return false;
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
  }, [enquiries, customer, history, stageFilter, dueOnly, today, statusFilter, serviceFilter, fromDate, toDate, searchQuery]);

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      if (careerStatusFilter !== 'all' && app.status !== careerStatusFilter) return false;
      if (!careerSearchQuery.trim()) return true;
      const q = careerSearchQuery.toLowerCase();
      return (
        app.applicationId.toLowerCase().includes(q) ||
        app.applicantName.toLowerCase().includes(q) ||
        app.position.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.phone.toLowerCase().includes(q) ||
        app.qualificationSummary.toLowerCase().includes(q)
      );
    });
  }, [applications, careerStatusFilter, careerSearchQuery]);

  const stats = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === 'new').length,
      inReviewCount: enquiries.filter((e) => e.status === 'in-review').length,
      quotedCount: enquiries.filter((e) => e.status === 'quoted').length,
    };
  }, [enquiries]);

  const handleFollowUp = async (event: React.FormEvent<HTMLFormElement>, item: ServiceEnquiryRecord) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setUpdatingId(item.enquiryId);
    setFollowUpError('');
    try {
      const updated = await saveFollowUp(item, String(data.get('date') || '') || null, String(data.get('note') || ''));
      setEnquiries(prev => prev.map(row => row.enquiryId === item.enquiryId ? updated : row));
      setSelectedEnquiry(prev => prev?.enquiryId === item.enquiryId ? updated : prev);
      notifySuccess('Follow-up saved.');
    } catch (error) {
      setFollowUpError(error instanceof Error ? error.message : 'Could not save follow-up.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleStatusChange = async (enquiryId: string, nextStatus: EnquiryStatus) => {
    if (nextStatus === 'closed' && enquiries.find(e => e.enquiryId === enquiryId)?.followUpOn &&
        !window.confirm('Closing this enquiry clears its scheduled follow-up. Keep the note and close?')) return;
    setUpdatingId(enquiryId);
    try {
      const updated = await updateEnquiryStatus(enquiryId, nextStatus);
      setEnquiries((prev) =>
        prev.map((item) => (item.enquiryId === enquiryId ? updated : item))
      );
      if (selectedEnquiry?.enquiryId === enquiryId) {
        setSelectedEnquiry(updated);
      }
      notifySuccess(`Enquiry ${enquiryId} marked as "${nextStatus}".`, 'Status Updated');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update status.';
      setDataError(msg);
      notifyError(msg, 'Update Failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (item: ServiceEnquiryRecord) => {
    setUpdatingId(item.enquiryId);
    try {
      await deleteEnquiryRecord(item.enquiryId);
      setEnquiries((prev) => prev.filter((rec) => rec.enquiryId !== item.enquiryId));
      setConfirmDeleteId(null);
      if (selectedEnquiry?.enquiryId === item.enquiryId) {
        setSelectedEnquiry(null);
      }
      notifySuccess(`Enquiry ${item.enquiryId} deleted.`, 'Enquiry Deleted');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete record.';
      setDataError(msg);
      notifyError(msg, 'Delete Failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDownloadPdf = async (enquiryId: string) => {
    setDownloadingPdfId(enquiryId);
    try {
      await downloadEnquiryPdf(enquiryId);
      notifySuccess(`Downloaded Isolative-Enquiry-${enquiryId}.pdf`, 'PDF Ready');
    } catch (err) {
      notifyError(
        err instanceof Error ? err.message : 'Failed to download PDF report.',
        'PDF Download Failed'
      );
    } finally {
      setDownloadingPdfId(null);
    }
  };

  const handleCareerStatusChange = async (
    applicationId: string,
    nextStatus: CareerApplicationStatus
  ) => {
    setUpdatingId(applicationId);
    try {
      const updated = await updateCareerApplicationStatus(applicationId, nextStatus);
      setApplications((prev) =>
        prev.map((item) => (item.applicationId === applicationId ? updated : item))
      );
      if (selectedApplication?.applicationId === applicationId) {
        setSelectedApplication(updated);
      }
      notifySuccess(`Application ${applicationId} marked as "${nextStatus}".`, 'Status Updated');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update application status.';
      setDataError(msg);
      notifyError(msg, 'Update Failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteApplication = async (applicationId: string) => {
    setUpdatingId(applicationId);
    try {
      await deleteCareerApplication(applicationId);
      setApplications((prev) => prev.filter((item) => item.applicationId !== applicationId));
      setConfirmDeleteAppId(null);
      if (selectedApplication?.applicationId === applicationId) {
        setSelectedApplication(null);
      }
      notifySuccess(`Application ${applicationId} deleted.`, 'Application Deleted');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete application.';
      setDataError(msg);
      notifyError(msg, 'Delete Failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    if (activeTab === 'careers') {
      const headers = [
        'Application ID',
        'Submission Date and Time',
        'Position',
        'Applicant Name',
        'Email Address',
        'Phone Number',
        'Qualification Summary',
        'Status',
      ];
      const rows = filteredApplications.map((item) => [
        item.applicationId,
        formatIsoTimestamp(item.submittedAt),
        item.position,
        item.applicantName,
        item.email,
        item.phone,
        item.qualificationSummary || '-',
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
      link.download = `isolative-electricals-career-applications-${dateStamp}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      notifySuccess('Exported career applications CSV.', 'Export Complete');
      return;
    }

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
      'Email Delivery',
    ];

    const rows = filteredEnquiries.map((item) => [
      item.enquiryId,
      formatIsoTimestamp(item.submittedAt),
      item.customerName,
      item.companyName || '-',
      item.email,
      item.phone,
      item.serviceRequired,
      item.message,
      item.status,
      item.emailDeliveryStatus || 'pending',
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
    notifySuccess('Exported service enquiries CSV.', 'Export Complete');
  };

  const clearAllFilters = () => {
    setCustomer('');
    setStageFilter('');
    setDueOnly(false);
    setSearchQuery('');
    setStatusFilter('all');
    setServiceFilter('all');
    setFromDate('');
    setToDate('');
  };

  const hasActiveFilters = Boolean(customer || stageFilter) || dueOnly ||
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'all' ||
    serviceFilter !== 'all' ||
    Boolean(fromDate) ||
    Boolean(toDate);

  if (!authReady) {
    return (
      <section className="min-h-[70vh] bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-slate-600">
          <Loader2 className="w-8 h-8 animate-spin text-[#234075]" />
          <p className="text-sm font-medium">Verifying admin session...</p>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[75vh] bg-[#F8FAFC] py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6">
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[#234075]/10 text-[#234075] flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-mono-tabular text-[#A5370C] uppercase tracking-wider">
                Protected Engineering Portal
              </p>
              <h1 className="text-2xl font-bold text-[#0F172A]">
                Enquiries Admin Dashboard
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sign in with your authorized Isolative Electricals administrator credentials to
                access, manage, and export records stored in MySQL.
              </p>
            </div>
          </div>

          {authError && (
            <div className="flex items-start gap-2 text-left text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Administrator Email *
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@isolativeelectricals.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password *
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15"
              />
            </div>

            <button
              type="submit"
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
                  <span>Sign In to Admin Portal</span>
                </>
              )}
            </button>
          </form>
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
              Spring Boot &amp; MySQL Enquiry Management
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Service Enquiries Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Signed in as <span className="text-white font-semibold">{user.email}</span>
              {user.displayName ? ` (${user.displayName})` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                void loadEnquiries();
                void loadApplications();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#EB962A]" />
              <span>Refresh</span>
            </button>
            <SiteEditor />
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
              disabled={
                activeTab === 'enquiries'
                  ? filteredEnquiries.length === 0
                  : filteredApplications.length === 0
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>
                Export CSV / Excel (
                {activeTab === 'enquiries' ? filteredEnquiries.length : filteredApplications.length})
              </span>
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
        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('enquiries')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'enquiries'
                ? 'bg-[#234075] text-white'
                : 'bg-white text-slate-600 hover:text-[#234075] border border-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Service Enquiries ({enquiries.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('careers')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'careers'
                ? 'bg-[#234075] text-white'
                : 'bg-white text-slate-600 hover:text-[#234075] border border-slate-200'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Career Applications ({applications.length})</span>
          </button>
        </div>

        {/* Admin Access Management Drawer (Primary Admin only) */}
        {showAdminPanel && isPrimaryAdmin && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-[#A5370C]" />
                  <span>Authorized Admin Users</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Provision or revoke administrator accounts backed by Spring Security BCrypt
                  credentials.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAdminPanel(false)}
                className="p-1.5 text-slate-600 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                aria-label="Close admin management"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddAdmin} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              <input
                type="email"
                aria-label="Admin Email Address *" placeholder="Admin Email Address *"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                className="px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#234075]"
                required
              />
              <input
                type="text"
                aria-label="Name / Title (Optional)" placeholder="Name / Title (Optional)"
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                className="px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#234075]"
              />
              <input
                type="password"
                aria-label="Initial Password (min 8) *" placeholder="Initial Password (min 8) *"
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                minLength={8}
                className="px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#234075]"
                required
              />
              <select
                aria-label="Admin role"
                value={newAdminRole}
                onChange={(e) => setNewAdminRole(e.target.value as AdminRole)}
                className="px-3 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#234075]"
              >
                <option value="ADMIN">Admin</option>
                <option value="PRIMARY_ADMIN">Primary Admin</option>
              </select>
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
                <p className="text-xs text-slate-500">No administrators found.</p>
              ) : (
                adminUsers.map((adm) => (
                  <div
                    key={adm.id}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#0F172A]">{adm.email}</span>
                      {adm.displayName && (
                        <span className="text-slate-500 ml-2">({adm.displayName})</span>
                      )}
                      <span className="ml-2 font-mono text-[11px] px-2 py-0.5 rounded bg-slate-200/70 text-[#234075]">
                        {adm.role}
                      </span>
                      <span className="block font-mono text-[11px] text-slate-500 mt-0.5">
                        Added by: {adm.addedByEmail || 'System'}
                      </span>
                    </div>
                    {adm.role !== 'PRIMARY_ADMIN' && adm.email.toLowerCase() !== user.email.toLowerCase() && (
                      <button
                        type="button"
                        onClick={() => handleRemoveAdmin(adm.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg border border-red-200 cursor-pointer"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {dataError && (
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{dataError}</span>
          </div>
        )}

        {activeTab === 'enquiries' ? (
          <>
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
                <p className="text-2xl sm:text-3xl font-bold text-[#A5370C] mt-1 tabular-nums">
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

            <section aria-label="Service accounts" className="bg-[#122747] text-white rounded-xl p-5 space-y-4">
              <h2 className="font-bold">Service accounts · All enquiries</h2>
              <dl className="grid grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
                <div><dt>Customers</dt><dd className="font-bold">{customers.size}</dd></div>
                <div><dt>Scheduled visits</dt><dd className="font-bold">{jobs.filter(j => j.stage === 'Scheduled').length}</dd></div>
                <div><dt>Invoiced</dt><dd className="font-bold break-all">{money(jobs.reduce((n,j) => n + (j.invoice ? j.total : 0),0))}</dd></div>
                <div><dt>Collected</dt><dd className="font-bold break-all">{money(jobs.reduce((n,j) => n + j.paid,0))}</dd></div>
                <div><dt>Outstanding</dt><dd className="font-bold break-all">{money(jobs.reduce((n,j) => n + j.balance,0))}</dd></div>
              </dl>
            </section>
            {/* Search & Multi-Faceted Filter Bar */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#234075] uppercase tracking-wider">
                  <Filter className="w-4 h-4 text-[#A5370C]" />
                  <span>Search &amp; Filter Enquiries</span>
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-xs font-semibold text-[#A5370C] hover:underline cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <label>Customer history
                  <select value={customer} onChange={e => setCustomer(e.target.value)}
                    className="block border rounded-lg w-full p-2 mt-1">
                    <option value="">All customers</option>
                    {[...customers].map(([key,rows]) => <option key={key} value={key}>
                      {rows[0].customerName} · {rows[0].email} · {rows[0].phone} ({rows.length})
                    </option>)}
                  </select>
                </label>
                <label>Service stage
                  <select value={stageFilter} onChange={e => setStageFilter(e.target.value)}
                    className="block border rounded-lg w-full p-2 mt-1">
                    <option value="">All stages</option>
                    {[...new Set(jobs.map(j => j.stage)), 'Overdue invoices'].map(stage =>
                      <option key={stage}>{stage}</option>)}
                  </select>
                </label>
              </div>
              <label className="flex gap-2 items-center text-sm font-semibold text-slate-800">
                <input type="checkbox" checked={dueOnly} onChange={e => setDueOnly(e.target.checked)} />
                Follow-ups due today or overdue (India time)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3">
                <div className="lg:col-span-4 relative">
                  <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    aria-label="Search ID, name, company, email, phone..." placeholder="Search ID, name, company, email, phone..."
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
                          <span>Loading enquiries from MySQL database...</span>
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
                            <td className="py-4 px-4 align-top whitespace-nowrap space-y-1">
                              <span className="inline-block font-mono text-xs font-bold text-[#234075] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
                                {item.enquiryId}
                              </span>
                              {history.has(item.enquiryId) && (() => {
                                const job = summary(history.get(item.enquiryId)!);
                                return <p className="text-xs font-semibold text-[#234075]">{job.stage}
                                  {job.stage === 'Scheduled' && <span className="block">{job.visit?.date} · {job.visit?.engineer}</span>}
                                  {job.balance > 0 && <span className="block">{money(job.balance)} due {job.invoice?.date}</span>}
                                </p>;
                              })()}
                              {item.followUpOn && (
                                <span className="block text-xs font-semibold text-slate-800">
                                  {item.followUpOn < today ? 'Overdue' : item.followUpOn === today ? 'Due today' : 'Follow up'} · {item.followUpOn}
                                </span>
                              )}
                              {item.emailDeliveryStatus && (
                                <span className="block text-[10px] font-mono uppercase text-slate-500">
                                  Alert: {item.emailDeliveryStatus}
                                </span>
                              )}
                            </td>
                            <td className="py-4 px-4 align-top text-xs text-slate-600 whitespace-nowrap">
                              {formatIsoTimestamp(item.submittedAt)}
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
                                <Mail className="w-3.5 h-3.5 text-[#A5370C] shrink-0" />
                                <span>{item.email}</span>
                              </a>
                              <a
                                href={`tel:${item.phone.replace(/\s+/g, '')}`}
                                className="flex items-center gap-1.5 text-slate-700 hover:text-[#234075] font-mono tabular-nums"
                              >
                                <Phone className="w-3.5 h-3.5 text-slate-600 shrink-0" />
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
                                disabled={history.has(item.enquiryId) || updatingId === item.enquiryId}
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
                                  onClick={() => { setFollowUpError(''); setSelectedEnquiry(item); }}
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
                                    disabled={history.has(item.enquiryId)}
                                    onClick={() => setConfirmDeleteId(item.enquiryId)}
                                    className="p-1.5 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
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
                <span className="font-mono text-[11px] text-slate-600">
                  Spring Boot + MySQL Persistence Active
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Career Applications Filter Bar */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#234075] uppercase tracking-wider">
                  <Filter className="w-4 h-4 text-[#A5370C]" />
                  <span>Search &amp; Filter Career Applications</span>
                </div>
                {(careerSearchQuery.trim() || careerStatusFilter !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setCareerSearchQuery('');
                      setCareerStatusFilter('all');
                    }}
                    className="text-xs font-semibold text-[#A5370C] hover:underline cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-8 relative">
                  <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    aria-label="Search ID, applicant name, position, email, phone..." placeholder="Search ID, applicant name, position, email, phone..."
                    value={careerSearchQuery}
                    onChange={(e) => setCareerSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#234075]"
                  />
                </div>
                <div className="md:col-span-4">
                  <select
                    aria-label="Filter career applications by status"
                    value={careerStatusFilter}
                    onChange={(e) => setCareerStatusFilter(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#234075]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Career Applications Table */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[920px]">
                  <thead>
                    <tr className="bg-[#234075] text-white text-xs font-bold uppercase tracking-wider">
                      <th scope="col" className="py-3.5 px-4">Application ID</th>
                      <th scope="col" className="py-3.5 px-4">Submitted</th>
                      <th scope="col" className="py-3.5 px-4">Applicant</th>
                      <th scope="col" className="py-3.5 px-4">Contact</th>
                      <th scope="col" className="py-3.5 px-4">Position &amp; Summary</th>
                      <th scope="col" className="py-3.5 px-4">Status</th>
                      <th scope="col" className="py-3.5 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {loadingApplications ? (
                      <tr>
                        <td colSpan={7} className="py-16 text-center text-slate-500">
                          <Loader2 className="w-6 h-6 animate-spin text-[#234075] mx-auto mb-2" />
                          <span>Loading career applications...</span>
                        </td>
                      </tr>
                    ) : filteredApplications.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-14 text-center text-slate-500">
                          {applications.length === 0
                            ? 'No career applications have been submitted yet.'
                            : 'No career applications match your active filters.'}
                        </td>
                      </tr>
                    ) : (
                      filteredApplications.map((app) => {
                        const statusMeta =
                          CAREER_STATUS_BADGE_MAP[app.status] || CAREER_STATUS_BADGE_MAP.new;
                        return (
                          <tr key={app.applicationId} className="hover:bg-slate-50/90 transition-colors">
                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <span className="inline-block font-mono text-xs font-bold text-[#234075] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
                                {app.applicationId}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top text-xs text-slate-600 whitespace-nowrap">
                              {formatIsoTimestamp(app.submittedAt)}
                            </td>
                            <td className="py-4 px-4 align-top font-bold text-[#0F172A]">
                              {app.applicantName}
                            </td>
                            <td className="py-4 px-4 align-top space-y-1 text-xs">
                              <a
                                href={`mailto:${app.email}`}
                                className="flex items-center gap-1.5 text-[#234075] hover:underline break-all"
                              >
                                <Mail className="w-3.5 h-3.5 text-[#A5370C] shrink-0" />
                                <span>{app.email}</span>
                              </a>
                              <a
                                href={`tel:${app.phone.replace(/\s+/g, '')}`}
                                className="flex items-center gap-1.5 text-slate-700 hover:text-[#234075] font-mono tabular-nums"
                              >
                                <Phone className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                                <span>{app.phone}</span>
                              </a>
                            </td>
                            <td className="py-4 px-4 align-top max-w-xs">
                              <p className="font-semibold text-[#0F172A] text-xs">{app.position}</p>
                              <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                                {app.qualificationSummary || 'No summary provided.'}
                              </p>
                            </td>
                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <select
                                aria-label={`Status for ${app.applicationId}`}
                                value={app.status}
                                disabled={updatingId === app.applicationId}
                                onChange={(e) =>
                                  handleCareerStatusChange(
                                    app.applicationId,
                                    e.target.value as CareerApplicationStatus
                                  )
                                }
                                className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${statusMeta.badgeClass}`}
                              >
                                <option value="new">New</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="shortlisted">Shortlisted</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="py-4 px-4 align-top whitespace-nowrap text-center">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setSelectedApplication(app)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#234075] bg-blue-50 hover:bg-[#234075] hover:text-white border border-blue-200 rounded-lg transition-colors cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>View</span>
                                </button>
                                {confirmDeleteAppId === app.applicationId ? (
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      disabled={updatingId === app.applicationId}
                                      onClick={() => handleDeleteApplication(app.applicationId)}
                                      className="px-2 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteAppId(null)}
                                      className="px-2 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteAppId(app.applicationId)}
                                    className="p-1.5 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                    title="Delete application"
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
                  Showing {filteredApplications.length} of {applications.length} applications
                </span>
                <span className="font-mono text-[11px] text-slate-600">
                  Spring Boot + MySQL Persistence Active
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Full Enquiry Details Modal */}
      {selectedEnquiry && (
        <Modal label="Enquiry details" onClose={() => setSelectedEnquiry(null)}>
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
                  Submitted {formatIsoTimestamp(selectedEnquiry.submittedAt)}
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

              <WorkPanel key={selectedEnquiry.enquiryId + '-' + selectedHistory.length}
                item={selectedEnquiry} events={selectedHistory} primary={isPrimaryAdmin} today={today}
                refresh={async () => {
                  const [rows, updates] = await Promise.all([fetchEnquiries(), fetchActivity()]);
                  setActivity(updates);
                  setEnquiries(rows);
                  setSelectedEnquiry(prev => rows.find(row => row.enquiryId === prev?.enquiryId) ?? null);
                }} />
              <form key={selectedEnquiry.followUpRevision} onSubmit={e => handleFollowUp(e, selectedEnquiry)}
                className="space-y-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-800">
                <label className="block font-semibold">Internal note (admins only)
                  <textarea name="note" maxLength={1000} rows={3} defaultValue={selectedEnquiry.internalNote || ''}
                    placeholder="What was agreed? What should happen next?"
                    className="mt-2 block w-full rounded-lg border bg-white p-3 font-normal" />
                </label>
                {selectedEnquiry.status !== 'closed' && (
                  <label className="block">Next follow-up (India time)
                    <input type="date" name="date" defaultValue={selectedEnquiry.followUpOn || ''}
                      className="mt-1 block max-w-full rounded-lg border bg-white p-2" />
                    <span className="text-xs">Clear the date and save to complete a follow-up.</span>
                  </label>
                )}
                {followUpError && <p role="alert" className="text-red-800">{followUpError}</p>}
                <button type="submit" disabled={updatingId !== null}
                  className="rounded-lg bg-[#234075] px-4 py-2 text-white disabled:opacity-60">
                  {selectedEnquiry.status === 'closed' ? 'Save note' : 'Save follow-up'}
                </button>
              </form>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">Status:</span>
                  <select
                    aria-label="Enquiry status" value={selectedEnquiry.status}
                    disabled={selectedHistory.length > 0 || updatingId === selectedEnquiry.enquiryId}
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
                  <button
                    type="button"
                    disabled={downloadingPdfId === selectedEnquiry.enquiryId}
                    onClick={() => handleDownloadPdf(selectedEnquiry.enquiryId)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#234075] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>
                      {downloadingPdfId === selectedEnquiry.enquiryId ? 'Generating...' : 'PDF'}
                    </span>
                  </button>
                  {(() => {
                    const reply = buildReplyEmailDetails(selectedEnquiry);
                    const handleCopyReply = async () => {
                      const formattedText = `To: ${reply.toEmail}\nSubject: ${reply.subject}\n\n${reply.body}`;
                      try {
                        await navigator.clipboard.writeText(formattedText);
                      } catch {
                        notifyError('Please select and copy the reply manually.');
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
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Reply via Email</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg cursor-not-allowed">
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
        </Modal>
      )}

      {/* Career Application Details Modal */}
      {selectedApplication && (
        <Modal label="Application details" onClose={() => setSelectedApplication(null)}>
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-gradient-to-r from-[#0B1528] to-[#234075] text-white flex items-start justify-between gap-4">
              <div>
                <span className="inline-block font-mono text-xs font-bold text-[#EB962A] bg-white/10 px-2.5 py-1 rounded mb-2">
                  {selectedApplication.applicationId}
                </span>
                <h3 className="text-xl font-bold">{selectedApplication.applicantName}</h3>
                <p className="text-xs text-slate-300 mt-1">
                  {selectedApplication.position} &bull;{' '}
                  {formatIsoTimestamp(selectedApplication.submittedAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close application modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${selectedApplication.email}`}
                    className="font-semibold text-[#234075] hover:underline break-all"
                  >
                    {selectedApplication.email}
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                    Phone
                  </span>
                  <a
                    href={`tel:${selectedApplication.phone.replace(/\s+/g, '')}`}
                    className="font-mono font-semibold text-[#0F172A]"
                  >
                    {selectedApplication.phone}
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#234075] uppercase tracking-wider mb-2">
                  Qualification &amp; Experience Summary
                </h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedApplication.qualificationSummary || 'No summary provided.'}
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedApplication(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
