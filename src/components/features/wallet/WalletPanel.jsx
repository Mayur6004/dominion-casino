import { X } from 'lucide-react';
import walletIcon from '@/assets/images/buy-coins/wallet-icon.svg';
import coinIcon from '@/assets/images/buy-coins/coin-icon.svg';
import chest10k from '@/assets/images/buy-coins/chest-10k.svg';
import chest30k from '@/assets/images/buy-coins/chest-30k.svg';
import chest50k from '@/assets/images/buy-coins/chest-50k.svg';
import chest100k from '@/assets/images/buy-coins/chest-100k.svg';
import chest200k from '@/assets/images/buy-coins/chest-200k.svg';
import chest300k from '@/assets/images/buy-coins/chest-300k.svg';
import chest500k from '@/assets/images/buy-coins/chest-500k.svg';
import chest1m from '@/assets/images/buy-coins/chest-1m.svg';
import chest3m from '@/assets/images/buy-coins/chest-3m.svg';

const BUNDLES = [
  { freeChips: '10', social: '10,000', price: '$9.99', chest: chest10k },
  { freeChips: '30', social: '30,000', price: '$29.99', chest: chest30k },
  { freeChips: '50', social: '50,000', price: '$49.99', chest: chest50k },
  { freeChips: '100', social: '100,000', price: '$99.99', chest: chest100k },
  { freeChips: '200', social: '200,000', price: '$199.99', chest: chest200k },
  { freeChips: '300', social: '300,000', price: '$299.99', chest: chest300k },
  { freeChips: '500', social: '500,000', price: '$499.99', chest: chest500k },
  { freeChips: '1,000', social: '1,000,000', price: '$999.99', chest: chest1m },
  { freeChips: '3,000', social: '3,000,000', price: '$2999.99', chest: chest3m },
];

function BundleCard({ bundle }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[12px] border border-[#232325] bg-[#19191A]">
      <div className="flex items-center gap-[14px] border-b border-[#232325] px-[10px] py-[10px]">
        <img src={coinIcon} alt="" className="h-[35px] w-[30px] shrink-0 select-none" draggable={false} />
        <div className="min-w-0 leading-tight">
          <div className="text-[16px] font-semibold leading-none text-white">{bundle.freeChips}</div>
          <div className="mt-1 text-[12px] leading-none text-[#939294]">Free D1 Chips</div>
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center px-3 py-4">
        <img src={bundle.chest} alt="" className="h-[64px] w-auto select-none" draggable={false} />
        <div className="mt-3 text-[16px] font-bold leading-none text-white">{bundle.social}</div>
        <div className="mt-1 text-[12px] text-[#939294]">Social Chips</div>
        <button
          type="button"
          className="mt-3 w-full rounded-[8px] bg-[#7717FF] py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#8a30ff]"
        >
          {bundle.price}
        </button>
      </div>
    </div>
  );
}

/**
 * The wallet card body. Presentational only — used inside the portal modal and
 * the /buy-coins route, so there is one source of truth and no nested overlays.
 */
export default function WalletPanel({ onClose, modal = false }) {
  return (
    <div className="relative mx-auto w-full max-w-[622px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[276px] w-[276px] -translate-x-1/2 rounded-full bg-[#7717FF]/40 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[276px] w-[276px] -translate-x-1/2 rounded-full bg-[#7717FF]/40 blur-[110px]"
      />

      <div
        className={`relative rounded-[20px] border border-[#232325] bg-[#0F0F14] ${
          modal ? 'flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden' : ''
        }`}
      >
        {/* Header — stays pinned at the top in modal mode */}
        <div className="shrink-0 px-5 pt-5 sm:px-[30px] sm:pt-[30px]">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4 sm:gap-5">
              <img src={walletIcon} alt="" className="h-[58px] w-auto select-none sm:h-[74px]" draggable={false} />
              <h2 id="wallet-title" className="text-[22px] font-bold leading-tight text-white sm:text-[28px]">
                SUPR<span className="text-promo-red">EX</span> Wallet
              </h2>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wallet"
                className="mt-1 grid size-9 place-items-center rounded-lg text-text-muted transition-colors hover:bg-bg-chip hover:text-white"
              >
                <X size={22} />
              </button>
            )}
          </div>

          <div className="mt-6">
            <h3 className="text-[22px] font-bold leading-tight text-white sm:text-[28px]">Bundles</h3>
            <p className="mt-1 text-[15px] text-[#939294] sm:text-[16px]">
              Please choose one of the following bundle options
            </p>
          </div>
        </div>

        {/* Bundles — the only part that scrolls in modal mode */}
        <div className={`px-5 sm:px-[30px] ${modal ? 'mt-6 min-h-0 flex-1 overflow-y-auto' : 'mt-6'}`}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-[19px]">
            {BUNDLES.map((b) => (
              <BundleCard key={b.price} bundle={b} />
            ))}
          </div>
        </div>

        {/* Footer — sticky at the bottom of the modal */}
        <div
          className={`shrink-0 border-t border-[#232325] bg-[#0F0F14] px-5 pb-5 pt-5 sm:px-[30px] sm:pb-[30px] ${
            modal ? '' : 'mt-8'
          }`}
        >
          <p className="text-center text-[14px] text-[#939294]">Maximum buy of $9,000.00 USD per day.</p>
        </div>
      </div>
    </div>
  );
}
