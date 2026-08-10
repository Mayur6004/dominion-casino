import { Link } from 'react-router-dom';
import { ArrowLeft, Ban, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { ROLES, ROLE_LABELS } from '@/constants/roles.js';
import { ROUTES } from '@/constants/routes.js';

export default function AdminUsersPage() {
  const { users, currentUser, setUserRole, setUserBanned } = useAuth();
  const { toast } = useToast();

  const isSelf = (u) => u.email.toLowerCase() === currentUser?.email.toLowerCase();

  const handleRole = (user, role) => {
    if (isSelf(user)) {
      toast("You can't change your own role.");
      return;
    }
    setUserRole(user.email, role);
    toast(`${user.username} is now ${ROLE_LABELS[role]}.`);
  };

  const handleBan = (user) => {
    if (isSelf(user)) {
      toast("You can't ban yourself.");
      return;
    }
    const next = !user.banned;
    setUserBanned(user.email, next);
    toast(next ? `${user.username} has been banned.` : `${user.username} has been unbanned.`);
  };

  return (
    <div className="mx-auto max-w-8xl">
      <Link
        to={ROUTES.ADMIN}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text"
      >
        <ArrowLeft size={16} /> Back to dashboard
      </Link>
      <h1 className="mb-1 text-2xl font-bold text-text">Users</h1>
      <p className="mb-6 text-sm text-text-muted">{users.length} registered accounts.</p>

      <div className="overflow-x-auto rounded-xl border border-line bg-bg-surface">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-text-muted">
              <th className="px-4 py-3 font-medium">User</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.email} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 place-items-center rounded-full bg-accent-gradient text-xs font-bold text-white">
                      {user.username.charAt(0).toUpperCase()}
                    </span>
                    <span className="font-medium text-text">
                      {user.username}
                      {isSelf(user) && (
                        <span className="ml-1.5 text-xs text-text-muted">(you)</span>
                      )}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-text-muted">{user.email}</td>
                <td className="px-4 py-3">
                  <select
                    value={user.role ?? ROLES.PLAYER}
                    onChange={(e) => handleRole(user, e.target.value)}
                    disabled={isSelf(user)}
                    className="rounded-md border border-line bg-bg-chip px-2 py-1 text-text outline-none focus-visible:ring-2 focus-visible:ring-accent-soft disabled:opacity-50"
                    aria-label={`Role for ${user.username}`}
                  >
                    <option value={ROLES.PLAYER}>{ROLE_LABELS[ROLES.PLAYER]}</option>
                    <option value={ROLES.ADMIN}>{ROLE_LABELS[ROLES.ADMIN]}</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  {user.banned ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-promo-red/15 px-2 py-0.5 text-xs font-medium text-promo-red">
                      Banned
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400">
                      Active
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleBan(user)}
                    disabled={isSelf(user)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-text-muted transition-colors hover:bg-bg-chip hover:text-text disabled:opacity-40"
                  >
                    {user.banned ? (
                      <>
                        <ShieldCheck size={14} /> Unban
                      </>
                    ) : (
                      <>
                        <Ban size={14} /> Ban
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
