/* ==========================================================================
   APP CONFIG & IN-MEMORY STATE
   ========================================================================== */

const APP_STATE = {
    theme: 'light',
    appointments: [
        {
            id: 'CP-APT-49821',
            doctor: 'Dr. Arjun Kumar',
            specialty: 'Cardiology',
            date: '2026-06-25',
            time: 'Morning (9:00 AM - 12:00 PM)',
            status: 'Confirmed'
        }
    ],
    doctors: [
        { name: 'Dr. Arjun Kumar', specialty: 'Cardiology', deptValue: 'Cardiology' },
        { name: 'Dr. Priya Sharma', specialty: 'Dermatology', deptValue: 'Dermatology' },
        { name: 'Dr. Rahul Menon', specialty: 'Orthopedics', deptValue: 'Orthopedics' },
        { name: 'Dr. Meera Iyer', specialty: 'Pediatrics', deptValue: 'Pediatrics' }
    ],
    searchDatabase: [
        { term: 'Cardiology', type: 'specialty', link: '#specialities' },
        { term: 'Cardiologist', type: 'specialty', link: '#specialities' },
        { term: 'Heart Health', type: 'package', link: '#packages', fillPackage: 'Heart Health Package' },
        { term: 'Chest pain / Heart issue', type: 'symptom', link: '#booking', dept: 'Cardiology' },
        { term: 'Dr. Arjun Kumar', type: 'doctor', link: '#doctors', targetDoctor: 'Dr. Arjun Kumar', targetDept: 'Cardiology' },
        { term: 'Dermatology', type: 'specialty', link: '#specialities' },
        { term: 'Skin Doctor / Dermatologist', type: 'specialty', link: '#specialities' },
        { term: 'Acne / Skin Rash', type: 'symptom', link: '#booking', dept: 'Dermatology' },
        { term: 'Dr. Priya Sharma', type: 'doctor', link: '#doctors', targetDoctor: 'Dr. Priya Sharma', targetDept: 'Dermatology' },
        { term: 'Orthopedics', type: 'specialty', link: '#specialities' },
        { term: 'Bone / Joint pain', type: 'symptom', link: '#booking', dept: 'Orthopedics' },
        { term: 'Dr. Rahul Menon', type: 'doctor', link: '#doctors', targetDoctor: 'Dr. Rahul Menon', targetDept: 'Orthopedics' },
        { term: 'Pediatrics', type: 'specialty', link: '#specialities' },
        { term: 'Child Health / Vaccine', type: 'symptom', link: '#booking', dept: 'Pediatrics' },
        { term: 'Dr. Meera Iyer', type: 'doctor', link: '#doctors', targetDoctor: 'Dr. Meera Iyer', targetDept: 'Pediatrics' },
        { term: 'General Medicine', type: 'specialty', link: '#specialities' },
        { term: 'Blood Tests', type: 'diagnostic', link: '#diagnostics' },
        { term: 'ECG Screen', type: 'diagnostic', link: '#diagnostics' },
        { term: 'X-Ray Screen', type: 'diagnostic', link: '#diagnostics' },
        { term: 'Ultrasound', type: 'diagnostic', link: '#diagnostics' },
        { term: 'MRI / CT Scan', type: 'diagnostic', link: '#diagnostics' },
        { term: 'Home Sample Collection', type: 'diagnostic', link: '#diagnostics' },
        { term: 'Basic Health Checkup', type: 'package', link: '#packages', fillPackage: 'Basic Health Checkup' },
        { term: 'Executive Health Checkup', type: 'package', link: '#packages', fillPackage: 'Executive Health Checkup' },
        { term: 'Women\'s Health Package', type: 'package', link: '#packages', fillPackage: 'Women\'s Health Package' },
        { term: 'Senior Citizen Package', type: 'package', link: '#packages', fillPackage: 'Senior Citizen Package' }
    ]
};

/* ==========================================================================
   INITIALIZATION & DOM LOAD LISTENERS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initScrollNavbar();
    initMobileMenu();
    initDoctorSelectFilter();
    initSearchWidget();
    initCarousel();
    initFaqAccordion();
    initBookingForm();
    initPortalSystem();
    initScrollReveal();
    initDiagnosticTriggers();
});

/* ==========================================================================
   THEME TOGGLE MANAGEMENT (LIGHT / DARK)
   ========================================================================== */

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    APP_STATE.theme = savedTheme;
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }

    themeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            APP_STATE.theme = 'light';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.add('dark-theme');
            APP_STATE.theme = 'dark';
            localStorage.setItem('theme', 'dark');
        }
    });
}

/* ==========================================================================
   SCROLL EVENTS: ACTIVE NAVBAR LINKS & STICKY CTA
   ========================================================================== */

function initScrollNavbar() {
    const header = document.getElementById('header');
    const stickyBtn = document.getElementById('stickyBookingBtn');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        // Sticky header styling on scroll
        if (scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.boxShadow = 'none';
        }

        // Floating Booking CTA visibility
        if (scrollY > 350) {
            stickyBtn.classList.add('visible');
        } else {
            stickyBtn.classList.remove('visible');
        }

        // Scroll Spy active navigation indicator
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* ==========================================================================
   MOBILE HAMBURGER MENU ACTIONS
   ========================================================================== */

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   DOCTOR dropdown AUTO-FILTER IN BOOKING FORM
   ========================================================================== */

function initDoctorSelectFilter() {
    const deptSelect = document.getElementById('bookingDepartment');
    const docSelect = document.getElementById('bookingDoctor');

    deptSelect.addEventListener('change', () => {
        const selectedDept = deptSelect.value;
        populateDoctorsDropdown(selectedDept, docSelect);
    });

    // Handle Doctor Cards Book buttons click to auto-fill form
    const bookDocBtns = document.querySelectorAll('.btn-book-doc');
    bookDocBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetDoc = e.target.getAttribute('data-doc');
            const targetDept = e.target.getAttribute('data-dept');
            
            // Fill form
            deptSelect.value = targetDept;
            populateDoctorsDropdown(targetDept, docSelect);
            docSelect.value = targetDoc;

            // Scroll to form smoothly
            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
            
            // Highlight form input focusing
            setTimeout(() => {
                document.getElementById('fullName').focus();
            }, 800);
        });
    });

    // Handle Package card Book buttons
    const pkgBtns = document.querySelectorAll('.pkg-btn-book');
    pkgBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pkgName = e.target.getAttribute('data-package');
            let matchedDept = 'General Medicine';

            if (pkgName.includes('Heart')) matchedDept = 'Cardiology';
            if (pkgName.includes('Women')) matchedDept = 'Gynecology';
            if (pkgName.includes('Senior')) matchedDept = 'General Medicine';

            deptSelect.value = matchedDept;
            populateDoctorsDropdown(matchedDept, docSelect);

            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                document.getElementById('fullName').focus();
            }, 800);
        });
    });
}

function populateDoctorsDropdown(department, dropdownElement) {
    // Clear previous
    dropdownElement.innerHTML = '';
    dropdownElement.disabled = false;

    // Filter matching
    const filteredDocs = APP_STATE.doctors.filter(d => d.deptValue === department);

    if (filteredDocs.length === 0) {
        const opt = document.createElement('option');
        opt.value = "";
        opt.textContent = "No doctors found in this department";
        opt.disabled = true;
        opt.selected = true;
        dropdownElement.appendChild(opt);
        return;
    }

    const defaultOpt = document.createElement('option');
    defaultOpt.value = "";
    defaultOpt.textContent = "Choose Doctor";
    defaultOpt.disabled = true;
    defaultOpt.selected = true;
    dropdownElement.appendChild(defaultOpt);

    filteredDocs.forEach(doc => {
        const opt = document.createElement('option');
        opt.value = doc.name;
        opt.textContent = doc.name;
        dropdownElement.appendChild(opt);
    });
}

/* ==========================================================================
   QUICK MEDICAL SEARCH WIDGET
   ========================================================================== */

function initSearchWidget() {
    const input = document.getElementById('quickSearchInput');
    const clearBtn = document.getElementById('quickSearchClear');
    const resultsBox = document.getElementById('searchResultsBox');
    const resultsList = document.getElementById('searchResultsList');

    input.addEventListener('input', () => {
        const query = input.value.trim().toLowerCase();
        
        if (query.length > 0) {
            clearBtn.style.display = 'block';
            const matches = APP_STATE.searchDatabase.filter(item => 
                item.term.toLowerCase().includes(query) || 
                item.type.toLowerCase().includes(query)
            );

            renderSearchResults(matches, resultsBox, resultsList);
        } else {
            clearBtn.style.display = 'none';
            resultsBox.style.display = 'none';
        }
    });

    clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.style.display = 'none';
        resultsBox.style.display = 'none';
        input.focus();
    });

    // Close search box clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box') && !e.target.closest('.search-results-box')) {
            resultsBox.style.display = 'none';
        }
    });

    // Popular Shortcut tags click
    const shortcutTags = document.querySelectorAll('.shortcut-tag');
    shortcutTags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            const text = e.target.getAttribute('data-tag');
            input.value = text;
            input.dispatchEvent(new Event('input'));
        });
    });
}

function renderSearchResults(items, resultsBox, resultsList) {
    resultsList.innerHTML = '';
    
    if (items.length === 0) {
        const noItem = document.createElement('div');
        noItem.className = 'search-result-item';
        noItem.innerHTML = `
            <i class="fa-solid fa-circle-question"></i>
            <div class="search-result-item-meta">
                <span>No direct matches found</span>
                <span>Try 'Cardiology' or 'ECG'</span>
            </div>
        `;
        resultsList.appendChild(noItem);
        resultsBox.style.display = 'block';
        return;
    }

    items.forEach(item => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        
        let iconClass = 'fa-solid fa-notes-medical';
        if (item.type === 'doctor') iconClass = 'fa-solid fa-user-md';
        if (item.type === 'package') iconClass = 'fa-solid fa-kit-medical';
        if (item.type === 'diagnostic') iconClass = 'fa-solid fa-vial';
        if (item.type === 'symptom') iconClass = 'fa-solid fa-stethoscope';

        resultItem.innerHTML = `
            <i class="${iconClass}"></i>
            <div class="search-result-item-meta">
                <span>${item.term}</span>
                <span>Type: ${item.type}</span>
            </div>
        `;

        resultItem.addEventListener('click', () => {
            resultsBox.style.display = 'none';
            document.querySelector(item.link).scrollIntoView({ behavior: 'smooth' });
            
            // Dynamic behavior depending on item type
            if (item.type === 'doctor') {
                // Flash the card
                setTimeout(() => {
                    const cards = document.querySelectorAll('.doctor-card');
                    cards.forEach(card => {
                        if (card.getAttribute('data-doctor-name') === item.targetDoctor) {
                            card.style.outline = '3px solid var(--color-accent)';
                            card.style.transform = 'scale(1.03)';
                            setTimeout(() => {
                                card.style.outline = 'none';
                                card.style.transform = 'none';
                            }, 2500);
                        }
                    });
                }, 800);
            }

            if (item.type === 'symptom' && item.dept) {
                // Prefill booking
                const deptSelect = document.getElementById('bookingDepartment');
                const docSelect = document.getElementById('bookingDoctor');
                deptSelect.value = item.dept;
                populateDoctorsDropdown(item.dept, docSelect);
                setTimeout(() => {
                    document.getElementById('fullName').focus();
                }, 800);
            }

            if (item.type === 'package' && item.fillPackage) {
                // pre-select package dept
                const deptSelect = document.getElementById('bookingDepartment');
                const docSelect = document.getElementById('bookingDoctor');
                let matchedDept = 'General Medicine';
                if (item.fillPackage.includes('Heart')) matchedDept = 'Cardiology';
                if (item.fillPackage.includes('Women')) matchedDept = 'Gynecology';
                
                deptSelect.value = matchedDept;
                populateDoctorsDropdown(matchedDept, docSelect);
                setTimeout(() => {
                    document.getElementById('fullName').focus();
                }, 800);
            }
        });

        resultsList.appendChild(resultItem);
    });

    resultsBox.style.display = 'block';
}

/* ==========================================================================
   PATIENT TESTIMONIALS SLIDER (CAROUSEL)
   ========================================================================== */

function initCarousel() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let currentIndex = 0;
    let autoPlayTimer;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        let index = currentIndex + 1;
        if (index >= slides.length) index = 0;
        showSlide(index);
    }

    function prevSlide() {
        let index = currentIndex - 1;
        if (index < 0) index = slides.length - 1;
        showSlide(index);
    }

    // Auto Play loop
    function startAutoPlay() {
        autoPlayTimer = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayTimer);
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
    });

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(idx);
            startAutoPlay();
        });
    });

    // Start on load
    startAutoPlay();
}

/* ==========================================================================
   FAQ ACCORDION TRIGGERS
   ========================================================================== */

function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            const panel = trigger.nextElementSibling;

            // Close other accordions
            triggers.forEach(other => {
                if (other !== trigger) {
                    other.setAttribute('aria-expanded', 'false');
                    other.nextElementSibling.style.maxHeight = null;
                }
            });

            // Toggle current
            if (isExpanded) {
                trigger.setAttribute('aria-expanded', 'false');
                panel.style.maxHeight = null;
            } else {
                trigger.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = panel.scrollHeight + 'px';
            }
        });
    });
}

/* ==========================================================================
   APPOINTMENT BOOKING FORM VALIDATION & SUBMISSION
   ========================================================================== */

function initBookingForm() {
    const form = document.getElementById('appointmentForm');
    const dateInput = document.getElementById('appointmentDate');

    // Restrict booking date to present/future date
    const todayStr = new Date().toISOString().split('T')[0];
    dateInput.min = todayStr;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateAppointmentForm(form)) {
            // Success
            const fullName = document.getElementById('fullName').value;
            const dept = document.getElementById('bookingDepartment').value;
            const doctor = document.getElementById('bookingDoctor').value;
            const date = dateInput.value;
            const time = document.getElementById('preferredTime').value;

            // Generate Booking receipt metadata
            const apptId = 'CP-APT-' + Math.floor(10000 + Math.random() * 90000);
            
            // Cache appointment in state
            const newAppt = {
                id: apptId,
                doctor: doctor,
                specialty: dept,
                date: date,
                time: time,
                status: 'Confirmed'
            };
            APP_STATE.appointments.push(newAppt);

            // Pop values into receipt modal
            document.getElementById('receiptName').textContent = fullName;
            document.getElementById('receiptDept').textContent = dept;
            document.getElementById('receiptDoc').textContent = doctor;
            document.getElementById('receiptSlot').textContent = `${formatDateStr(date)} | ${time}`;
            document.getElementById('receiptID').textContent = apptId;

            // Open booking Success Modal
            const successModal = document.getElementById('bookingSuccessModal');
            successModal.classList.add('active');

            // Reset form
            form.reset();
            document.getElementById('bookingDoctor').disabled = true;
            document.getElementById('bookingDoctor').innerHTML = '<option value="" disabled selected>Select specialty first</option>';
        }
    });

    // Clear error tags on input change
    const fields = form.querySelectorAll('input, select');
    fields.forEach(field => {
        field.addEventListener('input', () => {
            const group = field.closest('.form-group');
            if (group) group.classList.remove('invalid-field');
        });
        field.addEventListener('change', () => {
            const group = field.closest('.form-group');
            if (group) group.classList.remove('invalid-field');
        });
    });

    // Close Success Modal
    document.getElementById('closeBookingSuccessBtn').addEventListener('click', () => {
        document.getElementById('bookingSuccessModal').classList.remove('active');
    });
}

function validateAppointmentForm(form) {
    let isValid = true;

    const fullName = document.getElementById('fullName');
    const mobile = document.getElementById('mobileNumber');
    const email = document.getElementById('emailAddress');
    const dept = document.getElementById('bookingDepartment');
    const doctor = document.getElementById('bookingDoctor');
    const date = document.getElementById('appointmentDate');
    const time = document.getElementById('preferredTime');

    // Validation checks
    if (!fullName.value.trim()) {
        showError(fullName, 'fullNameError');
        isValid = false;
    }

    const mobileRegex = /^[6-9][0-9]{9}$/;
    if (!mobileRegex.test(mobile.value.trim())) {
        showError(mobile, 'mobileError');
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        showError(email, 'emailError');
        isValid = false;
    }

    if (!dept.value) {
        showError(dept, 'deptError');
        isValid = false;
    }

    if (!doctor.value) {
        showError(doctor, 'doctorError');
        isValid = false;
    }

    if (!date.value) {
        showError(date, 'dateError');
        isValid = false;
    }

    if (!time.value) {
        showError(time, 'timeError');
        isValid = false;
    }

    return isValid;
}

function showError(field, errorSpanId) {
    const group = field.closest('.form-group');
    if (group) {
        group.classList.add('invalid-field');
    }
}

/* ==========================================================================
   PATIENT PORTAL SYSTEM SIMULATION (MOCK LOGINS / REPORTS)
   ========================================================================== */

function initPortalSystem() {
    const portalBtn = document.getElementById('portalBtn');
    const loginModal = document.getElementById('portalLoginModal');
    const dashModal = document.getElementById('portalDashboardModal');
    const reportModal = document.getElementById('reportViewModal');
    
    const closeLogin = document.getElementById('closePortalLogin');
    const closeDash = document.getElementById('closePortalDashboard');
    const closeReport = document.getElementById('closeReportView');
    
    const loginForm = document.getElementById('portalLoginForm');
    const logoutBtn = document.getElementById('portalLogoutBtn');

    // Open portal login screen
    portalBtn.addEventListener('click', () => {
        loginModal.classList.add('active');
    });

    closeLogin.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });

    // Handle Login Auth
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('portalUsername').value.trim();
        const password = document.getElementById('portalPassword').value.trim();
        
        let isValid = true;

        if (!username) {
            document.getElementById('portalUsername').closest('.form-group').classList.add('invalid-field');
            isValid = false;
        }
        if (!password) {
            document.getElementById('portalPassword').closest('.form-group').classList.add('invalid-field');
            isValid = false;
        }

        if (isValid) {
            // Close login, open dashboard
            loginModal.classList.remove('active');
            loginForm.reset();
            
            // Pre-fill patient name depending on input
            if (username.includes('@') && !username.startsWith('patient')) {
                const name = username.split('@')[0];
                document.getElementById('dashPatientName').textContent = name.charAt(0).toUpperCase() + name.slice(1);
            } else if (username.length === 10 && !isNaN(username)) {
                // If typed phone
                document.getElementById('dashPatientName').textContent = "Patient Mobile User";
            } else {
                document.getElementById('dashPatientName').textContent = "Ramesh Kumar";
            }

            // Sync appointments
            renderPortalAppointments();

            // Open Dashboard
            dashModal.classList.add('active');
        }
    });

    // Clear login validation error
    loginForm.querySelectorAll('input').forEach(inp => {
        inp.addEventListener('input', () => {
            inp.closest('.form-group').classList.remove('invalid-field');
        });
    });

    // Dashboard Tab Triggers
    const tabBtns = document.querySelectorAll('.dash-nav-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // skip logout button
            if (btn.classList.contains('btn-logout')) return;
            
            const targetTab = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            document.querySelectorAll('.dash-tab-content').forEach(cont => {
                cont.classList.remove('active');
            });
            document.getElementById(`dashTab-${targetTab}`).classList.add('active');
        });
    });

    // Logout
    logoutBtn.addEventListener('click', () => {
        dashModal.classList.remove('active');
    });

    closeDash.addEventListener('click', () => {
        dashModal.classList.remove('active');
    });

    // Close Report Modal
    closeReport.addEventListener('click', () => {
        reportModal.classList.remove('active');
    });

    // View Report downloads trigger
    const viewReportBtns = document.querySelectorAll('.btn-view-report');
    viewReportBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const reportType = btn.getAttribute('data-report-type');
            loadMockReportData(reportType);
            reportModal.classList.add('active');
        });
    });

    // Link "New Slot" from Dashboard to Booking page
    document.getElementById('btnDashNewAppt').addEventListener('click', () => {
        dashModal.classList.remove('active');
        // scrolling handles automatically since it's an anchor link
    });

    // Simulated Print report function
    document.getElementById('printReportBtn').addEventListener('click', () => {
        window.print();
    });
}

function renderPortalAppointments() {
    const listContainer = document.getElementById('dashboardAppointmentsList');
    listContainer.innerHTML = '';

    if (APP_STATE.appointments.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-calendar-times"></i>
                <p>No upcoming visits found.</p>
            </div>
        `;
        return;
    }

    APP_STATE.appointments.forEach((appt, idx) => {
        const card = document.createElement('div');
        card.className = 'appt-item-card';
        card.innerHTML = `
            <div class="appt-item-details">
                <h4>${appt.doctor} (${appt.specialty})</h4>
                <p><i class="fa-regular fa-calendar"></i> ${formatDateStr(appt.date)} &nbsp;|&nbsp; <i class="fa-regular fa-clock"></i> ${appt.time}</p>
            </div>
            <div class="appt-item-actions">
                <span class="appt-status-badge">${appt.status}</span>
                &nbsp;&nbsp;
                <button class="btn btn-cancel-appt" data-index="${idx}"><i class="fa-regular fa-trash-can"></i> Cancel</button>
            </div>
        `;

        // Cancel slot functionality
        card.querySelector('.btn-cancel-appt').addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            if (confirm("Are you sure you want to cancel this appointment slot?")) {
                APP_STATE.appointments.splice(index, 1);
                renderPortalAppointments();
            }
        });

        listContainer.appendChild(card);
    });
}

function loadMockReportData(reportType) {
    const title = document.getElementById('repTitle');
    const content = document.getElementById('reportDocContent');
    const patientNameVal = document.getElementById('dashPatientName').textContent;
    
    // Fill active patient profile details
    document.getElementById('repPatientName').textContent = patientNameVal;

    if (reportType === 'cbc') {
        title.textContent = 'COMPLETE BLOOD PROFILE (CBC)';
        content.innerHTML = `
            <table class="results-table">
                <thead>
                    <tr>
                        <th>Test Parameter</th>
                        <th>Observed Value</th>
                        <th>Reference Unit</th>
                        <th>Biological Reference Interval</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Hemoglobin (Hb)</strong></td>
                        <td>14.2</td>
                        <td>g/dL</td>
                        <td>13.0 - 17.0 (Males)</td>
                    </tr>
                    <tr>
                        <td><strong>Total Leukocyte Count (WBC)</strong></td>
                        <td>6,500</td>
                        <td>/cumm</td>
                        <td>4,000 - 11,000</td>
                    </tr>
                    <tr>
                        <td><strong>Platelet Count</strong></td>
                        <td>2,10,000</td>
                        <td>/cumm</td>
                        <td>1,50,000 - 4,500,000</td>
                    </tr>
                    <tr>
                        <td><strong>Red Blood Cell (RBC) Count</strong></td>
                        <td>4.8</td>
                        <td>million/cumm</td>
                        <td>4.5 - 5.5</td>
                    </tr>
                    <tr>
                        <td><strong>Hematocrit (PCV)</strong></td>
                        <td>42.5</td>
                        <td>%</td>
                        <td>40.0 - 50.0</td>
                    </tr>
                </tbody>
            </table>
            <div style="font-size:0.75rem; color:#64748b; margin-top:20px;">
                <p><strong>Note:</strong> Automated cell counters calibrated against WHO standard controls. Kindly correlate clinically.</p>
            </div>
        `;
    } else if (reportType === 'ecg') {
        title.textContent = '12-LEAD ELECTROCARDIOGRAM (ECG)';
        content.innerHTML = `
            <div style="padding: 10px 0; font-size: 0.85rem; line-height:1.6;">
                <p><strong>Heart Rate:</strong> 72 beats per minute (BPM)</p>
                <p><strong>Rhythm:</strong> Normal Sinus Rhythm</p>
                <p><strong>PR Interval:</strong> 148 ms (Normal)</p>
                <p><strong>QRS Duration:</strong> 88 ms (Normal)</p>
                <p><strong>QT/QTc Interval:</strong> 390/410 ms (Normal)</p>
                <p><strong>Axis:</strong> Normal Axis (60 degrees)</p>
                
                <h4 style="margin-top: 20px; font-weight: 700; color: #1e3a8a;">Clinical Impression:</h4>
                <div style="border-left: 3px solid #0d9488; padding-left:12px; margin-top:8px; font-style:italic;">
                    <p>No acute ST-T segment modifications seen.</p>
                    <p>Normal ECG patterns. No indications of cardiac ischemia or arrhythmia.</p>
                </div>
            </div>
        `;
    } else if (reportType === 'lipid') {
        title.textContent = 'LIPID PROFILE / CHOLESTEROL PANEL';
        content.innerHTML = `
            <table class="results-table">
                <thead>
                    <tr>
                        <th>Test Parameter</th>
                        <th>Observed Value</th>
                        <th>Reference Unit</th>
                        <th>Desirable Ranges</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Total Cholesterol</strong></td>
                        <td>188</td>
                        <td>mg/dL</td>
                        <td>&lt; 200 (Desirable)</td>
                    </tr>
                    <tr>
                        <td><strong>HDL Cholesterol (Good)</strong></td>
                        <td>48</td>
                        <td>mg/dL</td>
                        <td>&gt; 40 (Optimal)</td>
                    </tr>
                    <tr>
                        <td><strong>LDL Cholesterol (Bad)</strong></td>
                        <td class="val-out-of-range">122 *</td>
                        <td>mg/dL</td>
                        <td>&lt; 100 (Optimal)</td>
                    </tr>
                    <tr>
                        <td><strong>Triglycerides</strong></td>
                        <td>140</td>
                        <td>mg/dL</td>
                        <td>&lt; 150 (Normal)</td>
                    </tr>
                    <tr>
                        <td><strong>VLDL Cholesterol</strong></td>
                        <td>28</td>
                        <td>mg/dL</td>
                        <td>5 - 30</td>
                    </tr>
                </tbody>
            </table>
            <div style="font-size:0.75rem; color:#64748b; margin-top:20px;">
                <p><strong>* Note:</strong> LDL levels are borderline high. Light aerobic cardiovascular exercises and lipid-balanced nutrition diets advised.</p>
            </div>
        `;
    }
}

/* ==========================================================================
   DIAGNOSTIC HOME COLLECTION / TEST CLICK TRIGGERS
   ========================================================================== */

function initDiagnosticTriggers() {
    const testCards = document.querySelectorAll('.diag-card');
    const deptSelect = document.getElementById('bookingDepartment');
    const docSelect = document.getElementById('bookingDoctor');

    testCards.forEach(card => {
        card.addEventListener('click', () => {
            const testName = card.getAttribute('data-diag');
            alert(`Booking initiated for diagnostic test: "${testName}". Pre-filling scheduling details.`);
            
            // Fill general diagnostics consult
            deptSelect.value = 'General Medicine';
            populateDoctorsDropdown('General Medicine', docSelect);

            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                document.getElementById('fullName').focus();
            }, 800);
        });
    });

    // Home Sample Collection CTA
    document.getElementById('btnHomeCollection').addEventListener('click', () => {
        alert("Preparing details for Home Sample Collection. Our support coordinator will contact you to assign a phlebotomist.");
        
        deptSelect.value = 'General Medicine';
        populateDoctorsDropdown('General Medicine', docSelect);

        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            document.getElementById('fullName').focus();
        }, 800);
    });
}

/* ==========================================================================
   SCROLL REVEAL (FADE-IN ANIMATIONS ON VIEWPORT INTERSECTION)
   ========================================================================== */

function initScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Unobserve once revealed
            }
        });
    }, observerOptions);

    revealItems.forEach(item => {
        observer.observe(item);
    });
}

/* ==========================================================================
   UTILITY FORMATTING FUNCTIONS
   ========================================================================== */

function formatDateStr(dateStr) {
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return dateObj.toLocaleDateString('en-US', options);
}

/* ==========================================================================
   SERVICE WORKER REGISTRATION (PERFORMANCE & OFFLINE OPTIMIZATION)
   ========================================================================== */

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registered successfully:', reg.scope))
            .catch(err => console.error('Service Worker registration failed:', err));
    });
}

