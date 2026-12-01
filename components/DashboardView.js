// Component: components/DashboardView.js
// UI-002, UI-007, UI-011: Role-Specific Dashboards
  function renderDashboard() {
    const role = state.currentRole;
    const authApts = getAuthorizedAppointments(role);
    let kpis = [];

    if (role === 'CLINICIAN') {
      const orders = authApts.flatMap(a => a.orders.filter(o => o.department === 'Clinical'));
      kpis = [
        { label: 'Assigned Appointments', value: authApts.length, icon: 'users', tone: 'text-slate-900', filter: 'ALL' },
        { label: 'Pending Tests', value: orders.filter(o => ['Pending', 'Assigned'].includes(o.status)).length, icon: 'clock', tone: 'text-slate-700', filter: 'ALL' },
        { label: 'Draft Reports', value: orders.filter(o => o.status === 'Draft').length, icon: 'file-edit', tone: 'text-amber-600', filter: 'ALL' },
        { label: 'Submitted Reports', value: orders.filter(o => ['Submitted', 'Resubmitted'].includes(o.status)).length, icon: 'send', tone: 'text-teal-600', filter: 'ALL' },
        { label: 'Correction Required', value: orders.filter(o => o.status === 'Correction Required').length, icon: 'alert-triangle', tone: 'text-rose-600', filter: 'Correction Required' },
        { label: 'Approved / Locked', value: orders.filter(o => ['Approved', 'Locked'].includes(o.status)).length, icon: 'check-circle-2', tone: 'text-emerald-600', filter: 'ALL' }
      ];
    } else if (role === 'BIOPSY') {
      const orders = authApts.flatMap(a => a.orders.filter(o => o.department === 'Biopsy'));
      kpis = [
        { label: 'Assigned Biopsy Cases', value: authApts.length, icon: 'users', tone: 'text-slate-900', filter: 'ALL' },
        { label: 'New / Pending Samples', value: orders.filter(o => ['Pending', 'Assigned'].includes(o.status)).length, icon: 'flask-conical', tone: 'text-indigo-600', filter: 'ALL' },
        { label: 'Draft Reports', value: orders.filter(o => o.status === 'Draft').length, icon: 'file-edit', tone: 'text-amber-600', filter: 'ALL' },
        { label: 'Submitted Reports', value: orders.filter(o => ['Submitted', 'Resubmitted'].includes(o.status)).length, icon: 'send', tone: 'text-teal-600', filter: 'ALL' },
        { label: 'Correction Required', value: orders.filter(o => o.status === 'Correction Required').length, icon: 'alert-triangle', tone: 'text-rose-600', filter: 'Correction Required' },
        { label: 'Completed Cases', value: orders.filter(o => ['Approved', 'Locked'].includes(o.status)).length, icon: 'check-circle-2', tone: 'text-emerald-600', filter: 'ALL' }
      ];
    } else if (role === 'PATHOLOGIST') {
      const statuses = authApts.map(a => deriveAppointmentStatus(a));
      kpis = [
        { label: 'Pending Review', value: statuses.filter(s => s === 'Ready for Pathologist Review').length, icon: 'inbox', tone: 'text-indigo-600', filter: 'Ready for Pathologist Review' },
        { label: 'Under Review', value: statuses.filter(s => s === 'Under Pathologist Review').length, icon: 'eye', tone: 'text-violet-600', filter: 'Under Pathologist Review' },
        { label: 'Correction Required', value: statuses.filter(s => s === 'Correction Required').length, icon: 'rotate-ccw', tone: 'text-rose-600', filter: 'Correction Required' },
        { label: 'Resubmitted', value: statuses.filter(s => s === 'Resubmitted for Review').length, icon: 'refresh-cw', tone: 'text-cyan-600', filter: 'Resubmitted for Review' },
        { label: 'Signed (Awaiting Release)', value: statuses.filter(s => s === 'Signed').length, icon: 'file-check', tone: 'text-emerald-600', filter: 'Signed' },
        { label: 'Released Reports', value: statuses.filter(s => s === 'Released').length, icon: 'send', tone: 'text-emerald-700', filter: 'Released' }
      ];
    } else {
      const statuses = authApts.map(a => deriveAppointmentStatus(a));
      kpis = [
        { label: 'Total Patients', value: state.patients.length, icon: 'users', tone: 'text-slate-900', filter: 'ALL' },
        { label: 'Total Appointments', value: authApts.length, icon: 'calendar', tone: 'text-sky-600', filter: 'ALL' },
        { label: 'In Department Processing', value: statuses.filter(s => ['Booked', 'Processing', 'Awaiting Reports'].includes(s)).length, icon: 'activity', tone: 'text-amber-600', filter: 'ALL' },
        { label: 'In Pathologist Review', value: statuses.filter(s => ['Ready for Pathologist Review', 'Under Pathologist Review', 'Resubmitted for Review', 'Correction Required'].includes(s)).length, icon: 'microscope', tone: 'text-indigo-600', filter: 'ALL' },
        { label: 'Signed (Ready to Release)', value: statuses.filter(s => s === 'Signed').length, icon: 'file-check', tone: 'text-emerald-600', filter: 'Signed' },
        { label: 'Released & Notified', value: statuses.filter(s => s === 'Released').length, icon: 'check-circle-2', tone: 'text-emerald-700', filter: 'Released' }
      ];
    }

    const heldBackCount = state.appointments.length - state.appointments.filter(a => isEligibleForPathologist(a)).length;

    return `
      <div class="space-y-6 fade-in">
        ${role === 'PATHOLOGIST' ? `
          <div class="bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-indigo-900">
            <div class="flex items-center gap-2">
              <i data-lucide="shield-alert" class="w-4 h-4 text-indigo-600 shrink-0"></i>
              <span><strong>Complete-Case Eligibility Gate Active:</strong> Only appointments where <em>every</em> ordered test report is submitted appear in your queue. (${heldBackCount} incomplete appointment currently held back in departments.)</span>
            </div>
            <button data-action="nav" data-view="patients" class="text-indigo-700 font-semibold hover:underline shrink-0">Open Review Queue &rarr;</button>
          </div>
        ` : ''}

        <!-- KPI Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          ${kpis.map(k => `
            <button data-action="kpi-filter" data-status="${escapeHtml(k.filter)}" class="text-left bg-white rounded-xl border border-slate-200 p-4 hover:border-teal-400 hover:shadow-sm transition-all">
              <div class="flex items-center justify-between text-slate-400 mb-2">
                <i data-lucide="${k.icon}" class="w-4 h-4"></i>
              </div>
              <div class="text-2xl font-bold tabular-nums ${k.tone}">${k.value}</div>
              <div class="text-xs text-slate-500 mt-1 leading-tight">${escapeHtml(k.label)}</div>
            </button>
          `).join('')}
        </div>

        <!-- Embedded Patient Worklist Table -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-base font-semibold text-slate-900">${role === 'PATHOLOGIST' ? 'Eligible Appointments Queue' : `${ROLES[role].department} Appointment Worklist`}</h2>
              <p class="text-xs text-slate-500 mt-0.5">One row per appointment — repeat visits by the same patient remain clearly distinguishable.</p>
            </div>
            <button data-action="nav" data-view="patients" class="text-xs font-semibold text-teal-700 hover:text-teal-800">View Full Search & Filters &rarr;</button>
          </div>
          ${renderAppointmentTable(authApts, true)}
        </div>
      </div>
    `;
  }
