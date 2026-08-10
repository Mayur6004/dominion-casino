import { Link } from 'react-router-dom';
import { Users, Gamepad2, Target, Shield, Ban, UserCog } from 'lucide-react';
import { useAuth } from '@/context/AuthContext.jsx';
import { useCatalog } from '@/context/CatalogContext.jsx';
import { ROLES } from '@/constants/roles.js';
import { ROUTES } from '@/constants/routes.js';

function StatCard({ Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-bg-surface border border-line p-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-bg-chip text-accent-soft">
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <div className="text-2xl font-bold text-text leading-none">{value}</div>
        <div className="mt-1 text-xs text-text-muted">{label}</div>
      </div>
    </div>
  );
}

function QuickLink({ to, Icon, title, subtitle }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 rounded-xl bg-bg-surface border border-line p-4 transition-colors hover:bg-bg-chip"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-gradient text-white">
        <Icon size={18} />
      </span>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-text">{title}</div>
        <div className="text-xs text-text-muted">{subtitle}</div>
      </div>
    </Link>
  );
}

export default function AdminDashboard() {
  const { users, currentUser } = useAuth();
  const { games, challenges } = useCatalog();

  const admins = users.filter((u) => u.role === ROLES.ADMIN).length;
  const players = users.filter((u) => u.role === ROLES.PLAYER).length;
  const banned = users.filter((u) => u.banned).length;

  return (
    <div className="mx-auto max-w-8xl">
      <header className="mb-6">
        <div className="flex items-center gap-2 text-accent-soft">
          <Shield size={18} />
          <span className="text-xs font-semibold uppercase tracking-wide">Admin Panel</span>
        </div>
        <h1 className="mt-1 text-2xl font-bold text-text">
          Welcome back, {currentUser?.username}
        </h1>
        <p className="text-sm text-text-muted">Manage users, games and challenges.</p>
      </header>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard Icon={Users} label="Total users" value={users.length} />
        <StatCard Icon={Shield} label="Admins" value={admins} />
        <StatCard Icon={UserCog} label="Players" value={players} />
        <StatCard Icon={Ban} label="Banned" value={banned} />
        <StatCard Icon={Gamepad2} label="Games" value={games.length} />
        <StatCard Icon={Target} label="Challenges" value={challenges.length} />
      </section>

      <h2 className="mt-8 mb-3 text-sm font-semibold text-text">Manage</h2>
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <QuickLink
          to={ROUTES.ADMIN_USERS}
          Icon={Users}
          title="Users"
          subtitle="Roles & access"
        />
        <QuickLink
          to={ROUTES.ADMIN_GAMES}
          Icon={Gamepad2}
          title="Games"
          subtitle="Add, edit, remove"
        />
        <QuickLink
          to={ROUTES.ADMIN_CHALLENGES}
          Icon={Target}
          title="Challenges"
          subtitle="Add, edit, remove"
        />
      </section>
    </div>
  );
}
