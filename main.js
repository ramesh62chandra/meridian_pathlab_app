// Entry: App Router, Dynamic Listeners & Event Delegation
function render() {
    const app = document.getElementById('app');
    if (!state.currentRole) {
      app.innerHTML = renderLoginScreen();
    } else {
      let content = '';
      if (state.currentView === 'dashboard') content = renderDashboard();
      else if (state.currentView === 'patients') content = renderPatientsView();
      else if (state.currentView === 'detail') content = renderAppointmentDetail();
      else if (state.currentView === 'review') content = renderPathologistReview();
      else if (state.currentView === 'pdf') content = renderPdfViewer();
      else if (state.currentView === 'book') content = renderBookAppointment();
      else if (state.currentView === 'reminders') content = renderRemindersView();
      else if (state.currentView === 'billing') content = renderBillingView();
      else if (state.currentView === 'patient-portal') content = renderPatientPortalView();
      else if (state.currentView === 'doctor-portal') content = renderDoctorPortalView();
      else if (state.currentView === 'admin-doctors') content = renderAdminReviewView();
      else if (state.currentView === 'test-reports') content = renderTestReportsView();
      else if (state.currentView === 'account') content = renderAccountView();
      else if (state.currentView === 'terms') content = renderTermsView();
      else if (state.currentView === 'audit') content = renderAuditHistory();
      app.innerHTML = renderShell(content);
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    bindDynamicInputs();
  }

  function bindDynamicInputs() {
    const loginForm = document.getElementById('auth-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', e => {
        e.preventDefault();
        authenticateWithEmailPassword(loginForm.email.value, loginForm.password.value);
      });
    }
    const signupForm = document.getElementById('auth-signup-form');
    if (signupForm) {
      signupForm.addEventListener('submit', e => {
        e.preventDefault();
        registerNewUserAccount({
          role: signupForm.role.value,
          name: signupForm.name.value,
          phone: signupForm.phone.value,
          email: signupForm.email.value,
          password: signupForm.password.value
        });
      });
    }
    const accForm = document.getElementById('user-account-form');
    if (accForm) {
      accForm.addEventListener('submit', e => {
        e.preventDefault();
        updateCurrentUserAccount({
          name: accForm.name.value,
          email: accForm.email.value,
          phone: accForm.phone.value,
          city: accForm.city.value,
          credentials: accForm.credentials.value,
          notifyPref: accForm.notifyPref.value,
          newPassword: accForm.newPassword.value,
          confirmPassword: accForm.confirmPassword.value,
          ptAge: accForm.ptAge ? accForm.ptAge.value : null,
          ptGender: accForm.ptGender ? accForm.ptGender.value : null,
          ptBlood: accForm.ptBlood ? accForm.ptBlood.value : null
        });
      });
    }
    const switcher = document.getElementById('top-role-switcher');
    if (switcher) {
      switcher.addEventListener('change', e => loginAs(e.target.value));
    }
    const docSwitcher = document.getElementById('doctor-account-switcher');
    if (docSwitcher) {
      docSwitcher.addEventListener('change', e => switchDoctorProfile(e.target.value));
    }
    const patSwitcher = document.getElementById('patient-account-switcher');
    if (patSwitcher) {
      patSwitcher.addEventListener('change', e => switchPatientProfile(e.target.value));
    }
    const patCol = document.getElementById('patient-sch-collection');
    if (patCol) {
      patCol.addEventListener('change', e => { state.patientScheduler.collectionMode = e.target.value; });
    }
    const faqInput = document.getElementById('patient-faq-search');
    if (faqInput) {
      faqInput.addEventListener('input', e => {
        state.faqSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const fresh = document.getElementById('patient-faq-search');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }
    const supForm = document.getElementById('patient-support-form');
    if (supForm) {
      supForm.addEventListener('submit', e => {
        e.preventDefault();
        submitPatientSupportTicket({
          category: supForm.category.value,
          appointmentId: supForm.appointmentId.value,
          message: supForm.message.value
        });
      });
    }
    const searchInput = document.getElementById('worklist-search');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        state.filters.search = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const fresh = document.getElementById('worklist-search');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }
    const statusFilter = document.getElementById('worklist-status-filter');
    if (statusFilter) {
      statusFilter.addEventListener('change', e => { state.filters.status = e.target.value; render(); });
    }
    const deptFilter = document.getElementById('worklist-dept-filter');
    if (deptFilter) {
      deptFilter.addEventListener('change', e => { state.filters.department = e.target.value; render(); });
    }
    const billSearch = document.getElementById('billing-search-input');
    if (billSearch) {
      billSearch.addEventListener('input', e => {
        if (!state.billingFilters) state.billingFilters = { search: '', status: 'ALL' };
        state.billingFilters.search = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const fresh = document.getElementById('billing-search-input');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }
    const billStatus = document.getElementById('billing-status-select');
    if (billStatus) {
      billStatus.addEventListener('change', e => {
        if (!state.billingFilters) state.billingFilters = { search: '', status: 'ALL' };
        state.billingFilters.status = e.target.value;
        render();
      });
    }
    const bookForm = document.getElementById('book-appointment-form');
    if (bookForm) {
      bookForm.addEventListener('submit', handleBookAppointment);
      bookForm.querySelectorAll('input[name="patientMode"]').forEach(r => {
        r.addEventListener('change', () => {
          const isNew = bookForm.patientMode.value === 'new';
          document.getElementById('existing-patient-fields').classList.toggle('hidden', isNew);
          document.getElementById('new-patient-fields').classList.toggle('hidden', !isNew);
        });
      });
      const patSelect = document.getElementById('existing-patient-select');
      const recBox = document.getElementById('booking-history-recommendations');
      if (patSelect && recBox) {
        patSelect.addEventListener('change', () => {
          recBox.innerHTML = renderRecommendationsHtml(patSelect.value, 'receptionist');
        });
      }
      const colSel = document.getElementById('booking-collection-mode');
      if (colSel) {
        colSel.addEventListener('change', () => {
          const pf = document.getElementById('phlebotomist-field');
          if (pf) pf.classList.toggle('hidden', colSel.value !== 'Home Collection');
        });
      }
      const updatePrepSummary = () => {
        const banner = document.getElementById('booking-prep-banner');
        if (!banner) return;
        const checked = Array.from(bookForm.querySelectorAll('input[name="testCodes"]:checked')).map(c => TEST_MASTER[c.value]);
        if (checked.length === 0) { banner.classList.add('hidden'); return; }
        const maxFast = Math.max(...checked.map(t => t.fastingHours || 0));
        const maxTat = Math.max(...checked.map(t => t.tatHours || 12));
        const mrp = checked.reduce((s, t) => s + t.price, 0);
        const customDiscount = checked.length >= 3 ? Math.round(mrp * 0.10) : 0;
        const netTotal = mrp - customDiscount;
        banner.classList.remove('hidden');
        banner.innerHTML = `<span><strong>Test Preparation Guide (${checked.length} tests):</strong> ${maxFast > 0 ? maxFast + ' hrs Fasting Required' : 'No Fasting Required'} • Reports Ready in: <strong>~${maxTat} Hours</strong>${customDiscount > 0 ? ' • <span class="text-emerald-700 font-semibold">10% Bundle Savings Applied</span>' : ''}</span><span class="font-bold text-slate-900 tabular-nums">Total: ₹${netTotal.toLocaleString('en-IN')}${customDiscount > 0 ? ` <span class="text-slate-400 line-through font-normal">₹${mrp.toLocaleString('en-IN')}</span>` : ''}</span>`;
        const docBanner = document.getElementById('booking-auto-doctor-banner');
        if (docBanner) {
          const matchedDoc = autoAssignDoctorForTests(checked.map(t => t.code));
          if (matchedDoc) {
            docBanner.classList.remove('hidden');
            docBanner.innerHTML = `<span><strong>Auto-Assigned Doctor (based on selected tests):</strong> ${escapeHtml(matchedDoc.fullName)} — <em>${escapeHtml(matchedDoc.specialization)}</em> (${escapeHtml(matchedDoc.registrationNumber)})</span><span class="text-cyan-700 font-medium">Will be notified once Pathologist signs report</span>`;
          }
        }
      };
      const syncPaymentFields = () => {
        const checked = Array.from(bookForm.querySelectorAll('input[name="testCodes"]:checked')).map(c => TEST_MASTER[c.value]);
        const mrp = checked.reduce((s, t) => s + t.price, 0);
        const disc = checked.length >= 3 ? Math.round(mrp * 0.10) : 0;
        const net = mrp - disc;
        const statusEl = document.getElementById('booking-payment-status');
        const paidEl = document.getElementById('booking-amount-paid');
        const dueEl = document.getElementById('booking-balance-due');
        const modeWrap = document.getElementById('booking-pay-mode-wrap');
        const gateNote = document.getElementById('booking-payment-gate-note');
        if (!statusEl || !paidEl || !dueEl) return;
        const st = statusEl.value;
        if (st === 'Paid') {
          paidEl.value = net;
          paidEl.readOnly = true;
          if (modeWrap) modeWrap.classList.remove('opacity-50');
          if (gateNote) gateNote.classList.add('hidden');
        } else if (st === 'Pending') {
          paidEl.value = 0;
          paidEl.readOnly = true;
          if (modeWrap) modeWrap.classList.add('opacity-50');
          if (gateNote) gateNote.classList.remove('hidden');
        } else {
          paidEl.readOnly = false;
          if (modeWrap) modeWrap.classList.remove('opacity-50');
          if (gateNote) gateNote.classList.remove('hidden');
        }
        const paid = Math.max(0, Math.min(net, parseFloat(paidEl.value) || 0));
        dueEl.value = '₹' + Math.max(0, net - paid).toLocaleString('en-IN');
      };
      bookForm.querySelectorAll('input[name="testCodes"]').forEach(cb => {
        cb.addEventListener('change', () => { updatePrepSummary(); syncPaymentFields(); });
      });
      const payStEl = document.getElementById('booking-payment-status');
      const payAmtEl = document.getElementById('booking-amount-paid');
      if (payStEl) payStEl.addEventListener('change', syncPaymentFields);
      if (payAmtEl) payAmtEl.addEventListener('input', syncPaymentFields);
      syncPaymentFields();
    }
  }

  // Global click delegation for all data-action controls
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'auth-mode') { state.authMode = btn.dataset.mode || 'login'; return render(); }
    if (action === 'toggle-demo-creds') { state.showDemoCreds = !state.showDemoCreds; return render(); }
    if (action === 'fill-demo-login') {
      const em = document.getElementById('login-email');
      const pw = document.getElementById('login-password');
      if (em) em.value = btn.dataset.email || '';
      if (pw) pw.value = btn.dataset.password || '';
      showToast('Demo credentials filled — click Sign In to continue.', 'info');
      return;
    }
    if (action === 'login') return loginAs(btn.dataset.role);
    if (action === 'logout') return logout();
    if (action === 'toggle-mobile-menu') { state.mobileMenuOpen = !state.mobileMenuOpen; return render(); }
    if (action === 'nav') return navigate(btn.dataset.view, btn.dataset.apt || null, btn.dataset.order || null);
    if (action === 'kpi-filter') {
      state.filters.status = btn.dataset.status || 'ALL';
      return navigate('patients');
    }
    if (action === 'clear-filters') {
      state.filters = { search: '', status: 'ALL', department: 'ALL' };
      return render();
    }
    if (action === 'select-order') {
      // Preserve in-progress form edits before switching to another test in the same appointment
      const curApt = getAppointment(state.selectedAppointmentId);
      const curOrd = curApt && curApt.orders.find(o => o.id === state.selectedOrderId);
      if (curOrd && canEditOrder(curApt, curOrd, state.currentRole)) {
        if (curOrd.department === 'Clinical') {
          const tm = TEST_MASTER[curOrd.testCode];
          if (!curOrd.currentDraft.values) curOrd.currentDraft.values = {};
          tm.parameters.forEach(p => {
            const el = document.getElementById(`param-${p.key}`);
            if (el) curOrd.currentDraft.values[p.key] = el.value.trim();
          });
          const obsEl = document.getElementById('clinical-observations');
          if (obsEl) curOrd.currentDraft.observations = obsEl.value.trim();
        } else {
          captureBiopsyDraftInputs(curOrd);
        }
        saveLocalAppState();
      }
      state.selectedOrderId = btn.dataset.order;
      return render();
    }
    if (action === 'accept-persona-terms') return acceptCurrentPersonaTerms();
    if (action === 'reset-demo-data') return resetDemoWorkspaceData();
    if (action === 'save-clinical') return saveClinicalOrder(btn.dataset.apt, btn.dataset.order, btn.dataset.submit === 'true');
    if (action === 'save-biopsy') return saveBiopsyOrder(btn.dataset.apt, btn.dataset.order, btn.dataset.submit === 'true');
    if (action === 'upload-biopsy-file') return handleBiopsyAttachmentAdd(btn.dataset.apt, btn.dataset.order);
    if (action === 'attach-sample-slide') return addSampleBiopsySlide(btn.dataset.apt, btn.dataset.order);
    if (action === 'remove-attachment') return removeBiopsyAttachment(btn.dataset.apt, btn.dataset.order, btn.dataset.att);
    if (action === 'preview-report') return openReportPreviewModal(btn.dataset.apt, btn.dataset.order);
    if (action === 'open-test-report-modal') return openTestReportModal(btn.dataset.apt, btn.dataset.order);
    if (action === 'dispatch-test-report') return generateAndDispatchTestReport(btn.dataset.apt, btn.dataset.order);
    if (action === 'save-doctor-profile') return saveOrSubmitDoctorProfile(btn.dataset.submit === 'true');
    if (action === 'upload-doc-cert') return handleDoctorCertUpload();
    if (action === 'attach-sample-doc-cert') return attachSampleDoctorCert();
    if (action === 'remove-doc-cert') return removeDoctorCert(btn.dataset.docFile);
    if (action === 'admin-filter-doctors') { state.adminDoctorFilter = btn.dataset.status || 'ALL'; return render(); }
    if (action === 'open-admin-doctor-modal') return openAdminDoctorReviewModal(btn.dataset.docId);
    if (action === 'admin-decide-doctor') return adminDecideDoctor(btn.dataset.docId, btn.dataset.decision);
    if (action === 'doctor-approve-report') return approveReportAsDoctor(btn.dataset.apt);
    if (action === 'patient-tab') { state.patientTab = btn.dataset.tab; return render(); }
    if (action === 'download-patient-report') return downloadPatientReportFile(btn.dataset.apt);
    if (action === 'sch-select-doctor') { state.patientScheduler.doctorId = btn.dataset.docId; state.patientScheduler.timeSlot = ''; return render(); }
    if (action === 'sch-select-date') { state.patientScheduler.date = btn.dataset.date; state.patientScheduler.timeSlot = ''; return render(); }
    if (action === 'sch-select-slot') { state.patientScheduler.timeSlot = btn.dataset.slot; return render(); }
    if (action === 'sch-toggle-test') {
      const code = btn.dataset.code;
      const list = state.patientScheduler.selectedTests;
      const idx = list.indexOf(code);
      if (idx >= 0) list.splice(idx, 1); else list.push(code);
      return render();
    }
    if (action === 'book-add-rec') {
      const form = document.getElementById('book-appointment-form');
      const cb = form && form.querySelector(`input[name="testCodes"][value="${btn.dataset.code}"]`);
      if (cb) {
        cb.checked = true;
        cb.dispatchEvent(new Event('change'));
        showToast(`Added recommended test ${TEST_MASTER[btn.dataset.code]?.name || btn.dataset.code}.`, 'info');
      }
      return;
    }
    if (action === 'book-add-all-recs') {
      const form = document.getElementById('book-appointment-form');
      const info = getPatientTestRecommendations(btn.dataset.patient);
      if (form && info) {
        info.recommendations.forEach(r => {
          const cb = form.querySelector(`input[name="testCodes"][value="${r.testCode}"]`);
          if (cb) cb.checked = true;
        });
        const firstCb = form.querySelector('input[name="testCodes"]');
        if (firstCb) firstCb.dispatchEvent(new Event('change'));
        showToast(`Added ${info.recommendations.length} recommended test(s) based on patient history.`, 'success');
      }
      return;
    }
    if (action === 'sch-add-rec') {
      const code = btn.dataset.code;
      if (code && !state.patientScheduler.selectedTests.includes(code)) {
        state.patientScheduler.selectedTests.push(code);
        showToast(`Added ${TEST_MASTER[code]?.name || code} to booking.`, 'info');
        return render();
      }
      return;
    }
    if (action === 'sch-add-all-recs') {
      const info = getPatientTestRecommendations(btn.dataset.patient);
      if (info) {
        info.recommendations.forEach(r => {
          if (!state.patientScheduler.selectedTests.includes(r.testCode)) state.patientScheduler.selectedTests.push(r.testCode);
        });
        showToast(`Added ${info.recommendations.length} recommended test(s).`, 'success');
        return render();
      }
    }
    if (action === 'sch-apply-pkg') {
      const pkg = DIAGNOSTIC_PACKAGES.find(p => p.id === btn.dataset.pkg);
      if (pkg) { state.patientScheduler.selectedTests = [...pkg.tests]; showToast(`Selected ${pkg.name}`, 'info'); return render(); }
    }
    if (action === 'patient-confirm-booking') return confirmPatientScheduledBooking();
    if (action === 'patient-add-family') return addPatientFamilyMember();
    if (action === 'receptionist-checkin') return receptionistCheckInAppointment(btn.dataset.apt);
    if (action === 'patient-cancel-booking') return cancelPatientBooking(btn.dataset.apt);
    if (action === 'submit-doc-inspection') return submitDoctorInspectionReport(btn.dataset.apt);
    if (action === 'ack-critical') return acknowledgeCriticalAlert(btn.dataset.apt, btn.dataset.order, btn.dataset.param);
    if (action === 'doctor-flag-mismatch') return doctorFlagMismatch(btn.dataset.apt);
    if (action === 'open-receipt') return openInvoiceReceiptModal(btn.dataset.apt);
    if (action === 'billing-filter-status') {
      if (!state.billingFilters) state.billingFilters = { search: '', status: 'ALL' };
      state.billingFilters.status = btn.dataset.status || 'ALL';
      return render();
    }
    if (action === 'billing-clear-filters') {
      state.billingFilters = { search: '', status: 'ALL' };
      return render();
    }
    if (action === 'open-manage-bill') return openManageBillModal(btn.dataset.apt);
    if (action === 'submit-bill-payment') return recordBillPayment(btn.dataset.apt);
    if (action === 'rem-confirm') return recordReminderCallOutcome(btn.dataset.apt, 'Confirmed Visit');
    if (action === 'rem-no-answer') return recordReminderCallOutcome(btn.dataset.apt, 'No Answer');
    if (action === 'rem-cancel') return recordReminderCallOutcome(btn.dataset.apt, 'Cancelled');
    if (action === 'open-rem-reschedule') { state.rescheduleDraft = null; return openRescheduleCalendarModal(btn.dataset.apt); }
    if (action === 'rem-pick-date') {
      if (state.rescheduleDraft) { state.rescheduleDraft.date = btn.dataset.date; state.rescheduleDraft.timeSlot = ''; }
      return openRescheduleCalendarModal(btn.dataset.apt);
    }
    if (action === 'rem-pick-slot') {
      if (state.rescheduleDraft) state.rescheduleDraft.timeSlot = btn.dataset.slot;
      return openRescheduleCalendarModal(btn.dataset.apt);
    }
    if (action === 'confirm-rem-reschedule') {
      const d = state.rescheduleDraft || {};
      const rNote = document.getElementById('rem-reschedule-note')?.value || '';
      return recordReminderCallOutcome(btn.dataset.apt, 'Rescheduled', d.date, d.timeSlot, rNote);
    }
    if (action === 'collect-payment') {
      const modeEl = document.getElementById('receipt-pay-mode');
      return collectAppointmentPayment(btn.dataset.apt, modeEl ? modeEl.value : 'UPI');
    }
    if (action === 'open-supabase-modal') return openSupabaseModal();
    if (action === 'copy-sb-sql') return copySupabaseSql();
    if (action === 'sb-connect') {
      const u = document.getElementById('sb-url-input')?.value || '';
      const k = document.getElementById('sb-key-input')?.value || '';
      const a = document.getElementById('sb-autosync-cb')?.checked ?? true;
      return connectToSupabase(u, k, a);
    }
    if (action === 'sb-push') return pushStateToSupabase(false);
    if (action === 'sb-pull') return pullStateFromSupabase();
    if (action === 'sb-disconnect') return disconnectSupabase();
    if (action === 'toggle-notifs') { state.notifPanelOpen = !state.notifPanelOpen; return render(); }
    if (action === 'open-notif') {
      if (btn.dataset.notifId) markNotificationDone(btn.dataset.notifId, true);
      state.notifPanelOpen = false;
      const v = btn.dataset.view;
      const a = btn.dataset.apt || null;
      if (v === 'review' && a) return openPathologistReview(a);
      return navigate(v, a);
    }
    if (action === 'mark-notif-done') {
      markNotificationDone(btn.dataset.notifId, false);
      return render();
    }
    if (action === 'mark-all-notifs-done') return markAllNotificationsDone(state.currentRole);
    if (action === 'open-review') return openPathologistReview(btn.dataset.apt);
    if (action === 'save-path-notes') return savePathologistNotes(btn.dataset.apt, false);
    if (action === 'open-correction-modal') return openCorrectionModal(btn.dataset.apt, btn.dataset.order);
    if (action === 'confirm-correction') return submitCorrectionRequest(btn.dataset.apt, btn.dataset.order);
    if (action === 'sign-off') return performConsolidatedSignOff(btn.dataset.apt);
    if (action === 'release-report') return releaseFinalReport(btn.dataset.apt);
    if (action === 'verify-barcode') return verifyBarcodeScan(btn.dataset.apt, btn.dataset.order);
    if (action === 'reject-sample') return openSampleRejectionModal(btn.dataset.apt, btn.dataset.order);
    if (action === 'confirm-sample-reject') return confirmSampleRejection(btn.dataset.apt, btn.dataset.order);
    if (action === 'recollect-sample') return logSampleRecollection(btn.dataset.apt, btn.dataset.order);
    if (action === 'verify-authenticity') return openAuthenticityModal(btn.dataset.apt);
    if (action === 'apply-package') {
      const pkg = DIAGNOSTIC_PACKAGES.find(p => p.id === btn.dataset.pkg);
      const form = document.getElementById('book-appointment-form');
      if (pkg && form) {
        form.querySelectorAll('input[name="testCodes"]').forEach(cb => { cb.checked = pkg.tests.includes(cb.value); });
        const firstCb = form.querySelector('input[name="testCodes"]');
        if (firstCb) firstCb.dispatchEvent(new Event('change'));
        showToast(`Applied ${pkg.name} (${pkg.tests.length} tests auto-selected).`, 'info');
      }
      return;
    }
    if (action === 'download-receipt') return downloadInvoiceReceiptFile(btn.dataset.apt);
    if (action === 'download-test-report') return downloadIndividualTestReport(btn.dataset.apt, btn.dataset.order);
    if (action === 'print-pdf') return printPrintableSheet(btn.dataset.printTarget || null);
    if (action === 'close-modal') return closeModal();
  });

  // Boot app: hydrate local persisted state first, then silently reconnect Supabase if configured
  loadSavedSupabaseConfig();
  loadLocalAppState();
  render();
  autoReconnectSupabaseOnBoot();
