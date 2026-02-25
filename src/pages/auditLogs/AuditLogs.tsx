import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { SearchInput } from '../../components/ui/SearchInput';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { Button } from '../../components/ui/Button';
import { auditLogsService } from '../../services/auditLogs';
import { AuditLog } from '../../types';
import { formatDateTime } from '../../utils/format';
import { useDebounce } from '../../hooks/useDebounce';
import toast from 'react-hot-toast';

export const AuditLogs: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    fetchLogs();
  }, [debouncedSearch, actionFilter, page]);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const params: any = { page, limit: 20 };
      if (actionFilter !== 'all') params.action = actionFilter;

      const response = await auditLogsService.getAll(params);
      setLogs(response.data);
      setTotalPages(response.pagination.totalPages);
    } catch (error) {
      toast.error('Failed to load audit logs');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: 'timestamp',
      header: 'Time',
      render: (log: AuditLog) => formatDateTime(log.timestamp),
    },
    {
      key: 'user',
      header: 'User',
    },
    {
      key: 'action',
      header: 'Action',
      render: (log: AuditLog) => (
        <span className="font-medium text-gray-900">{log.action}</span>
      ),
    },
    {
      key: 'entityType',
      header: 'Entity Type',
      render: (log: AuditLog) => (
        <span className="capitalize">{log.entityType}</span>
      ),
    },
    {
      key: 'entityId',
      header: 'Entity ID',
      render: (log: AuditLog) => (
        <span className="font-mono text-xs text-gray-600">
          {log.entityId?.slice(0, 8) || 'N/A'}
        </span>
      ),
    },
    {
      key: 'ipAddress',
      header: 'IP Address',
      render: (log: AuditLog) => log.ipAddress || 'N/A',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Audit Logs</h1>
        <p className="text-gray-600 mt-1">System activity and changes log</p>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search logs..."
            className="flex-1"
          />
          <Select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Actions' },
              { value: 'create', label: 'Create' },
              { value: 'update', label: 'Update' },
              { value: 'delete', label: 'Delete' },
              { value: 'login', label: 'Login' },
            ]}
            className="md:w-48"
          />
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <Table columns={columns} data={logs} />
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-gray-600">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
};
