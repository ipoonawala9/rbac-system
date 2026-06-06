import { useQuery } from '@tanstack/react-query';
import { contentApi } from '../api/auth';
import { useAuth } from '../hooks/useAuth';

function ContentCard({
  title,
  icon,
  color,
  content,
  isLoading,
  error,
  badge,
}: {
  title: string;
  icon: string;
  color: string;
  content?: Record<string, string>;
  isLoading: boolean;
  error?: Error | null;
  badge?: string;
}) {
  const colorMap: Record<string, { bg: string; border: string; badge: string; icon: string }> = {
    green: { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-100 text-green-700', icon: 'text-green-600' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-100 text-blue-700', icon: 'text-blue-600' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-100 text-purple-700', icon: 'text-purple-600' },
  };
  const c = colorMap[color];

  return (
    <div className={`rounded-xl border ${c.border} ${c.bg} p-5`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={`text-xl ${c.icon}`}>{icon}</span>
          <h3 className="font-semibold text-gray-800">{title}</h3>
        </div>
        {badge && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${c.badge}`}>{badge}</span>
        )}
      </div>

      {isLoading && (
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4" />
          <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2" />
        </div>
      )}

      {error && (
        <p className="text-red-500 text-sm">
          {error.message?.includes('403') ? '🔒 Access denied for your role' : 'Failed to load content'}
        </p>
      )}

      {content && !isLoading && (
        <div className="space-y-1.5">
          {Object.entries(content).map(([key, value]) => (
            <div key={key} className="text-sm">
              <span className="text-gray-500 capitalize">{key.replace(/_/g, ' ')}: </span>
              <span className="text-gray-800">{value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();

  const publicQuery = useQuery({
    queryKey: ['public-content'],
    queryFn: contentApi.getPublic,
  });

  const userQuery = useQuery({
    queryKey: ['user-content'],
    queryFn: contentApi.getUserContent,
    retry: false,
  });

  const adminQuery = useQuery({
    queryKey: ['admin-content'],
    queryFn: contentApi.getAdminContent,
    enabled: isAdmin,
    retry: false,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome, {user?.name}! 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Logged in as{' '}
          <span className={`font-medium px-2 py-0.5 rounded-full text-sm ${
            isAdmin ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {user?.role}
          </span>
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'User ID', value: `#${user?.id}` },
          { label: 'Role', value: user?.role || '' },
          { label: 'Email', value: user?.email?.split('@')[0] + '...' },
          { label: 'Status', value: 'Active ✓' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
            <p className="text-sm font-semibold text-gray-800 mt-1 truncate">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Content Sections */}
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Content by Role</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Public */}
        <ContentCard
          title="Public Content"
          icon="🌐"
          color="green"
          badge="All roles"
          content={publicQuery.data?.data}
          isLoading={publicQuery.isLoading}
          error={publicQuery.error as Error}
        />

        {/* User */}
        <ContentCard
          title="User Content"
          icon="👤"
          color="blue"
          badge="USER + ADMIN"
          content={userQuery.data?.data}
          isLoading={userQuery.isLoading}
          error={userQuery.error as Error}
        />

        {/* Admin */}
        {isAdmin ? (
          <ContentCard
            title="Admin Content"
            icon="🛡️"
            color="purple"
            badge="ADMIN only"
            content={adminQuery.data?.data}
            isLoading={adminQuery.isLoading}
            error={adminQuery.error as Error}
          />
        ) : (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 flex flex-col items-center justify-center text-center min-h-[140px]">
            <span className="text-3xl mb-2">🔒</span>
            <p className="font-medium text-gray-600">Admin Content</p>
            <p className="text-xs text-gray-400 mt-1">Requires ADMIN role</p>
          </div>
        )}
      </div>

      {/* API Info */}
      <div className="mt-8 bg-gray-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-3 text-sm">API Endpoints Overview</h3>
        <div className="space-y-2">
          {[
            { method: 'GET', path: '/api/public', access: 'All', color: 'bg-green-500' },
            { method: 'GET', path: '/api/user', access: 'USER + ADMIN', color: 'bg-blue-500' },
            { method: 'GET', path: '/api/admin', access: 'ADMIN only', color: 'bg-purple-500' },
            { method: 'POST', path: '/api/auth/register', access: 'All', color: 'bg-green-500' },
            { method: 'POST', path: '/api/auth/login', access: 'All', color: 'bg-green-500' },
          ].map((ep) => (
            <div key={ep.path} className="flex items-center gap-2 text-xs">
              <span className={`${ep.color} text-white px-1.5 py-0.5 rounded font-mono font-bold`}>{ep.method}</span>
              <span className="text-gray-300 font-mono">{ep.path}</span>
              <span className="text-gray-500 ml-auto">{ep.access}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
