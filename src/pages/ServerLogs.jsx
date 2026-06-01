import React, { useState, useEffect, useRef } from 'react';
import { fetchAPI } from '../api';
import { RefreshCw, Terminal } from 'lucide-react';

export default function ServerLogs() {
  const [logs, setLogs] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(false);
  const endOfLogsRef = useRef(null);

  const fetchLogs = async () => {
    try {
      if (!autoRefresh) setLoading(true);
      const data = await fetchAPI('/admin/logs');
      setLogs(data.logs || 'No logs found.');
      setError('');
      if (!autoRefresh) scrollToBottom();
    } catch (err) {
      setError(err.message || 'Failed to fetch logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  useEffect(() => {
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        fetchLogs();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const scrollToBottom = () => {
    setTimeout(() => {
      endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Terminal className="h-6 w-6 text-gray-700" />
            Server Logs
          </h1>
          <p className="text-gray-500 text-sm mt-1">Live PM2 backend logs from the production server.</p>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            Auto-refresh (5s)
          </label>
          <button
            onClick={() => { fetchLogs(); scrollToBottom(); }}
            disabled={loading && !autoRefresh}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading && !autoRefresh ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="bg-gray-900 rounded-lg shadow overflow-hidden flex flex-col h-[600px]">
        <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-400 text-xs ml-2 font-mono">backend-out.log</span>
        </div>
        <div className="flex-1 p-4 overflow-y-auto font-mono text-sm text-gray-300 whitespace-pre-wrap break-all custom-scrollbar">
          {loading && !logs && !autoRefresh ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <RefreshCw className="h-6 w-6 animate-spin mr-2" />
              Loading logs...
            </div>
          ) : (
            <>
              {logs}
              <div ref={endOfLogsRef} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
