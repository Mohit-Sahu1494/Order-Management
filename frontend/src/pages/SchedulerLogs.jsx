import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { getSchedulerLogs } from "../api/order.api";
import LoadingSpinner from "../componets/comman/LoadingSpinner";

export default function SchedulerLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchLogs = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      setError("");
      const { data } = await getSchedulerLogs();
      setLogs(data.data.logs || []);
    } catch (err) {
      setError(err.message || "Failed to load scheduler logs");
      setLogs([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading scheduler logs..." />;
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Panel */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Scheduler Logs</h1>
          <p className="text-gray-500 mt-1.5 text-sm sm:text-base">
            Live operations log for automatic cron updates running every 5 minutes
          </p>
        </div>

        <button
          onClick={() => fetchLogs(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:text-gray-900 text-gray-700 font-semibold shadow-sm transition-all duration-300 cursor-pointer active:scale-98 disabled:opacity-60"
        >
          <RefreshCw size={16} className={`text-gray-500 ${refreshing ? "animate-spin-slow" : ""}`} />
          Refresh Logs
        </button>
      </div>

      {/* Info Notice Panel */}
      <div className="rounded-2xl border border-blue-100 bg-blue-50/30 p-5 text-blue-900/90 text-sm leading-relaxed shadow-sm flex items-start gap-3">
        <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1.5 shrink-0 animate-pulse"></div>
        <div>
          <span className="font-semibold text-blue-900">System Rule:</span> Scheduler checks orders older than 10 minutes and shifts their status sequentially:
          <span className="ml-1 font-semibold text-blue-800">Pending → Processing → Shipped → Delivered</span>.
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700 shadow-sm animate-shake">
          {error}
        </div>
      )}

      {/* Logs Table Card */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50/50 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4">Execution Time</th>
                <th className="px-6 py-4">Orders Checked</th>
                <th className="px-6 py-4">Orders Updated</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 text-sm">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-gray-400 font-medium">
                    No scheduler logs yet. Logs appear after the cron job runs.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr
                    key={log._id}
                    className="hover:bg-blue-50/10 transition-colors duration-250"
                  >
                    <td className="px-6 py-4.5 font-semibold text-gray-800">
                      {new Date(log.executionTime).toLocaleString()}
                    </td>
                    <td className="px-6 py-4.5 text-gray-600 font-medium">{log.totalOrdersChecked}</td>
                    <td className="px-6 py-4.5 text-gray-600 font-medium">{log.totalOrdersUpdated}</td>
                    <td className="px-6 py-4.5 text-gray-500 font-mono">{log.executionDuration} ms</td>
                    <td className="px-6 py-4.5">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                          log.status === "Success"
                            ? "bg-green-50 text-green-700 border-green-200/50"
                            : "bg-red-50 text-red-700 border-red-200/50"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
