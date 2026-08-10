import { Check, Pencil } from 'lucide-react';
import { useAuth } from '@/context/AuthContext.jsx';
import clubDominion from '@/assets/images/profile/club-dominion.png';
import clubDivision2 from '@/assets/images/profile/club-division2.png';
import clubDivision3 from '@/assets/images/profile/club-division3.png';
import clubDivision4 from '@/assets/images/profile/club-division4.png';

const CLUBS = [
  { img: clubDominion, name: 'Division 1' },
  { img: clubDivision2, name: 'Division 2' },
  { img: clubDivision3, name: 'Division 3' },
  { img: clubDivision4, name: 'Division 4' },
];

const VERIFICATIONS = ['Member Verified', 'KYC Verified', 'Email Verified'];

function Stat({ label, value }) {
  return (
    <div className="flex flex-col gap-[10px]">
      <p className="text-[12px] tracking-[-0.24px] text-[#efefef]">{label}</p>
      <p className="whitespace-nowrap text-[16px] font-medium leading-[24px] text-white">{value}</p>
    </div>
  );
}

function ReadField({ label, value }) {
  return (
    <div className="flex w-full flex-col gap-[12px]">
      <p className="text-[16px] capitalize leading-[1.5] text-white">{label}</p>
      <div className="flex h-[58px] w-full items-center rounded-[8px] bg-[#232325] px-[14px] py-[8px]">
        <p className="text-[16px] leading-[26px] text-white">{value}</p>
      </div>
    </div>
  );
}

function CheckBadge() {
  return (
    <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#34C759]">
      <Check size={15} strokeWidth={3} className="text-white" />
    </span>
  );
}

function OutlineButton({ children, className = '' }) {
  return (
    <button
      type="button"
      className={`flex h-[58px] items-center justify-center rounded-[8px] border border-[#7717ff] px-[12px] text-[18px] font-semibold capitalize text-white transition-colors hover:bg-[#7717ff]/15 ${className}`}
    >
      {children}
    </button>
  );
}

export default function ProfilePage() {
  const { currentUser } = useAuth();
  const username = currentUser?.username || 'alexdsuza2026';
  const email = currentUser?.email || 'divbuddy007@gmail.com';

  return (
    <div className="space-y-[40px]">
      <h1 className="font-base-runner text-[40px] capitalize leading-none text-white sm:text-[52px] lg:text-[64px]">
        Player Profile
      </h1>

      <div className="flex flex-col gap-[30px] lg:flex-row">
        {/* ───────────── Left column ───────────── */}
        <div className="flex min-w-0 flex-col gap-[30px] lg:flex-[77_1_0]">
          {/* Profile banner */}
          <div className="overflow-hidden rounded-[20px] bg-[#131314] p-[30px]">
            <div className="flex flex-wrap items-center gap-[30px] rounded-[10px] bg-[#7717ff] py-[12px] pl-[16px] pr-[24px]">
              <div className="grid size-[80px] shrink-0 place-items-center rounded-full bg-[#302e33]">
                <span className="font-display text-[32px] font-bold leading-none text-white">
                  D<span className="text-[#ef0c27]">N</span>
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-[30px] gap-y-4">
                <p className="truncate text-[32px] font-semibold leading-[32px] text-white">
                  {username}
                </p>
                <div className="flex shrink-0 gap-[30px]">
                  <Stat label="Join Date" value="12/30/2025" />
                  <Stat label="Last Login" value="01/15/2026" />
                </div>
              </div>
            </div>
          </div>

          {/* Personal details */}
          <div className="flex flex-1 flex-col gap-[30px] rounded-[20px] bg-[#131314] p-[30px]">
            <p className="text-[24px] leading-[26px] text-white">Personal Details</p>

            <div className="flex w-full flex-col gap-[12px]">
              <p className="text-[16px] leading-[26px] text-[#e6e6e6]">Username</p>
              <div className="flex h-[58px] w-full items-center">
                <div className="flex h-full flex-1 items-center rounded-l-[12px] bg-[#232325] py-[10px] pl-[20px] pr-[12px]">
                  <p className="truncate text-[16px] leading-[26px] text-white">{username}</p>
                </div>
                <button
                  type="button"
                  aria-label="Edit username"
                  className="flex h-full w-[76px] items-center justify-center rounded-r-[12px] border border-[#232325] bg-[#131314] text-white transition-colors hover:bg-[#232325]"
                >
                  <Pencil size={22} />
                </button>
              </div>
            </div>

            <ReadField label="full name" value="Devon Lane" />
            <ReadField label="phone number" value="+1 (123) 456-7890" />
            <ReadField label="Email" value={email} />
          </div>
        </div>

        {/* ───────────── Right column ───────────── */}
        <div className="flex min-w-0 flex-col gap-[24px] self-stretch rounded-[20px] bg-[#131314] p-[30px] lg:flex-[52_1_0]">
          <p className="text-[24px] font-semibold capitalize text-[#fafafa]">
            clubGG Account Details
          </p>

          <div className="flex w-full flex-col gap-[30px]">
            {/* clubGG ID */}
            <div className="flex w-full flex-col gap-[14px]">
              <p className="text-[24px] font-semibold capitalize text-[#fafafa]">clubGG ID</p>
              <div className="flex h-[58px] w-full items-center rounded-[12px] bg-[#232325] px-[12px] py-[10px]">
                <p className="text-[16px] capitalize text-[#fafafa]">XXXX-XX89</p>
              </div>
            </div>

            {/* clubs */}
            <div className="flex w-full flex-col gap-[24px]">
              <div className="flex w-full flex-col gap-[14px]">
                <p className="text-[24px] font-semibold capitalize text-[#fafafa]">clubs</p>
                <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2">
                  {CLUBS.map((club) => (
                    <div
                      key={club.name}
                      className="flex min-w-0 items-center gap-[10px] rounded-[24px] bg-[#232325] px-[14px] py-[24px]"
                    >
                      <img
                        src={club.img}
                        alt=""
                        className="size-[52px] shrink-0 rounded-full object-cover"
                        draggable={false}
                      />
                      <p className="truncate text-[22px] font-medium leading-[32px] text-white">
                        {club.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <OutlineButton className="w-full">Add Club</OutlineButton>
            </div>

            {/* verifications */}
            <div className="flex w-full flex-col gap-[14px]">
              <p className="text-[24px] font-medium leading-[26px] text-white">Verifications</p>
              <div className="flex flex-wrap items-center gap-[12px]">
                {VERIFICATIONS.map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-[4px] rounded-[12px] bg-[#232325] px-[8px] py-[12px]"
                  >
                    <CheckBadge />
                    <p className="whitespace-nowrap text-[14px] text-white">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full gap-[12px]">
            <OutlineButton className="flex-1">Update KYC</OutlineButton>
            <OutlineButton className="flex-1">Verify Email</OutlineButton>
          </div>

          <button
            type="button"
            className="flex h-[58px] w-full items-center justify-center rounded-[8px] bg-[#7717ff] px-[12px] text-[18px] font-semibold capitalize text-white transition-colors hover:bg-[#8a30ff]"
          >
            Connect ClubGG
          </button>
        </div>
      </div>
    </div>
  );
}
