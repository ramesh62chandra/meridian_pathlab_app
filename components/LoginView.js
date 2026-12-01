// Component: components/LoginView.js
  // UI-001: Unified Email & Password Sign In / Sign Up Portal (Orange Health–inspired warm UI)
  function renderLoginScreen() {
    const mode = state.authMode || 'login';
    const showDemo = Boolean(state.showDemoCreds);
    const demoList = state.userAccounts || [];

    return `
      <div class="min-h-screen bg-gradient-to-b from-orange-50/90 via-[#FFFBF7] to-white flex flex-col justify-between p-4 sm:p-8">
        <!-- Top Brand Bar -->
        <div class="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-orange-100">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center shadow-sm">
              <i data-lucide="microscope" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="font-display font-extrabold text-base text-stone-900 leading-tight">Meridian PathLab</div>
              <div class="text-[11px] text-stone-500">Bengaluru • Certified In-House Labs</div>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              <i data-lucide="zap" class="w-3.5 h-3.5"></i> Reports Within 6 Hours
            </span>
            <button data-action="open-supabase-modal" title="Connect or sync your lab data with your cloud database." class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-orange-200 hover:border-orange-400 text-stone-700 text-xs font-semibold shadow-sm transition-colors">
              <span class="w-2 h-2 rounded-full ${supabaseBridge.connected ? 'bg-emerald-500' : 'bg-orange-500'}"></span>
              <span>${supabaseBridge.connected ? 'Supabase Connected' : 'Connect Supabase'}</span>
            </button>
          </div>
        </div>

        <!-- Centered Split Auth Layout -->
        <div class="max-w-5xl w-full mx-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center fade-in">
          <!-- Left Brand & Trust Column -->
          <div class="lg:col-span-6 space-y-5">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-orange-800 text-xs font-semibold">
              <span>★ 4.8 Rated Diagnostic Platform</span>
              <span class="text-orange-300">•</span>
              <span>${escapeHtml(LAB_INFO.accreditation)}</span>
            </div>
            <h1 class="font-display text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
              Meridian PathLab Management System
            </h1>
            <p class="text-stone-600 text-sm sm:text-base leading-relaxed">
              Sign in with your email and password to access your personalized workspace—whether you are a Patient, Doctor, Receptionist, Clinician, Biopsy Technician, Pathologist, or Admin.
            </p>

            <div class="grid grid-cols-2 gap-3 pt-1 text-xs">
              <div class="bg-white rounded-xl border border-orange-100 p-3 flex items-center gap-2 text-stone-700 font-medium shadow-sm">
                <span class="w-2 h-2 rounded-full bg-orange-500 shrink-0"></span>
                <span>60-Min Home Visit ${infoTip('A trained collector visits the patient at home within 60 minutes of booking.')}</span>
              </div>
              <div class="bg-white rounded-xl border border-orange-100 p-3 flex items-center gap-2 text-stone-700 font-medium shadow-sm">
                <span class="w-2 h-2 rounded-full bg-emerald-600 shrink-0"></span>
                <span>Certified Labs ${infoTip('Every sample is tested in our accredited in-house labs with daily quality checks.')}</span>
              </div>
              <div class="bg-white rounded-xl border border-orange-100 p-3 flex items-center gap-2 text-stone-700 font-medium shadow-sm">
                <span class="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                <span>Doctor Verified ${infoTip('Reports are signed by a Pathologist and verified by the assigned Doctor before release.')}</span>
              </div>
              <div class="bg-white rounded-xl border border-orange-100 p-3 flex items-center gap-2 text-stone-700 font-medium shadow-sm">
                <span class="w-2 h-2 rounded-full bg-sky-600 shrink-0"></span>
                <span>WhatsApp &amp; Email ${infoTip('Patients receive secure report alerts once all pending dues are cleared.')}</span>
              </div>
            </div>
          </div>

          <!-- Right Sign In / Sign Up Card -->
          <div class="lg:col-span-6">
            <div class="bg-white rounded-2xl border border-orange-100 shadow-lg overflow-hidden">
              <!-- Mode Switcher Tabs -->
              <div class="grid grid-cols-2 bg-orange-50/60 border-b border-orange-100 p-1.5 gap-1.5">
                <button type="button" data-action="auth-mode" data-mode="login" class="py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'login' ? 'bg-white text-orange-700 shadow-sm border border-orange-200' : 'text-stone-600 hover:text-stone-900'}">Sign In</button>
                <button type="button" data-action="auth-mode" data-mode="signup" class="py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'signup' ? 'bg-white text-orange-700 shadow-sm border border-orange-200' : 'text-stone-600 hover:text-stone-900'}">Create Account</button>
              </div>

              <div class="p-6 space-y-4">
                <div id="auth-form-error" class="hidden p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium"></div>

                ${mode === 'login' ? `
                  <form id="auth-login-form" class="space-y-4">
                    <div>
                      <label class="block text-xs font-semibold text-stone-700 mb-1.5">Email Address</label>
                      <input id="login-email" name="email" type="email" required placeholder="you@meridianpathlab.in" class="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-stone-700 mb-1.5">Password</label>
                      <input id="login-password" name="password" type="password" required placeholder="Enter your password" class="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                    </div>
                    <button type="submit" class="w-full py-2.5 rounded-xl text-sm font-bold bg-teal-600 text-white hover:bg-teal-700 shadow-sm transition-colors">
                      Sign In to Workspace &rarr;
                    </button>
                  </form>

                  <!-- Collapsible Demo Credentials Helper -->
                  <div class="pt-3 border-t border-stone-100">
                    <button type="button" data-action="toggle-demo-creds" class="w-full flex items-center justify-between text-xs font-semibold text-stone-600 hover:text-orange-700">
                      <span>Need demo credentials to test a role? ${infoTip('Click any demo account below to auto-fill its email and password.')}</span>
                      <span>${showDemo ? 'Hide ▲' : 'Show ▼'}</span>
                    </button>
                    ${showDemo ? `
                      <div class="mt-2.5 space-y-1.5 max-h-52 overflow-y-auto pr-1">
                        ${demoList.map(acc => `
                          <button type="button" data-action="fill-demo-login" data-email="${escapeHtml(acc.email)}" data-password="${escapeHtml(acc.password)}" class="w-full text-left px-3 py-2 rounded-lg bg-stone-50 hover:bg-orange-50 border border-stone-200 hover:border-orange-200 flex items-center justify-between gap-2 text-xs transition-colors">
                            <div class="min-w-0">
                              <div class="font-semibold text-stone-900">${escapeHtml(ROLES[acc.role]?.label || acc.role)} <span class="font-normal text-stone-500">(${escapeHtml(acc.name)})</span></div>
                              <div class="font-mono text-[11px] text-stone-500 truncate">${escapeHtml(acc.email)} • ${escapeHtml(acc.password)}</div>
                            </div>
                            <span class="text-orange-700 font-semibold shrink-0">Fill &rarr;</span>
                          </button>
                        `).join('')}
                      </div>
                    ` : ''}
                  </div>
                ` : `
                  <form id="auth-signup-form" class="space-y-3.5">
                    <div>
                      <label class="block text-xs font-semibold text-stone-700 mb-1">Select Your Role ${infoTip('Choose Patient to book tests & view reports, Doctor to submit onboarding credentials, or a lab staff role.')}</label>
                      <select id="signup-role" name="role" class="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                        ${Object.values(ROLES).map(r => `<option value="${r.id}">${escapeHtml(r.label)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label class="block text-xs font-semibold text-stone-700 mb-1">Full Name *</label>
                        <input id="signup-name" name="name" type="text" required placeholder="e.g., Meera Nair" class="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                      </div>
                      <div>
                        <label class="block text-xs font-semibold text-stone-700 mb-1">Phone / WhatsApp *</label>
                        <input id="signup-phone" name="phone" type="text" required placeholder="+91 98450 00000" class="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                      </div>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-stone-700 mb-1">Email Address *</label>
                      <input id="signup-email" name="email" type="email" required placeholder="name@example.in" class="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-stone-700 mb-1">Create Password (min. 6 characters) *</label>
                      <input id="signup-password" name="password" type="password" required minlength="6" placeholder="Choose a strong password" class="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                    </div>
                    <button type="submit" class="w-full py-2.5 rounded-xl text-sm font-bold bg-teal-600 text-white hover:bg-teal-700 shadow-sm transition-colors">
                      Create Account &amp; Sign In &rarr;
                    </button>
                  </form>
                `}
              </div>
            </div>
          </div>
        </div>

        <div class="max-w-5xl w-full mx-auto pt-4 border-t border-orange-100 text-center text-xs text-stone-500">
          Meridian PathLab • Secure role-based sign-in for Patients, Doctors, and Laboratory Staff.
        </div>
      </div>
    `;
  }
