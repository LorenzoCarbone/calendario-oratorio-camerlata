import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  CalendarCheck2,
  CalendarDays,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Church,
  Download,
  Filter,
  HelpCircle,
  LayoutGrid,
  Lock,
  LogOut,
  Plus,
  Search,
  Settings2,
  Share2,
  X,
} from 'lucide-react';
import { BookingDetailModal } from './components/BookingDetailModal';
import { BookingForm, BookingFormInitial } from './components/BookingForm';
import { DayTimelineView } from './components/DayTimelineView';
import { LanguageSelector } from './components/LanguageSelector';
import { LiveStatusStrip } from './components/LiveStatusStrip';
import { ManagementView } from './components/ManagementView';
import { MonthView } from './components/MonthView';
import { OnboardingModal } from './components/OnboardingModal';
import { OperatorLoginModal } from './components/OperatorLoginModal';
import { WeekView } from './components/WeekView';
import { SPACES } from './constants/spaces';
import { createSeedBookings, DEFAULT_GROUPS } from './data/seedData';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './i18n/translations';
import { TUTORIAL_TRANSLATIONS } from './i18n/tutorialTranslations';
import {
  Booking,
  BookingOccurrence,
  CalendarViewMode,
  GroupDef,
  Language,
  SpaceId,
  SupabaseConfig,
} from './types';
import {
  addDays,
  addMonths,
  formatISODate,
  formatLongDate,
  formatMonthYear,
  getWeekDays,
  parseISODate,
} from './utils/dateUtils';
import {
  getStoredOperatorName,
  getStoredOperatorPin,
  getStoredSupabaseConfig,
  loadAppData,
  saveAppData,
  setStoredOperatorName,
  setStoredOperatorPin,
  setStoredSupabaseConfig,
} from './utils/storage';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

const ONBOARDED_KEY = 'oratorio_camerlata_onboarded_v1';
const LANG_KEY = 'oratorio_camerlata_lang_v1';
const OPERATOR_SESSION_KEY = 'oratorio_camerlata_is_operator_v1';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY) as Language | null;
      if (saved && LANGUAGE_OPTIONS.some((o) => o.code === saved)) return saved;
    } catch {
      // ignore
    }
    return 'it';
  });
  const [onboardingMode, setOnboardingMode] = useState<'none' | 'first-visit' | 'manual'>(() => {
    try {
      return localStorage.getItem(ONBOARDED_KEY) ? 'none' : 'first-visit';
    } catch {
      return 'none';
    }
  });
  const [viewMode, setViewMode] = useState<CalendarViewMode>('day');
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());

  const [groups, setGroups] = useState<GroupDef[]>(DEFAULT_GROUPS);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [isOperator, setIsOperator] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OPERATOR_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [operatorName, setOperatorName] = useState<string>(() => getStoredOperatorName());
  const [operatorPin, setOperatorPin] = useState<string>(() => getStoredOperatorPin());
  const [showOperatorLogin, setShowOperatorLogin] = useState(false);
  const [supabaseConfig, setSupabaseConfig] = useState<SupabaseConfig | null>(() =>
    getStoredSupabaseConfig()
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [spaceFilter, setSpaceFilter] = useState<SpaceId | 'all'>('all');
  const [groupFilter, setGroupFilter] = useState<string>('all');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [detailOccurrence, setDetailOccurrence] = useState<BookingOccurrence | null>(null);
  const [formModalInitial, setFormModalInitial] = useState<BookingFormInitial | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number; time: number; blocked: boolean } | null>(null);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [slideAnim, setSlideAnim] = useState<{ key: number; dir: 'next' | 'prev' | 'none' }>({
    key: 0,
    dir: 'none',
  });

  const t = TRANSLATIONS[lang];
  const tt = TUTORIAL_TRANSLATIONS[lang];
  const currentLangOpt = LANGUAGE_OPTIONS.find((o) => o.code === lang) ?? LANGUAGE_OPTIONS[0];

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem(LANG_KEY, newLang);
    } catch {
      // ignore
    }
  };

  const handleFinishOnboarding = () => {
    setOnboardingMode('none');
    try {
      localStorage.setItem(ONBOARDED_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.appTitle,
          text: `${t.appTitle} — ${t.appSubtitle}`,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setToastMsg(t.actions.linkCopied);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = currentLangOpt.dir;
  }, [lang, currentLangOpt.dir]);

  useEffect(() => {
    loadAppData().then((data) => {
      setGroups(data.groups);
      setBookings(data.bookings);
      if (data.operatorPin) setOperatorPin(data.operatorPin);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveAppData({ groups, bookings, operatorPin });
  }, [groups, bookings, operatorPin, loaded]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const groupMap = useMemo(() => new Map(groups.map((g) => [g.id, g])), [groups]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (spaceFilter !== 'all' && !b.spaceIds.includes(spaceFilter)) return false;
      if (groupFilter !== 'all' && b.groupId !== groupFilter) return false;
      if (q) {
        const grpName = groupMap.get(b.groupId)?.name.toLowerCase() ?? '';
        const match =
          b.title.toLowerCase().includes(q) ||
          grpName.includes(q) ||
          (b.contactName ?? '').toLowerCase().includes(q) ||
          (b.notes ?? '').toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [bookings, spaceFilter, groupFilter, searchQuery, groupMap]);

  const selectedDateIso = formatISODate(selectedDate);
  const isOnToday = viewMode === 'day' && selectedDateIso === formatISODate(new Date());
  const hasActiveFilters = Boolean(searchQuery || spaceFilter !== 'all' || groupFilter !== 'all');

  const handleNavigate = (dir: -1 | 1) => {
    const isRtl = currentLangOpt.dir === 'rtl';
    const visualDir = isRtl ? (dir === 1 ? 'prev' : 'next') : dir === 1 ? 'next' : 'prev';
    setSlideAnim((prev) => ({ key: prev.key + 1, dir: visualDir }));
    if (viewMode === 'day') {
      setSelectedDate((d) => addDays(d, dir));
    } else if (viewMode === 'week') {
      setSelectedDate((d) => addDays(d, dir * 7));
    } else if (viewMode === 'month') {
      setSelectedDate((d) => addMonths(d, dir));
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (viewMode === 'manage' || onboardingMode !== 'none' || detailOccurrence || formModalInitial || showOperatorLogin) {
      swipeStartRef.current = null;
      return;
    }
    if (e.touches.length !== 1) {
      swipeStartRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    const isBlocked = Boolean(
      target?.closest('input, select, textarea, .timeline-scroll')
    );
    const touch = e.touches[0];
    swipeStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
      blocked: isBlocked,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    if (!start || start.blocked || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    // Only show subtle horizontal drag feedback when clearly swiping horizontally
    if (absX > 18 && absX > absY * 1.6) {
      const clamped = Math.max(-42, Math.min(42, dx * 0.35));
      setDragOffsetX(clamped);
    } else if (absY > 20) {
      setDragOffsetX(0);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    setDragOffsetX(0);
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || start.blocked || e.changedTouches.length !== 1) return;

    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const dt = Date.now() - start.time;

    // Boomer-friendly calibration: require clear, intentional horizontal swipe
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    if (dt > 600 || absX < 75 || absY > 55 || absX < absY * 1.8) {
      return;
    }

    const isRtl = currentLangOpt.dir === 'rtl';
    const goNext = isRtl ? dx > 0 : dx < 0;
    handleNavigate(goNext ? 1 : -1);
  };

  const handleGoToToday = () => {
    setSelectedDate(new Date());
    setViewMode('day');
  };

  const handleSaveBooking = (item: Booking, isEdit: boolean) => {
    if (isEdit) {
      setBookings((prev) => prev.map((b) => (b.id === item.id ? item : b)));
    } else {
      setBookings((prev) => [...prev, item]);
    }
    setFormModalInitial(null);
    setToastMsg(t.manage.savedToast);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    setDetailOccurrence(null);
    setToastMsg(t.manage.deletedToast);
  };

  const handleQuickSlotClick = (spaceId: SpaceId, startHour: number) => {
    if (!isOperator) return;
    const start = `${String(startHour).padStart(2, '0')}:00`;
    const end = `${String(Math.min(23, startHour + 2)).padStart(2, '0')}:00`;
    setFormModalInitial({
      date: selectedDateIso,
      startTime: start,
      endTime: end,
      spaceIds: [spaceId],
    });
  };

  const handleExportJson = () => {
    const payload = JSON.stringify({ groups, bookings, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oratorio-camerlata-${formatISODate(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed.groups) && Array.isArray(parsed.bookings)) {
        setGroups(parsed.groups);
        setBookings(parsed.bookings);
        setToastMsg(t.manage.importedToast);
      } else {
        setToastMsg(t.manage.importErrorToast);
      }
    } catch {
      setToastMsg(t.manage.importErrorToast);
    }
  };

  const handleResetDemo = () => {
    setGroups(DEFAULT_GROUPS);
    setBookings(createSeedBookings());
    setToastMsg(t.manage.savedToast);
  };

  const handleUpdatePin = (newPin: string) => {
    setOperatorPin(newPin);
    setStoredOperatorPin(newPin);
    setToastMsg(t.operator.pinSavedToast);
  };

  const handleSaveSupabase = async (cfg: SupabaseConfig | null) => {
    setStoredSupabaseConfig(cfg);
    setSupabaseConfig(cfg);
    if (cfg) {
      const data = await loadAppData();
      setGroups(data.groups);
      setBookings(data.bookings);
      setToastMsg(t.manage.supabaseConnected);
    }
  };

  const renderDateHeading = () => {
    if (viewMode === 'day') {
      return formatLongDate(selectedDateIso, lang);
    }
    if (viewMode === 'week') {
      const days = getWeekDays(selectedDate);
      const first = days[0];
      const last = days[6];
      const fmt = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}`;
      return `${fmt(first)} – ${fmt(last)} · ${formatMonthYear(selectedDate, lang)}`;
    }
    return formatMonthYear(selectedDate, lang);
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-block">
            <div className="brand-emblem">
              <Church size={22} strokeWidth={2.2} />
            </div>
            <div>
              <h1 className="brand-title">{t.appTitle}</h1>
              <div className="brand-subtitle-row">
                <span className="brand-subtitle">{t.appSubtitle}</span>
              </div>
            </div>
          </div>

          <div className="header-controls">
            <nav className="nav-tabs desktop-nav-tabs" data-tour="views" aria-label="Views">
              <button
                type="button"
                className={`nav-tab ${viewMode === 'day' ? 'active' : ''}`}
                onClick={() => setViewMode('day')}
              >
                <CalendarDays size={15} />
                {t.nav.day}
              </button>
              <button
                type="button"
                className={`nav-tab ${viewMode === 'week' ? 'active' : ''}`}
                onClick={() => setViewMode('week')}
              >
                <CalendarRange size={15} />
                {t.nav.week}
              </button>
              <button
                type="button"
                className={`nav-tab ${viewMode === 'month' ? 'active' : ''}`}
                onClick={() => setViewMode('month')}
              >
                <LayoutGrid size={15} />
                {t.nav.month}
              </button>
              {isOperator && (
                <button
                  type="button"
                  className={`nav-tab ${viewMode === 'manage' ? 'active' : ''}`}
                  onClick={() => setViewMode('manage')}
                >
                  <Settings2 size={15} />
                  {t.nav.manage}
                </button>
              )}
            </nav>

            <div data-tour="lang-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <LanguageSelector lang={lang} onChange={handleLanguageChange} />

              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setViewMode('day');
                  setOnboardingMode('manual');
                }}
                title={tt.helpButton}
              >
                <HelpCircle size={15} />
                <span>{tt.helpButton}</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={handleShare}
                title={t.actions.share}
              >
                <Share2 size={15} />
                <span>{t.actions.share}</span>
              </button>
            </div>

            {installPrompt && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => installPrompt.prompt()}
              >
                <Download size={15} />
                {t.actions.installApp}
              </button>
            )}

            {!isOperator ? (
              <button
                type="button"
                className="btn-secondary"
                data-tour="operator-btn"
                onClick={() => setShowOperatorLogin(true)}
              >
                <Lock size={14} />
                {t.actions.operatorLogin}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    setFormModalInitial({
                      date: selectedDateIso,
                      startTime: '16:00',
                      endTime: '18:00',
                      spaceIds: spaceFilter !== 'all' ? [spaceFilter] : ['salone-grande'],
                    })
                  }
                >
                  <Plus size={16} />
                  {t.actions.newBooking}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    setIsOperator(false);
                    try {
                      localStorage.removeItem(OPERATOR_SESSION_KEY);
                    } catch {
                      // ignore
                    }
                    if (viewMode === 'manage') setViewMode('day');
                  }}
                  title={t.actions.operatorLogout}
                >
                  <LogOut size={15} />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main
        className={`main-container ${viewMode === 'day' ? 'day-view-active' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => setDragOffsetX(0)}
      >
        {viewMode !== 'manage' && (
          <>
            <LiveStatusStrip
              t={t}
              lang={lang}
              viewMode={viewMode}
              selectedDateIso={selectedDateIso}
              bookings={bookings}
              groups={groups}
              selectedSpaceFilter={spaceFilter}
              onSelectSpaceFilter={setSpaceFilter}
            />

            <div className="calendar-toolbar">
              <div className="date-nav-group" data-tour="today-btn">
                <div className="date-nav-arrows">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => handleNavigate(-1)}
                    aria-label="Previous"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => handleNavigate(1)}
                    aria-label="Next"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn-today ${isOnToday ? 'is-on-today' : ''}`}
                  onClick={handleGoToToday}
                >
                  <CalendarCheck2 size={15} />
                  {isOnToday ? t.actions.today : t.actions.goToToday}
                </button>

                <label className="date-picker-trigger" title={t.form.date}>
                  <Calendar size={16} color="var(--terracotta)" />
                  <h2 className="current-date-heading" style={{ fontSize: '1.08rem' }}>
                    {renderDateHeading()}
                  </h2>
                  {viewMode === 'month' ? (
                    <input
                      type="month"
                      className="date-picker-hidden-input"
                      value={selectedDateIso.slice(0, 7)}
                      onChange={(e) => {
                        if (e.target.value) {
                          setSelectedDate(parseISODate(`${e.target.value}-01`));
                        }
                      }}
                      aria-label={t.nav.month}
                    />
                  ) : (
                    <input
                      type="date"
                      className="date-picker-hidden-input"
                      value={selectedDateIso}
                      onChange={(e) => {
                        if (e.target.value) {
                          setSelectedDate(parseISODate(e.target.value));
                        }
                      }}
                      aria-label={t.form.date}
                    />
                  )}
                </label>

                {viewMode !== 'day' && (
                  <button
                    type="button"
                    className={`btn-secondary mobile-filter-toggle ${hasActiveFilters ? 'selected' : ''}`}
                    onClick={() => setMobileFiltersOpen((o) => !o)}
                  >
                    <Filter size={14} />
                    <span>{t.filters.title}</span>
                  </button>
                )}
              </div>

              <div
                className={`filter-bar ${!mobileFiltersOpen ? 'mobile-collapsed' : ''}`}
                data-tour="filters"
              >
                <div className="search-input-wrap">
                  <Search size={15} />
                  <input
                    type="text"
                    className="input-pill"
                    placeholder={t.filters.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <select
                  className="select-pill"
                  value={spaceFilter}
                  onChange={(e) => setSpaceFilter(e.target.value as SpaceId | 'all')}
                >
                  <option value="all">{t.filters.allSpaces}</option>
                  {SPACES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t.spaces[s.id].name}
                    </option>
                  ))}
                </select>

                <select
                  className="select-pill"
                  value={groupFilter}
                  onChange={(e) => setGroupFilter(e.target.value)}
                >
                  <option value="all">{t.filters.allGroups}</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>

                {(searchQuery || spaceFilter !== 'all' || groupFilter !== 'all') && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      setSearchQuery('');
                      setSpaceFilter('all');
                      setGroupFilter('all');
                    }}
                  >
                    {t.actions.clearFilters}
                  </button>
                )}
              </div>
            </div>
          </>
        )}

        {viewMode !== 'manage' && (
          <div
            key={slideAnim.key}
            className={`calendar-slide-stage ${
              slideAnim.dir === 'next'
                ? 'slide-from-right'
                : slideAnim.dir === 'prev'
                ? 'slide-from-left'
                : ''
            }`}
            style={
              dragOffsetX !== 0
                ? { transform: `translateX(${dragOffsetX}px)`, transition: 'none' }
                : undefined
            }
          >
            {viewMode === 'day' && (
              <DayTimelineView
                t={t}
                dateIso={selectedDateIso}
                bookings={filteredBookings}
                groups={groups}
                selectedSpaceFilter={spaceFilter}
                isOperator={isOperator}
                onSelectBooking={setDetailOccurrence}
                onQuickSlotClick={handleQuickSlotClick}
              />
            )}

            {viewMode === 'week' && (
              <WeekView
                t={t}
                lang={lang}
                anchorDate={selectedDate}
                bookings={filteredBookings}
                groups={groups}
                onSelectDay={(iso) => {
                  setSelectedDate(parseISODate(iso));
                  setViewMode('day');
                }}
                onSelectBooking={setDetailOccurrence}
              />
            )}

            {viewMode === 'month' && (
              <MonthView
                t={t}
                lang={lang}
                anchorDate={selectedDate}
                bookings={filteredBookings}
                groups={groups}
                onSelectDay={(iso) => {
                  setSelectedDate(parseISODate(iso));
                  setViewMode('day');
                }}
                onSelectBooking={setDetailOccurrence}
              />
            )}
          </div>
        )}

        {viewMode === 'manage' && isOperator && (
          <ManagementView
            t={t}
            lang={lang}
            bookings={bookings}
            groups={groups}
            operatorPin={operatorPin}
            supabaseConfig={supabaseConfig}
            onUpdatePin={handleUpdatePin}
            onSaveSupabase={handleSaveSupabase}
            onDeleteBooking={handleDeleteBooking}
            onEditBookingModal={(b) => setFormModalInitial(b)}
            onAddGroup={(g) => setGroups((prev) => [...prev, g])}
            onDeleteGroup={(id) => setGroups((prev) => prev.filter((g) => g.id !== id))}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" data-tour="views" aria-label="Mobile navigation">
        <button
          type="button"
          className={`mobile-bottom-btn ${viewMode === 'day' ? 'active' : ''}`}
          onClick={() => setViewMode('day')}
        >
          <CalendarDays size={18} />
          <span>{t.nav.day}</span>
        </button>
        <button
          type="button"
          className={`mobile-bottom-btn ${viewMode === 'week' ? 'active' : ''}`}
          onClick={() => setViewMode('week')}
        >
          <CalendarRange size={18} />
          <span>{t.nav.week}</span>
        </button>
        <button
          type="button"
          className={`mobile-bottom-btn ${viewMode === 'month' ? 'active' : ''}`}
          onClick={() => setViewMode('month')}
        >
          <LayoutGrid size={18} />
          <span>{t.nav.month}</span>
        </button>
        <button
          type="button"
          data-tour="operator-btn"
          className={`mobile-bottom-btn ${viewMode === 'manage' ? 'active' : ''}`}
          onClick={() => {
            if (isOperator) {
              setViewMode('manage');
            } else {
              setShowOperatorLogin(true);
            }
          }}
        >
          {isOperator ? <Settings2 size={18} /> : <Lock size={18} />}
          <span>{t.nav.manage}</span>
        </button>
      </nav>

      {detailOccurrence && (
        <BookingDetailModal
          t={t}
          lang={lang}
          booking={detailOccurrence}
          displayDate={detailOccurrence.occurrenceDate}
          group={groupMap.get(detailOccurrence.groupId)}
          isOperator={isOperator}
          onClose={() => setDetailOccurrence(null)}
          onEdit={(b) => {
            setDetailOccurrence(null);
            setFormModalInitial(b);
          }}
          onDelete={handleDeleteBooking}
        />
      )}

      {formModalInitial && isOperator && (
        <div className="modal-backdrop" onClick={() => setFormModalInitial(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                {formModalInitial.id ? t.form.editTitle : t.form.createTitle}
              </h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setFormModalInitial(null)}
                aria-label={t.actions.close}
              >
                <X size={20} />
              </button>
            </div>
            <BookingForm
              t={t}
              lang={lang}
              groups={groups}
              existingBookings={bookings}
              operatorName={operatorName}
              initial={formModalInitial}
              onAddGroup={(g) => setGroups((prev) => [...prev, g])}
              onSave={handleSaveBooking}
              onCancel={() => setFormModalInitial(null)}
            />
          </div>
        </div>
      )}

      {showOperatorLogin && (
        <OperatorLoginModal
          t={t}
          expectedPin={operatorPin}
          initialName={operatorName}
          onSuccess={(name) => {
            setOperatorName(name);
            setStoredOperatorName(name);
            setIsOperator(true);
            try {
              localStorage.setItem(OPERATOR_SESSION_KEY, '1');
            } catch {
              // ignore
            }
            setShowOperatorLogin(false);
          }}
          onClose={() => setShowOperatorLogin(false)}
        />
      )}

      {onboardingMode !== 'none' && (
        <OnboardingModal
          lang={lang}
          startAtLanguageStep={onboardingMode === 'first-visit'}
          onSelectLanguage={handleLanguageChange}
          onFinish={handleFinishOnboarding}
        />
      )}

      {toastMsg && <div className="toast-banner">{toastMsg}</div>}
    </div>
  );
}

export default App;
