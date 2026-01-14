import { useState, useEffect } from "react";
import { useLocation } from "wouter";

interface Report {
  id: string;
  reporterId: string;
  reportedId: string | null;
  reportedProviderId: string | null;
  type: string;
  status: string;
  subject: string;
  description: string;
  adminResponse: string | null;
  createdAt: string;
}

export default function AdminReports() {
  const [, setLocation] = useLocation();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [response, setResponse] = useState("");

  useEffect(() => {
    fetchReports();
  }, [statusFilter, typeFilter]);

  const fetchReports = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (!sessionId) {
      setLocation("/admin/login");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.append("status", statusFilter);
      if (typeFilter) params.append("type", typeFilter);

      const res = await fetch(`/api/admin/reports?${params}`, {
        headers: { Authorization: `Bearer ${sessionId}` },
      });

      if (res.status === 401) {
        setLocation("/admin/login");
        return;
      }

      const data = await res.json();
      setReports(data.reports);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateReport = async (id: string, status: string) => {
    const sessionId = localStorage.getItem("adminSessionId");
    try {
      await fetch(`/api/admin/reports/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionId}`,
        },
        body: JSON.stringify({ status, adminResponse: response }),
      });
      setSelectedReport(null);
      setResponse("");
      fetchReports();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      open: "bg-red-100 text-red-600",
      in_review: "bg-orange-100 text-orange-600",
      closed: "bg-green-100 text-green-600",
    };
    const labels: Record<string, string> = {
      open: "مفتوح",
      in_review: "قيد المراجعة",
      closed: "مغلق",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || ""}`}>
        {labels[status] || status}
      </span>
    );
  };

  const getTypeBadge = (type: string) => {
    const labels: Record<string, string> = {
      complaint: "شكوى",
      suggestion: "اقتراح",
      bug: "خلل تقني",
      other: "أخرى",
    };
    return labels[type] || type;
  };

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard" },
    { icon: "👥", label: "المستخدمون", path: "/admin/users" },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers" },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings" },
    { icon: "💰", label: "المدفوعات", path: "/admin/payments" },
    { icon: "📁", label: "التصنيفات", path: "/admin/categories" },
    { icon: "🚨", label: "البلاغات", path: "/admin/reports", active: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="flex">
        <aside className="w-64 bg-[#1a1a2e] min-h-screen fixed right-0 top-0">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">👑</span>
              </div>
              <div>
                <h1 className="text-white font-bold">لينك</h1>
                <p className="text-gray-400 text-xs">لوحة التحكم</p>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition text-right ${
                  item.active
                    ? "bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 mr-64 p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800">البلاغات والشكاوى</h1>
            <p className="text-gray-500">إجمالي {reports.length} بلاغ</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex gap-4 flex-wrap">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none min-w-[150px]"
                data-testid="select-status"
              >
                <option value="">جميع الحالات</option>
                <option value="open">مفتوح</option>
                <option value="in_review">قيد المراجعة</option>
                <option value="closed">مغلق</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none min-w-[150px]"
                data-testid="select-type"
              >
                <option value="">جميع الأنواع</option>
                <option value="complaint">شكوى</option>
                <option value="suggestion">اقتراح</option>
                <option value="bug">خلل تقني</option>
                <option value="other">أخرى</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin w-8 h-8 border-4 border-[#E8B4B8] border-t-transparent rounded-full"></div>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="p-6 hover:bg-gray-50"
                    data-testid={`report-${report.id}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-800 mb-1">{report.subject}</h3>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-gray-500">{getTypeBadge(report.type)}</span>
                          <span className="text-gray-300">|</span>
                          <span className="text-gray-500">
                            {new Date(report.createdAt).toLocaleDateString("ar-SA")}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(report.status)}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{report.description}</p>
                    {report.adminResponse && (
                      <div className="bg-green-50 p-3 rounded-xl mb-4">
                        <p className="text-sm text-green-700">
                          <span className="font-medium">رد الإدارة:</span> {report.adminResponse}
                        </p>
                      </div>
                    )}
                    <div className="flex gap-2">
                      {report.status !== "closed" && (
                        <>
                          <button
                            onClick={() => {
                              setSelectedReport(report);
                              setResponse(report.adminResponse || "");
                            }}
                            className="px-4 py-2 bg-[#E8B4B8] text-white rounded-xl text-sm font-medium hover:bg-[#D4979C]"
                            data-testid={`respond-${report.id}`}
                          >
                            الرد
                          </button>
                          {report.status === "open" && (
                            <button
                              onClick={() => updateReport(report.id, "in_review")}
                              className="px-4 py-2 bg-orange-100 text-orange-600 rounded-xl text-sm font-medium hover:bg-orange-200"
                            >
                              قيد المراجعة
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && reports.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">لا يوجد بلاغات</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg mx-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">الرد على البلاغ</h2>
            <div className="bg-gray-50 p-4 rounded-xl mb-4">
              <h3 className="font-medium text-gray-800 mb-2">{selectedReport.subject}</h3>
              <p className="text-sm text-gray-600">{selectedReport.description}</p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الرد
              </label>
              <textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none resize-none"
                placeholder="اكتب ردك هنا..."
                data-testid="input-response"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => updateReport(selectedReport.id, "closed")}
                className="flex-1 bg-green-500 text-white py-3 rounded-xl font-medium hover:bg-green-600"
                data-testid="button-close"
              >
                إغلاق البلاغ
              </button>
              <button
                onClick={() => updateReport(selectedReport.id, "in_review")}
                className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-medium hover:bg-orange-600"
              >
                حفظ وإبقاء مفتوح
              </button>
              <button
                onClick={() => setSelectedReport(null)}
                className="px-6 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
