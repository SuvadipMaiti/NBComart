'use client';

import { Database } from 'lucide-react';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { getDBApi } from '@/services/backup.api';

export default function BackupPage() {
  const [loading, setLoading] = useState(false);

  const createDB = async () => {
    try {
      setLoading(true);

      const blob = await getDBApi();

      const url = window.URL.createObjectURL(blob);

      const now = new Date();

      const fileName = `mongodb-backup-${now.getFullYear()}-${String(
        now.getMonth() + 1,
      ).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}_${String(
        now.getHours(),
      ).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(
        now.getSeconds(),
      ).padStart(2, '0')}.zip`;

      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success('Backup downloaded successfully');
    } catch (error) {
      console.error(error);
      toast.error('Backup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-orange-400">Database Backup</h1>

        <p className="text-white/60 mt-1">
          Download a complete MongoDB backup as a ZIP file.
        </p>
      </div>

      <div className="bg-black/40 border border-white/10 rounded-xl p-6">
        <button
          onClick={createDB}
          disabled={loading}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition"
        >
          <Database size={18} />

          {loading ? 'Creating Backup...' : 'Download Backup'}
        </button>

        <div className="mt-4 text-sm text-white/60">
          This will export all MongoDB collections and download them as a ZIP
          file to your computer.
        </div>
      </div>
    </div>
  );
}
