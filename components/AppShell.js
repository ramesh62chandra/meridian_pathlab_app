// Component: components/AppShell.js
// App Shell (Sidebar + Topbar + Main Content)
  function renderShell(mainHtml) {
    const role = ROLES[state.currentRole];
    let navItems = [];
    if (state.currentRole === 'DOCTOR') {
      navItems = [
        { id: 'doctor-portal', label: 'Doctor Onboarding Profile', icon: 'stethoscope' },
        { id: 'audit', label: 'Audit History', icon: 'shield-check' }
      ];
    } else if (state.currentRole === 'PATIENT') {
      navItems = [
        { id: 'patient-portal', label: 'My Patient Portal', icon: 'heart-pulse' }
      ];
    } else if (state.currentRole === 'ADMIN') {
      navItems = [
        { id: 'admin-doctors', label: 'Doctor Approvals', icon: 'user-check' },
        { id: 'billing', label: 'Billing & Invoices', icon: 'receipt' },
        { id: 'test-reports', label: 'Test Reports & Time', icon: 'file-bar-chart-2' },
        { id: 'audit', label: 'Audit History', icon: 'shield-check' }
      ];
    } else {
      navItems = [
        { id: 'dashboard', label: `${role.label} Dashboard`, icon: 'layout-dashboard' },
        { id: 'patients', label: state.currentRole === 'PATHOLOGIST' ? 'Eligible Review Queue' : `${role.department} Patient List`, icon: 'users' }
      ];
      if (state.currentRole === 'RECEPTIONIST') {
        navItems.push({ id: 'book', label: 'New Appointment', icon: 'calendar-plus' });
        navItems.push({ id: 'reminders', label: 'Reminders & Calendar', icon: 'phone-call' });
        navItems.push({ id: 'billing', label: 'Billing & Invoices', icon: 'receipt' });
      }
      navItems.push({ id: 'test-reports', label: 'Test Reports & Time', icon: 'file-bar-chart-2' });
      navItems.push({ id: 'audit', label: 'Audit History', icon: 'shield-check' });
    }
    navItems.push({ id: 'account', label: 'My Account', icon: 'user-cog' });
    navItems.push({ id: 'terms', label: 'Terms & Conditions', icon: 'scroll-text' });

    const navHtml = navItems.map(item => {
      const active = state.currentView === item.id || (item.id === 'patients' && ['detail', 'review', 'pdf'].includes(state.currentView));
      return `
        <button data-action="nav" data-view="${item.id}" class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${active ? 'bg-orange-600 text-white shadow-sm' : 'text-stone-600 hover:bg-orange-50 hover:text-orange-700'}">
          <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
          <span class="truncate">${escapeHtml(item.label)}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="min-h-screen flex bg-[#FFFBF7]">
        <!-- Desktop Sidebar (Orange Health–inspired airy white navigation) -->
        <aside class="hidden lg:flex lg:flex-col lg:w-64 bg-white text-stone-800 shrink-0 border-r border-orange-100 no-print">
          <div class="h-16 px-5 flex items-center gap-2.5 border-b border-orange-100">
            <div class="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center text-white shrink-0 shadow-sm">
              <i data-lucide="microscope" class="w-4 h-4"></i>
            </div>
            <div class="min-w-0">
              <div class="font-display font-extrabold text-sm text-stone-900 truncate">Meridian PathLab</div>
              <div class="text-[11px] text-orange-600 font-medium truncate">NABL • 6-Hr Smart Reports</div>
            </div>
          </div>

          <div class="p-3 flex-1 space-y-1">
            <div class="px-3 pt-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Workspace</div>
            ${navHtml}

            <div class="px-3 pt-6 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Quick Switch Role</div>
            <div class="space-y-1">
              ${Object.values(ROLES).map(r => `
                <button data-action="login" data-role="${r.id}" class="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${r.id === state.currentRole ? 'bg-orange-50 text-orange-800 font-semibold border border-orange-200' : 'text-stone-500 hover:bg-stone-100 hover:text-stone-800'}">
                  <span class="w-2 h-2 rounded-full ${r.accent}"></span>
                  <span class="truncate">${escapeHtml(r.label)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="p-4 border-t border-orange-100 bg-orange-50/40">
            <button data-action="nav" data-view="account" title="Open My Account to edit your profile details" class="w-full text-left flex items-center gap-3 mb-3 p-1.5 -mx-1.5 rounded-xl hover:bg-orange-100/70 transition-colors">
              <div class="w-9 h-9 rounded-full ${role.accent} text-white text-xs font-semibold flex items-center justify-center shrink-0">${role.avatar}</div>
              <div class="min-w-0">
                <div class="text-xs font-bold text-stone-900 truncate">${escapeHtml(role.userName)}</div>
                <div class="text-[11px] text-stone-500 truncate">${escapeHtml(role.label)} • Edit Account</div>
              </div>
            </button>
            <button data-action="logout" class="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-orange-200 text-stone-700 hover:bg-orange-50 hover:text-orange-700 transition-colors">
              <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Sign Out
            </button>
          </div>
        </aside>

        <!-- Mobile Drawer -->
        ${state.mobileMenuOpen ? `
          <div class="fixed inset-0 z-40 lg:hidden flex">
            <div data-action="toggle-mobile-menu" class="fixed inset-0 bg-slate-900/60"></div>
            <div class="relative w-64 max-w-[80vw] bg-slate-900 text-white flex flex-col h-full z-50 p-4">
              <div class="flex items-center justify-between pb-4 border-b border-slate-800">
                <span class="font-bold text-sm">Meridian PathLab</span>
                <button data-action="toggle-mobile-menu" class="text-slate-400 hover:text-white text-lg">&times;</button>
              </div>
              <div class="py-3 space-y-1 flex-1">${navHtml}</div>
              <div class="pt-3 border-t border-slate-800 space-y-1">
                <div class="text-[10px] uppercase text-slate-500 px-2 pb-1">Switch Role</div>
                ${Object.values(ROLES).map(r => `<button data-action="login" data-role="${r.id}" class="w-full text-left px-3 py-1.5 rounded text-xs ${r.id === state.currentRole ? 'bg-slate-800 text-teal-300' : 'text-slate-400'}">${escapeHtml(r.label)}</button>`).join('')}
              </div>
            </div>
          </div>
        ` : ''}

        <!-- Main Column -->
        <div class="flex-1 flex flex-col min-w-0">
          <header class="h-16 bg-white/95 backdrop-blur border-b border-orange-100 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 no-print">
            <div class="flex items-center gap-3 min-w-0">
              <button data-action="toggle-mobile-menu" class="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-sm sm:text-base font-semibold text-slate-900 truncate">${escapeHtml(getHeaderTitle())}</span>
                  <span class="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${role.badge}">${escapeHtml(role.label)}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2 sm:gap-3 shrink-0 relative">
              <button data-action="open-supabase-modal" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${supabaseBridge.connected ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100' : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'}" title="Connect or sync your lab data with the cloud database so changes stay saved across devices.">
                <span class="w-2 h-2 rounded-full ${supabaseBridge.connected ? 'bg-emerald-500' : 'bg-amber-400'}"></span>
                <span class="hidden md:inline">${supabaseBridge.connected ? 'Supabase Connected' : 'Connect Supabase'}</span>
              </button>
              ${(() => {
                const notifs = getRoleNotifications(state.currentRole);
                return `
                  <div class="relative">
                    <button data-action="toggle-notifs" class="relative p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700" aria-label="Notifications" title="View pending tasks and alerts for your role. Clicking an alert marks it Done.">
                      <i data-lucide="bell" class="w-4 h-4"></i>
                      ${notifs.length > 0 ? `<span class="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">${notifs.length}</span>` : ''}
                    </button>
                    ${state.notifPanelOpen ? `
                      <div class="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden fade-in">
                        <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                          <span class="text-xs font-bold text-slate-800">${escapeHtml(role.label)} Alerts (${notifs.length})</span>
                          <div class="flex items-center gap-2">
                            ${notifs.length > 0 ? `<button data-action="mark-all-notifs-done" class="text-[11px] font-semibold text-teal-700 hover:underline">Mark All Done</button>` : ''}
                            <button data-action="toggle-notifs" class="text-slate-400 hover:text-slate-700 text-sm">&times;</button>
                          </div>
                        </div>
                        <div class="max-h-72 overflow-y-auto divide-y divide-slate-100">
                          ${notifs.length === 0 ? `<div class="p-4 text-center text-xs text-slate-400">All caught up — no unread notifications.</div>` : notifs.map(n => `
                            <div class="flex items-start justify-between gap-2 px-4 py-2.5 hover:bg-slate-50 transition-colors">
                              <button data-action="open-notif" data-notif-id="${escapeHtml(n.id)}" data-view="${n.view}" data-apt="${n.aptId || ''}" class="flex-1 text-left min-w-0">
                                <div class="text-xs font-semibold text-slate-900">${escapeHtml(n.title)}</div>
                                <div class="text-[11px] text-slate-500 mt-0.5 truncate">${escapeHtml(n.sub)}</div>
                              </button>
                              <button data-action="mark-notif-done" data-notif-id="${escapeHtml(n.id)}" title="Mark Done & Remove" class="shrink-0 px-2 py-1 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100">Done ✓</button>
                            </div>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                `;
              })()}
              <select id="top-role-switcher" aria-label="Switch Role" class="text-xs font-medium bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500">
                ${Object.values(ROLES).map(r => `<option value="${r.id}" ${r.id === state.currentRole ? 'selected' : ''}>Role: ${escapeHtml(r.label)}</option>`).join('')}
              </select>
              ${state.currentRole === 'RECEPTIONIST' ? `
                <button data-action="nav" data-view="book" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 shadow-sm">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i> <span class="hidden sm:inline">Book Appointment</span>
                </button>
              ` : ''}
            </div>
          </header>

          <main class="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
            ${mainHtml}
          </main>
        </div>
      </div>
    `;
  }

  function getHeaderTitle() {
    if (state.currentView === 'dashboard') return `${ROLES[state.currentRole].label} Dashboard`;
    if (state.currentView === 'patients') return state.currentRole === 'PATHOLOGIST' ? 'Pathologist Eligible Review Queue' : `${ROLES[state.currentRole].department} Patient Worklist`;
    if (state.currentView === 'detail') return `Appointment Details • ${state.selectedAppointmentId || ''}`;
    if (state.currentView === 'review') return `Consolidated Pathologist Review • ${state.selectedAppointmentId || ''}`;
    if (state.currentView === 'pdf') return `Consolidated Final Report • ${state.selectedAppointmentId || ''}`;
    if (state.currentView === 'patient-portal') return 'Patient Self-Service Portal • Reports & 30-Min Booking';
    if (state.currentView === 'doctor-portal') return 'Doctor Onboarding & Credentialing Portal';
    if (state.currentView === 'admin-doctors') return 'Admin Console • Doctor Onboarding Approvals';
    if (state.currentView === 'test-reports') return 'Individual Test Reports & Completion Time';
    if (state.currentView === 'account') return 'My Account & Profile Settings';
    if (state.currentView === 'terms') return `${ROLES[state.currentRole]?.label || ''} Terms & Conditions`;
    if (state.currentView === 'audit') return 'System Audit History';
    if (state.currentView === 'book') return 'Register Patient & Book Appointment';
    if (state.currentView === 'reminders') return 'Appointment Reminder Calls & Calendar';
    if (state.currentView === 'billing') return 'Billing & Patient Invoices';
    return 'Meridian PathLab';
  }
