import React, { useMemo, useState } from 'react';
import { Check, ChevronLeft, MapPin, Search, X } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BtnPrimary, BtnSecondary, InlineAlert, ScreenFrame } from '../../components/ui';
import { sanitizeReturnTo } from '../../routes/routeRegistry';
import { CityRecord, useAppState } from '../../state/AppStateContext';

interface Props {
  forcedState?: string;
  staticMode?: boolean;
}

export const SelectCityScreen: React.FC<Props> = ({ forcedState, staticMode = false }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { cities, savedCity, suggestedCity, confirmCity, setSuggestedCity, demoOffline } = useAppState();

  const stateParam = forcedState ?? params.get('state') ?? (demoOffline ? 'offline' : 'default');
  const returnTo = sanitizeReturnTo(params.get('returnTo'), '/home');

  const [query, setQuery] = useState(stateParam === 'empty' ? 'Zzzqq' : '');
  const [localError, setLocalError] = useState(false);

  const isSkeleton = stateParam === 'skeleton' || stateParam === 'loading';
  const isError = stateParam === 'error' || localError;
  const isOffline = stateParam === 'offline';
  const isPermissionDenied = stateParam === 'permission-denied';
  const isSelectedSuggested = stateParam === 'selected';

  const fallbackMadurai = useMemo(() => cities.find((c) => c.id === 'madurai') ?? cities[0], [cities]);
  const activeSuggestion =
    isSelectedSuggested ? (suggestedCity ?? fallbackMadurai) : suggestedCity;

  const trimmed = query.trim().toLowerCase();
  const filteredCities = useMemo(() => {
    if (!trimmed) return cities;
    return cities.filter(
      (c) => c.name.toLowerCase().includes(trimmed) || c.state.toLowerCase().includes(trimmed)
    );
  }, [cities, trimmed]);

  const popularCities = useMemo(() => cities.filter((c) => c.popular).slice(0, 6), [cities]);
  const showEmpty = !isSkeleton && !isError && (stateParam === 'empty' ? filteredCities.length === 0 : trimmed.length > 0 && filteredCities.length === 0);

  const handleSelectCity = (city: CityRecord) => {
    confirmCity(city);
    navigate(returnTo, { replace: true });
  };

  const handleCancelPreserveCity = () => {
    setSuggestedCity(null);
    if (savedCity) {
      navigate(returnTo);
    } else {
      navigate('/location-permission');
    }
  };

  const handleChangeSuggested = () => {
    setSuggestedCity(null);
    navigate(`/select-city?state=default${params.get('returnTo') ? `&returnTo=${encodeURIComponent(returnTo)}` : ''}`, {
      replace: true,
    });
  };

  const handleRetry = () => {
    setLocalError(false);
    navigate(`/select-city?state=default${params.get('returnTo') ? `&returnTo=${encodeURIComponent(returnTo)}` : ''}`, {
      replace: true,
    });
  };

  return (
    <ScreenFrame frameId="HMS-Cust/C03-SelectCity" dataState={stateParam} staticMode={staticMode}>
      <div className="flex flex-1 flex-col gap-3.5 px-5 pt-2">
        <header className="flex h-11 items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCancelPreserveCity}
            className="-ml-2 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-1 rounded-[10px] px-2 text-[14px] font-medium text-[#090A0F] hover:bg-[#F4F6F9]"
            aria-label={savedCity ? `Cancel city change and keep ${savedCity.cityName}` : 'Back'}
          >
            <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            <span>{savedCity ? 'Cancel' : 'Back'}</span>
          </button>
          <span className="font-mono-tabular text-[11px] font-medium text-[#64748B]">
            {savedCity ? `Saved: ${savedCity.cityName}` : 'No city saved'}
          </span>
        </header>

        <div className="flex flex-col gap-1">
          <h1 className="font-display m-0 text-[24px] font-bold leading-[30px] tracking-[-0.02em] text-[#090A0F]">
            Select your city
          </h1>
          <p className="m-0 text-[13px] leading-[19px] text-[#475569]">
            Illustrative sample cities only (B7 launch list pending).
          </p>
        </div>

        {/* Search box */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="hms-city-search" className="sr-only">
            Search city or state
          </label>
          <div className="flex h-12 items-center gap-2.5 rounded-[14px] border border-[#CBD5E1] bg-[#F4F6F9] px-3.5 focus-within:border-[#027A30] focus-within:bg-[#FFFFFF]">
            <Search size={18} strokeWidth={1.85} className="shrink-0 text-[#64748B]" aria-hidden="true" />
            <input
              id="hms-city-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city or state (e.g., Madurai)"
              disabled={isSkeleton}
              autoComplete="off"
              className="w-full flex-1 border-0 bg-transparent text-[14px] text-[#090A0F] placeholder-[#64748B] outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E2E8F0] text-[#475569] hover:text-[#090A0F]"
              >
                <X size={15} strokeWidth={2} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <main className="flex flex-1 flex-col gap-4 pb-2">
          {isPermissionDenied && (
            <InlineAlert tone="warning" title="Location access skipped">
              Pick a popular sample city below or search manually.
            </InlineAlert>
          )}

          {isOffline && (
            <InlineAlert tone="offline" title="Offline mode">
              Showing cached sample cities. Live location refresh is paused.
            </InlineAlert>
          )}

          {isError && (
            <div className="flex flex-col gap-3 rounded-[16px] border border-[#FCA5A5] bg-[#FEF2F2] p-4" role="alert">
              <InlineAlert tone="danger" title="Couldn't load cities">
                Network error while fetching city list. Retry or keep your previously saved city.
              </InlineAlert>
              <div className="flex flex-col gap-2">
                <BtnPrimary onClick={handleRetry}>Retry</BtnPrimary>
                {savedCity && (
                  <BtnSecondary onClick={handleCancelPreserveCity}>
                    Keep previous city ({savedCity.cityName})
                  </BtnSecondary>
                )}
              </div>
            </div>
          )}

          {isSkeleton && (
            <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading sample cities">
              <div className="grid grid-cols-2 gap-2.5">
                {[0, 1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className={staticMode ? 'h-[46px] rounded-[12px] bg-[#E2E8F0]' : 'hms-skeleton h-[46px]'} />
                ))}
              </div>
              <div className="flex flex-col gap-2 pt-1">
                {[0, 1, 2, 3].map((n) => (
                  <div key={n} className={staticMode ? 'h-[48px] rounded-[12px] bg-[#EDF2F7]' : 'hms-skeleton h-[48px]'} />
                ))}
              </div>
            </div>
          )}

          {/* C03-D Suggested City Confirmation Card */}
          {!isSkeleton && !isError && activeSuggestion && !trimmed && (
            <section
              aria-label="Suggested city"
              className="flex flex-col gap-3 rounded-[16px] border-[1.5px] border-[#04BB49] bg-[#E8F8EE] p-3.5"
            >
              <div className="flex items-start gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#027A30] shadow-xs">
                  <MapPin size={18} strokeWidth={2.1} aria-hidden="true" />
                </div>
                <div className="flex flex-1 flex-col gap-0.5">
                  <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.04em] text-[#027A30]">
                    Suggested city (Simulated GPS)
                  </span>
                  <strong className="font-display text-[17px] font-bold leading-5 text-[#090A0F]">
                    {activeSuggestion.name}
                  </strong>
                  <span className="text-[12.5px] text-[#475569]">{activeSuggestion.state}</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <BtnPrimary onClick={() => handleSelectCity(activeSuggestion)}>Confirm City</BtnPrimary>
                <BtnSecondary fullWidth={false} className="shrink-0 px-4" onClick={handleChangeSuggested}>
                  Change
                </BtnSecondary>
              </div>
            </section>
          )}

          {/* Empty state */}
          {showEmpty && (
            <section className="flex flex-1 flex-col items-center justify-center gap-3 rounded-[16px] border border-[#E2E8F0] bg-[#F4F6F9] px-5 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] text-[#475569]">
                <Search size={22} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-display m-0 text-[18px] font-bold text-[#090A0F]">No cities found</h2>
                <p className="m-0 max-w-[240px] text-[13px] leading-[19px] text-[#475569]">
                  No sample cities match “{query.trim()}”. Try Chennai, Madurai, or Bengaluru.
                </p>
              </div>
              <BtnSecondary fullWidth={false} className="px-5" onClick={() => setQuery('')}>
                Clear search
              </BtnSecondary>
            </section>
          )}

          {/* Popular 2-col chip grid (when not searching) */}
          {!isSkeleton && !isError && !showEmpty && !trimmed && (
            <section aria-label="Popular sample cities" className="flex flex-col gap-2">
              <h2 className="font-mono-tabular m-0 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
                Popular Cities (Sample)
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {popularCities.map((city) => {
                  const isSaved = savedCity?.cityId === city.id || (isSelectedSuggested && activeSuggestion?.id === city.id);
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => handleSelectCity(city)}
                      aria-pressed={isSaved}
                      className={`inline-flex min-h-[46px] cursor-pointer items-center justify-between gap-2 rounded-[12px] border px-3 text-left text-[14px] font-semibold transition-colors ${
                        isSaved
                          ? 'border-[#04BB49] bg-[#E8F8EE] text-[#090A0F]'
                          : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#090A0F] hover:border-[#94A3B8] hover:bg-[#F4F6F9]'
                      }`}
                    >
                      <span className="truncate">{city.name}</span>
                      {isSaved && <Check size={16} strokeWidth={2.4} className="shrink-0 text-[#027A30]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* All / Filtered sample cities list */}
          {!isSkeleton && !isError && !showEmpty && (
            <section aria-label={trimmed ? 'Search results' : 'All sample cities'} className="flex flex-col gap-2">
              <h2 className="font-mono-tabular m-0 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
                {trimmed ? `Results (${filteredCities.length})` : `All Sample Cities (${filteredCities.length})`}
              </h2>
              <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-[#FFFFFF]">
                {filteredCities.map((city, idx) => {
                  const isSaved = savedCity?.cityId === city.id;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => handleSelectCity(city)}
                      aria-pressed={isSaved}
                      className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                        idx > 0 ? 'border-t border-[#E2E8F0]' : ''
                      } ${isSaved ? 'bg-[#E8F8EE]' : 'bg-[#FFFFFF] hover:bg-[#F4F6F9]'}`}
                    >
                      <span className="flex flex-col">
                        <span className="text-[14px] font-semibold leading-5 text-[#090A0F]">{city.name}</span>
                        <span className="text-[12px] leading-4 text-[#475569]">{city.state}</span>
                      </span>
                      {isSaved && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#04BB49] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-semibold text-[#027A30]">
                          <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                          Saved
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>

      <footer className="hms-safe-footer flex flex-col gap-2 px-5 pt-2">
        <p className="font-mono-tabular m-0 text-center text-[11px] leading-[15px] text-[#64748B]">
          {savedCity && !isError
            ? `Cancel keeps ${savedCity.cityName} · Mock city storage only`
            : 'No GPS data transmitted · Mock city storage only'}
        </p>
      </footer>
    </ScreenFrame>
  );
};
