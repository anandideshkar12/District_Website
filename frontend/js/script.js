    /* ============================================================
       CUSTOM TOAST NOTIFICATION SYSTEM
    ============================================================ */
    function showToast(title, message, type = 'info') {
        const container = $('#customAlertContainer');
        if (container.length === 0) {
            $('body').append('<div id="customAlertContainer" style="position: fixed; top: 24px; right: 24px; z-index: 9999; display: flex; flex-direction: column; gap: 12px; max-width: 380px; width: calc(100% - 48px);"></div>');
        }
        
        let icon = 'ℹ️';
        let accentColor = '#6c4cff'; // brand purple
        if (type === 'success') {
            icon = '✅';
            accentColor = '#1ba672'; // success green
        } else if (type === 'error') {
            icon = '❌';
            accentColor = '#df3c3c'; // error red
        }
        
        const toastId = 'toast-' + Date.now();
        const html = `
            <div id="${toastId}" class="toast-card" style="background: #ffffff; border-left: 4px solid ${accentColor}; border-radius: 12px; padding: 16px; display: flex; align-items: flex-start; gap: 12px; transform: translateX(120%); opacity: 0; transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s;">
                <div style="font-size: 20px; line-height: 1;">${icon}</div>
                <div style="flex: 1;">
                    <h6 style="margin: 0 0 4px 0; font-weight: 700; font-size: 14px; color: #0e0c0c;">${title}</h6>
                    <p style="margin: 0; font-size: 12px; color: #696969; line-height: 1.4;">${message}</p>
                </div>
                <button onclick="$('#${toastId}').css('transform', 'translateX(120%)').css('opacity', '0'); setTimeout(() => $('#${toastId}').remove(), 300);" style="background: transparent; border: none; font-size: 14px; color: #999; cursor: pointer; padding: 0; line-height: 1;">✕</button>
            </div>
        `;
        
        $('#customAlertContainer').append(html);
        const toastEl = $('#' + toastId);
        
        // Slide in animation
        setTimeout(() => {
            toastEl.css('transform', 'translateX(0)').css('opacity', '1');
        }, 50);
        
        // Auto remove after 4.5 seconds
        setTimeout(() => {
            toastEl.css('transform', 'translateX(120%)').css('opacity', '0');
            setTimeout(() => {
                toastEl.remove();
            }, 300);
        }, 4500);
    }

    function escapeJsString(str) {
        if (!str) return '';
        return str.replace(/'/g, "\\'");
    }

    /* ============================================================
       PHONE NUMBER VALIDATION (live, as-you-type)
    ============================================================ */
    function validatePhoneNumber(rawValue, countryCode) {
        const digitsOnly = rawValue.replace(/\D/g, '');
        if (digitsOnly.length === 0) {
            return { valid: false, message: 'Mobile number is required' };
        }
        if (digitsOnly.length < 10) {
            return { valid: false, message: `Enter ${10 - digitsOnly.length} more digit${10 - digitsOnly.length === 1 ? '' : 's'} to complete the number` };
        }
        if (digitsOnly.length > 10) {
            return { valid: false, message: 'Mobile number should be exactly 10 digits' };
        }
        if (countryCode === '+91' && !/^[6-9]\d{9}$/.test(digitsOnly)) {
            return { valid: false, message: 'Enter a valid Indian mobile number starting with 6-9' };
        }
        return { valid: true, message: '' };
    }

    function setPhoneFieldState(state) {
        const input = document.getElementById('phoneNumberInput');
        const errorBox = document.getElementById('phoneErrorText');
        const errorMsg = document.getElementById('phoneErrorMsg');
        const helper = document.getElementById('phoneHelperText');

        input.classList.remove('input-invalid', 'input-valid');

        if (state === 'empty') {
            errorBox.classList.remove('show-error');
            helper.style.display = 'block';
            return;
        }
        if (state.valid) {
            input.classList.add('input-valid');
            errorBox.classList.remove('show-error');
            helper.style.display = 'block';
        } else {
            input.classList.add('input-invalid');
            errorMsg.textContent = state.message;
            errorBox.classList.add('show-error');
            helper.style.display = 'none';
        }
    }

    /* ============================================================
       DATA
    ============================================================ */
    let MOVIES = {
        'main-vaapas': { title:'Main Vaapas Aaunga', year:2026, cert:'UA16+', duration:'2h 12m', lang:'Hindi', genre:'Drama, Musical', poster:'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500', desc:'A soulful journey of a musician chasing home, memory, and a promise made long ago on a departing train.' },
        'haunted': { title:'Haunted: Echoes of the Past', year:2026, cert:'A', duration:'1h 58m', lang:'Hindi', genre:'Horror, Mystery', poster:'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=500', desc:'A family unravels a decades-old curse buried inside the walls of their newly inherited haveli.' },
        'hai-jawani': { title:'Hai Jawani Toh Ishq Hona Hai', year:2026, cert:'UA16+', duration:'2h 20m', lang:'Hindi', genre:'Romance, Comedy', poster:'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=500', desc:'Two rival wedding planners are forced to work the same big fat Indian wedding — chaos and sparks follow.' },
        'cocktail2': { title:'Cocktail 2', year:2026, cert:'A', duration:'2h 15m', lang:'Hindi', genre:'Romance, Drama', poster:'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=500', desc:'Old friendships are tested and new love is found on a sun-soaked getaway that changes three lives forever.' },
        'colony': { title:'Colony', year:2026, cert:'A', duration:'2h 04m', lang:'Korean', genre:'Sci-Fi, Thriller', poster:'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=500', desc:'Survivors of a sealed underground colony discover the surface world they were told no longer exists.' },
        'toystory5': { title:'Toy Story 5', year:2026, cert:'U', duration:'1h 47m', lang:'English', genre:'Animation, Family', poster:'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500', desc:'Woody, Buzz and the gang face their biggest challenge yet — a new generation of digital toys.' },
        'chaali-din': { title:'Chaali Din', year:2026, cert:'U', duration:'2h 02m', lang:'Punjabi', genre:'Comedy, Drama', poster:'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=500', desc:'A village elder gives his feuding sons forty days to fix their differences — or lose the family farm.' },
        'balan': { title:'Balan: The Boy', year:2026, cert:'UA16+', duration:'2h 09m', lang:'Malayalam', genre:'Drama, Fantasy', poster:'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=500', desc:'A shy boy discovers he can speak to the forest around his village, and must protect it from being sold.' },
    };

    let CINEMAS = [
        { name:'PVR E-Square', address:'University Road, Pune', distance:'1.2 km away', times:['11:00 AM','02:15 PM','05:30 PM','08:45 PM'] },
        { name:'Inox Amanora Town Centre', address:'Hadapsar, Pune', distance:'4.6 km away', times:['12:00 PM','03:30 PM','07:00 PM','10:15 PM'] },
        { name:'Cinepolis Westend Mall', address:'Aundh, Pune', distance:'3.1 km away', times:['10:30 AM','01:45 PM','06:15 PM','09:30 PM'] },
        { name:'PVR Phoenix Marketcity', address:'Viman Nagar, Pune', distance:'5.8 km away', times:['11:30 AM','02:45 PM','06:00 PM','09:15 PM'] },
    ];

    let SEAT_CATEGORIES = [
        { key:'silver', name:'Silver', sub:'Standard viewing, back rows', price:180 },
        { key:'gold', name:'Gold', sub:'Great view, center rows', price:280 },
        { key:'premium', name:'Premium Recliner', sub:'Extra legroom & recliner seats', price:450 },
    ];

    let EVENTS = {
        'glamup': {
            title:'Flipkart Glam Up 2026', venue:'KP Ground, Pune', dateLabel:'Sat, 12 Jul, 6:00 PM',
            image:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800',
            price:999, distance:'6.4 km away',
            about:'A dazzling evening of fashion, beauty pop-ups, and celebrity styling sessions bringing together the biggest names in Indian glam culture for one unforgettable night.',
            things:[['🌐','Event will be in English, Hindi'],['⏱️','Duration 4 Hours'],['🎟️','Ticket needed for all ages'],['ℹ️','Entry allowed for all ages'],['🏟️','Layout Outdoor'],['💺','Seating Standing only']],
            tickets:[
                { name:'General Entry', price:999, desc:'Access to the main ground and all stalls.' },
                { name:'Front Row Pass', price:2499, desc:'Priority front-row viewing plus a welcome kit.' },
                { name:'VIP Backstage', price:4999, desc:'Meet & greet access, VIP lounge and premium seating.' },
            ]
        },
        'qawwali': {
            title:'Jashn-e-Qawwali Live Night', venue:'Mahalaxmi Lawns, Pune', dateLabel:'Sun, 20 Jul, 7:30 PM',
            image:'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800',
            price:799, distance:'8.1 km away',
            about:'An enchanting night of soul-stirring Qawwali performances by renowned artists, celebrating the timeless tradition of Sufi music under open skies.',
            things:[['🌐','Event will be in Hindi, Urdu'],['⏱️','Duration 3 Hours'],['🎟️','Ticket needed for ages 10 and above'],['ℹ️','Entry allowed for all ages'],['🏟️','Layout Outdoor'],['💺','Seating Cross-legged & chairs']],
            tickets:[
                { name:'General Lawn', price:799, desc:'Open lawn seating on carpets.' },
                { name:'Premium Chair Seating', price:1599, desc:'Reserved chair seating closer to the stage.' },
            ]
        },
        'sunburn': {
            title:'Sunburn Arena Pune Drop', venue:'Osho Teerth Park Area, Pune', dateLabel:'Fri, 25 Jul, 8:00 PM',
            image:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800',
            price:1499, distance:'5.2 km away',
            about:'India\'s biggest EDM festival brand returns with a high-energy night of world-class DJs, immersive visuals, and a massive dance floor.',
            things:[['🌐','Event will be in English'],['⏱️','Duration 5 Hours'],['🎟️','Ticket needed for ages 18 and above'],['ℹ️','Entry allowed for ages 18 and above'],['🏟️','Layout Outdoor'],['💺','Seating Standing only']],
            tickets:[
                { name:'General Admission', price:1499, desc:'Entry to the main arena and dance floor.' },
                { name:'Couple Pass', price:2799, desc:'Entry for one male & one female guest.' },
                { name:'VIP Deck', price:5499, desc:'Elevated VIP viewing deck with dedicated bar.' },
            ]
        },
    };

    let BANNER = {
        movies: [
            { key:'main-vaapas', eyebrow:'UA16+ | Drama, Musical', kicker:'Now Showing' },
            { key:'hai-jawani', eyebrow:'UA16+ | Romance, Comedy', kicker:'Trending This Week' },
            { key:'cocktail2', eyebrow:'A | Romance, Drama', kicker:'New Release' },
        ],
        events: ['glamup','qawwali','sunburn'],
        activities: [
            { title:'ISKATE by Roseate', sub:'Fri, 3 Jul – Wed, 15 Jul, Multiple slots', venue:'ISKATE by Roseate, Gurugram', price:'₹1000 onwards', image:'https://images.unsplash.com/photo-1skate-placeholder?q=80&w=800' },
        ],
    };

    /* ============================================================
       BACKEND API  (Node + Express + MongoDB)
       The constants above are only an offline fallback; when the
       server is reachable they are replaced with data from MongoDB.
    ============================================================ */
    const API_BASE = (location.protocol === 'file:' || (location.port && location.port !== '5000'))
        ? 'http://localhost:5000/api'   // page opened from disk / another dev server
        : '/api';                       // page served by the Express server itself

    let authToken = null;
    try { authToken = localStorage.getItem('districtToken'); } catch (e) {}
    function saveToken(token) {
        authToken = token;
        try { token ? localStorage.setItem('districtToken', token) : localStorage.removeItem('districtToken'); } catch (e) {}
    }

    let SEAT_PRICING = { P: 300, other: 170 };
    let occupiedSeats = ["P-16", "P-15", "M-15", "M-14", "L-5", "L-4", "N-12", "L-12"];
    function seatPrice(seatId) {
        return seatId.split('-')[0] === 'P' ? SEAT_PRICING.P : SEAT_PRICING.other;
    }

    async function apiRequest(path, { method = 'GET', body, timeoutMs = 10000 } = {}) {
        const headers = { 'Content-Type': 'application/json' };
        if (authToken) headers['Authorization'] = 'Bearer ' + authToken;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), timeoutMs);
        try {
            const res = await fetch(API_BASE + path, { method, headers, signal: ctrl.signal, body: body ? JSON.stringify(body) : undefined });
            let data = null;
            try { data = await res.json(); } catch (e) {}
            if (!res.ok) {
                const err = new Error((data && data.message) || 'Request failed');
                err.status = res.status; err.data = data;
                throw err;
            }
            return data;
        } catch (err) {
            if (err.name === 'AbortError') throw new Error('The server took too long to respond.');
            if (err instanceof TypeError) throw new Error('Cannot reach the server. Please check your connection.');
            throw err;
        } finally { clearTimeout(timer); }
    }

    async function loadCatalogFromServer() {
        try {
            const d = await apiRequest('/bootstrap', { timeoutMs: 4000 });
            if (d.movies && Object.keys(d.movies).length) MOVIES = d.movies;
            if (d.events && Object.keys(d.events).length) EVENTS = d.events;
            if (Array.isArray(d.cinemas) && d.cinemas.length) CINEMAS = d.cinemas;
            if (Array.isArray(d.seatCategories) && d.seatCategories.length) SEAT_CATEGORIES = d.seatCategories;
            if (d.banner) BANNER = d.banner;
            if (d.seatPricing) SEAT_PRICING = d.seatPricing;
        } catch (err) {
            console.warn('Backend unavailable - using built-in demo data.', err.message);
        }
    }

    async function loadOccupiedSeats(movieKey, cinemaName, time) {
        try {
            const q = new URLSearchParams({ movieKey, cinemaName, time });
            const d = await apiRequest('/bookings/seats?' + q.toString(), { timeoutMs: 5000 });
            occupiedSeats = d.occupied;
        } catch (err) { /* keep the previous/default list */ }
    }

    /* ============================================================
       BANNER CAROUSEL
    ============================================================ */
    function buildMovieBannerSlide(movieKey, eyebrow) {
        const m = MOVIES[movieKey];
        return `
        <div class="hero-slide" data-key="${movieKey}">
            <div class="hero-slide-backdrop" style="background-image:url('${m.poster}')"></div>
            <div class="hero-slide-content">
                <div class="hero-eyebrow">${eyebrow}</div>
                <h1>${m.title}</h1>
                <div class="hero-meta">${m.cert} | ${m.genre}</div>
                <p class="hero-description">${m.desc}</p>
                <button class="hero-cta-button" onclick="openMovieDetail('${movieKey}')">Book now</button>
            </div>
            <div class="hero-slide-poster"><img src="${m.poster}" alt="${m.title}"></div>
        </div>`;
    }

    function buildEventBannerSlide(eventKey) {
        const e = EVENTS[eventKey];
        return `
        <div class="hero-slide" data-key="${eventKey}">
            <div class="hero-slide-backdrop" style="background-image:url('${e.image}')"></div>
            <div class="hero-slide-content">
                <div class="hero-eyebrow">${e.dateLabel}</div>
                <h1>${e.title}</h1>
                <div class="hero-meta">${e.venue}</div>
                <p class="hero-description">₹${e.price} onwards</p>
                <button class="hero-cta-button" onclick="openEventDetail('${eventKey}')">Book tickets</button>
            </div>
            <div class="hero-slide-poster"><img src="${e.image}" alt="${e.title}"></div>
        </div>`;
    }

    function buildActivityBannerSlide(a) {
        return `
        <div class="hero-slide" data-key="activity">
            <div class="hero-slide-backdrop" style="background-image:url('https://images.unsplash.com/photo-1skate?q=80&w=800'); background-color:#141415;"></div>
            <div class="hero-slide-content">
                <div class="hero-eyebrow">${a.sub}</div>
                <h1>${a.title}</h1>
                <div class="hero-meta">${a.venue}</div>
                <p class="hero-description">${a.price}</p>
                <button class="hero-cta-button" onclick="showToast('Coming Soon 🕒', 'Booking flow is coming soon for ${escapeJsString(a.title)}', 'info')">Book tickets</button>
            </div>
        </div>`;
    }

    function initCarousel(containerId, slidesHtmlArr) {
        const container = document.getElementById(containerId);
        if (!container) return;
        let html = slidesHtmlArr.join('');
        html += `<button class="carousel-arrow-button arrow-prev">&#8249;</button>`;
        html += `<button class="carousel-arrow-button arrow-next">&#8250;</button>`;
        html += `<div class="carousel-dots">` + slidesHtmlArr.map((_, i) => `<span class="carousel-dot" data-idx="${i}"></span>`).join('') + `</div>`;
        container.innerHTML = html;

        const slides = container.querySelectorAll('.hero-slide');
        const dots = container.querySelectorAll('.carousel-dot');
        let current = 0;
        let timer = null;

        function show(idx) {
            slides.forEach((s, i) => s.classList.toggle('slide-active', i === idx));
            dots.forEach((d, i) => d.classList.toggle('dot-active', i === idx));
            current = idx;
        }
        function next() { show((current + 1) % slides.length); }
        function prev() { show((current - 1 + slides.length) % slides.length); }
        function restart() { if (timer) clearInterval(timer); timer = setInterval(next, 4500); }

        container.querySelector('.arrow-next').addEventListener('click', () => { next(); restart(); });
        container.querySelector('.arrow-prev').addEventListener('click', () => { prev(); restart(); });
        dots.forEach(d => d.addEventListener('click', () => { show(parseInt(d.dataset.idx)); restart(); }));

        show(0);
        restart();
    }

    function initAllBanners() {
        initCarousel('movieBannerCarousel', BANNER.movies.map(b => buildMovieBannerSlide(b.key, b.eyebrow)));
        initCarousel('eventBannerCarousel', BANNER.events.map(k => buildEventBannerSlide(k)));
        initCarousel('activityBannerCarousel', BANNER.activities.map(a => buildActivityBannerSlide(a)));
        initCarousel('playBannerCarousel', [buildActivityBannerSlide({title:'Play Arena Pass', sub:'Fri, 3 Jul – Sun, 31 Aug, All day', venue:'Multiple venues, Pune', price:'₹499 onwards'})]);
    }

    /* ============================================================
       EVENTS GRID RENDER
    ============================================================ */
    function renderEventGrid() {
        const grid = document.getElementById('eventGridContainer');
        if (!grid) return;
        grid.innerHTML = Object.keys(EVENTS).map(key => {
            const e = EVENTS[key];
            return `
            <div class="col-md-4">
                <div class="card grid-item-card" onclick="openEventDetail('${key}')">
                    <img src="${e.image}" alt="Event">
                    <div class="card-body p-3">
                        <h6 class="fw-bold mb-1">${e.title}</h6>
                        <p class="text-muted small m-0">${e.venue}</p>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    /* ============================================================
       DETAIL OVERLAY NAVIGATION
    ============================================================ */
    let navStack = [];

    function showOverlay() { document.getElementById('detailOverlay').style.display = 'block'; window.scrollTo({top:0}); document.body.style.overflow='hidden'; }
    function hideOverlay() { document.getElementById('detailOverlay').style.display = 'none'; document.body.style.overflow=''; navStack = []; }

    function pushView(renderFn) {
        navStack.push(renderFn);
        renderFn();
        showOverlay();
    }

    document.getElementById('detailBackBtn').addEventListener('click', function() {
        navStack.pop();
        if (navStack.length === 0) { hideOverlay(); }
        else { navStack[navStack.length - 1](); }
    });

    /* ---------- MOVIE DETAIL PAGE ---------- */
    function openMovieDetail(movieKey) {
        pushView(() => renderMovieDetail(movieKey));
    }

    function renderMovieDetail(movieKey) {
        const m = MOVIES[movieKey];
        document.getElementById('detailTopTitle').textContent = m.title;
        document.getElementById('detailTopSub').textContent = m.cert + ' | ' + m.lang;

        const today = new Date(2026, 6, 3); // Fri 3 Jul 2026
        const dayLabels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
        let dateChips = '<div class="date-option month-label-chip">JUL</div>';
        for (let i = 0; i < 3; i++) {
            const d = new Date(today); d.setDate(today.getDate() + i);
            dateChips += `<div class="date-option ${i===0?'date-selected':''}"><div class="date-option-day">${d.getDate()}</div><div class="date-option-label">${dayLabels[d.getDay()]}</div></div>`;
        }

        let cinemaHtml = CINEMAS.map(c => `
            <div class="cinema-listing-card">
                <div class="cinema-listing-header">
                    <div>
                        <h6>${c.name}</h6>
                        <div class="cinema-listing-meta">${c.address} &nbsp;•&nbsp; ${c.distance} &nbsp;•&nbsp; Non-cancellable</div>
                    </div>
                </div>
                <div class="showtime-list">
                    ${c.times.map(t => `<button class="showtime-button" onclick="openSeatSelection('${movieKey}', '${escapeJsString(c.name)}', '${t}')">${t}</button>`).join('')}
                </div>
            </div>
        `).join('');

        document.getElementById('detailInner').innerHTML = `
            <div class="movie-detail-header">
                <div class="movie-detail-poster"><img src="${m.poster}" alt="${m.title}"></div>
                <div class="movie-detail-summary">
                    <h2>${m.title} <span style="color:var(--text-muted); font-weight:600; font-size:22px;">(${m.year})</span></h2>
                    <div class="movie-meta-line">${m.cert} &nbsp;|&nbsp; ${m.duration}</div>
                    <div class="movie-meta-line">${m.lang}</div>
                    <div class="movie-genre-line">${m.genre}</div>
                </div>
            </div>

            <div class="date-picker-row">${dateChips}</div>

            <div class="filter-chip-row mb-2">
                <span class="filter-chip active">⚡ Filters</span>
                <span class="filter-chip">ICE 2D</span>
                <span class="filter-chip">After 6 PM</span>
                <span class="filter-chip">Recliners</span>
                <span class="filter-chip">Wheelchair Friendly</span>
                <span class="filter-chip">Premium Seats</span>
            </div>

            <div class="seat-legend-row">
                <span>🎧 English subtitle</span>
                <span><span class="legend-swatch" style="background:#141415"></span>Available</span>
                <span><span class="legend-swatch" style="background:#e6b800"></span>Filling fast</span>
                <span><span class="legend-swatch" style="background:#e04b4b"></span>Almost full</span>
            </div>

            ${cinemaHtml}
        `;
    }

    /* ---------- SEAT SELECTION PAGE ---------- */
    let selectedSeats = []; // Array of seat IDs like "P-12", "N-8", etc.

    async function openSeatSelection(movieKey, cinemaName, time) {
        selectedSeats = [];
        await loadOccupiedSeats(movieKey, cinemaName, time);
        pushView(() => renderSeatSelection(movieKey, cinemaName, time));
    }

    function toggleSeatSelect(seatId) {
        const idx = selectedSeats.indexOf(seatId);
        if (idx > -1) {
            selectedSeats.splice(idx, 1);
            $(`#seat-${seatId}`).removeClass('seat-selected');
        } else {
            selectedSeats.push(seatId);
            $(`#seat-${seatId}`).addClass('seat-selected');
        }
        
        // Calculate prices dynamically
        let totalAmt = selectedSeats.reduce((sum, sid) => sum + seatPrice(sid), 0);
        
        updateSeatUI(totalAmt);
    }

    function updateSeatUI(totalAmt = 0) {
        const count = selectedSeats.length;
        document.getElementById('seatTotalAmt').textContent = '₹' + totalAmt;
        document.getElementById('seatTotalLabel').textContent = count + ' ticket' + (count === 1 ? '' : 's');
        const proceedBtn = document.getElementById('seatProceedBtn');
        proceedBtn.disabled = count === 0;
        proceedBtn.textContent = count === 0 ? 'Select seats' : 'Pay ₹' + totalAmt;
    }

    function renderSeatSelection(movieKey, cinemaName, time) {
        const m = MOVIES[movieKey];
        document.getElementById('detailTopTitle').textContent = m.title;
        document.getElementById('detailTopSub').textContent = cinemaName + ' • ' + time;

        const occupiedList = occupiedSeats;
        const isOccupied = (row, num) => occupiedList.includes(`${row}-${num}`);
        
        // Render Row P (Recliner)
        let reclinerSeatsHtml = '';
        for (let num = 19; num >= 1; num--) {
            const seatId = `P-${num}`;
            if (isOccupied('P', num)) {
                reclinerSeatsHtml += `<div class="seat-btn seat-occupied">✕</div>`;
            } else {
                const isSelected = selectedSeats.includes(seatId);
                reclinerSeatsHtml += `<div class="seat-btn seat-available ${isSelected ? 'seat-selected' : ''}" id="seat-${seatId}" onclick="toggleSeatSelect('${seatId}')">${num}</div>`;
            }
        }
        
        // Render Gold Rows (N, M, L)
        const renderGoldRow = (rowLetter) => {
            let rowHtml = '';
            for (let num = 17; num >= 1; num--) {
                const seatId = `${rowLetter}-${num}`;
                if (isOccupied(rowLetter, num)) {
                    rowHtml += `<div class="seat-btn seat-occupied">✕</div>`;
                } else {
                    const isSelected = selectedSeats.includes(seatId);
                    rowHtml += `<div class="seat-btn seat-available ${isSelected ? 'seat-selected' : ''}" id="seat-${seatId}" onclick="toggleSeatSelect('${seatId}')">${num}</div>`;
                }
                // Add aisle gap after seat 9 (so between 9 and 8)
                if (num === 9) {
                    rowHtml += `<div class="seat-aisle-gap"></div>`;
                }
            }
            return rowHtml;
        };

        const rowNHtml = renderGoldRow('N');
        const rowMHtml = renderGoldRow('M');
        const rowLHtml = renderGoldRow('L');

        document.getElementById('detailInner').innerHTML = `
            <div class="ticket-page-header">
                <h4>${m.title}</h4>
                <p>${cinemaName} • ${time}</p>
            </div>
            
            <div class="text-center text-muted small mb-4">
                <span>📱 Drag or swipe horizontally to view the full seat map if it overflows.</span>
            </div>

            <div class="seat-grid-container">
                <div class="seat-grid-scroll-wrapper">
                    <div class="seat-grid-inner">
                        <!-- RECLINER CATEGORY -->
                        <div class="seat-category-header">RECLINER : ₹300</div>
                        <div class="seat-row">
                            <span class="seat-row-label">P</span>
                            ${reclinerSeatsHtml}
                            <span class="seat-row-label">P</span>
                        </div>

                        <!-- GOLD CATEGORY -->
                        <div class="seat-category-header">GOLD : ₹170</div>
                        <div class="seat-row">
                            <span class="seat-row-label">N</span>
                            ${rowNHtml}
                            <span class="seat-row-label">N</span>
                        </div>
                        <div class="seat-row">
                            <span class="seat-row-label">M</span>
                            ${rowMHtml}
                            <span class="seat-row-label">M</span>
                        </div>
                        <div class="seat-row">
                            <span class="seat-row-label">L</span>
                            ${rowLHtml}
                            <span class="seat-row-label">L</span>
                        </div>

                        <!-- SCREEN INDICATOR -->
                        <div class="screen-indicator">
                            <div class="screen-arc"></div>
                            <div class="screen-text">All eyes this way</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Seat Legend -->
            <div class="seat-legend-row justify-content-center my-4">
                <span><span class="legend-dot" style="border: 1.5px solid #a8c5ff; background: #ffffff; width: 14px; height: 14px; border-radius: 4px; display: inline-block; vertical-align: middle; margin-right: 6px;"></span>Available</span>
                <span><span class="legend-dot" style="background: #f0f0f0; border: 1.5px solid #e0e0e0; width: 14px; height: 14px; border-radius: 4px; display: inline-block; vertical-align: middle; margin-right: 6px; text-align: center; line-height: 10px; font-size: 8px; color: #b0b0b0;">✕</span>Occupied</span>
                <span><span class="legend-dot" style="background: var(--brand-purple); width: 14px; height: 14px; border-radius: 4px; display: inline-block; vertical-align: middle; margin-right: 6px;"></span>Selected</span>
            </div>

            <div style="height:90px;"></div>

            <div class="checkout-bar">
                <div class="checkout-total">
                    <span id="seatTotalAmt">₹0</span>
                    <small id="seatTotalLabel">0 tickets</small>
                </div>
                <button class="checkout-button" id="seatProceedBtn" disabled onclick="confirmSeatBooking('${movieKey}', '${escapeJsString(cinemaName)}', '${time}')">Select seats</button>
            </div>
        `;
        updateSeatUI();
    }

    async function confirmSeatBooking(movieKey, cinemaName, time) {
        const m = MOVIES[movieKey];
        const btn = document.getElementById('seatProceedBtn');
        if (btn) { btn.disabled = true; btn.textContent = 'Booking...'; }
        try {
            const { booking } = await apiRequest('/bookings/movie', {
                method: 'POST',
                body: { movieKey, cinemaName, time, seats: selectedSeats }
            });
            showToast("Booking Confirmed! 🎉", `Successfully booked ${booking.ticketCount} ticket(s) for "${m.title}" at ${cinemaName} (${time}). Total: ₹${booking.totalAmount}`, "success");
            hideOverlay();
        } catch (err) {
            showToast(err.status === 409 ? "Seats unavailable ❌" : "Booking Failed ❌", err.message, "error");
            if (err.status === 409) {
                await loadOccupiedSeats(movieKey, cinemaName, time);
                selectedSeats = selectedSeats.filter(sid => !occupiedSeats.includes(sid));
                renderSeatSelection(movieKey, cinemaName, time);
                updateSeatUI(selectedSeats.reduce((sum, sid) => sum + seatPrice(sid), 0));
            } else if (btn) {
                btn.disabled = false;
                updateSeatUI(selectedSeats.reduce((sum, sid) => sum + seatPrice(sid), 0));
            }
        }
    }

    /* ---------- EVENT DETAIL PAGE ---------- */
    function openEventDetail(eventKey) {
        pushView(() => renderEventDetail(eventKey));
    }

    function renderEventDetail(eventKey) {
        const e = EVENTS[eventKey];
        document.getElementById('detailTopTitle').textContent = e.title;
        document.getElementById('detailTopSub').textContent = e.venue;

        const thingsHtml = e.things.map(t => `<div class="event-info-item"><span class="event-info-icon">${t[0]}</span>${t[1]}</div>`).join('');

        document.getElementById('detailInner').innerHTML = `
            <div class="event-hero-banner">
                <img src="${e.image}" alt="${e.title}">
                <div class="event-hero-overlay"><h2>${e.title}</h2></div>
            </div>
            <div class="row g-4">
                <div class="col-md-8">
                    <div class="text-muted small mb-2">${e.dateLabel}</div>
                    <h3 class="fw-bold mb-3">${e.title}</h3>
                    <h5 class="fw-bold mt-4 mb-2">About</h5>
                    <p style="color:#444; line-height:1.7;">${e.about}</p>
                    <h5 class="fw-bold mt-4 mb-2">Things to know</h5>
                    <div class="event-info-grid">${thingsHtml}</div>
                </div>
                <div class="col-md-4">
                    <div class="event-booking-card">
                        <div class="event-offer-banner">🏷️ 15% OFF up to ₹8000 &nbsp;·&nbsp; 1 offer</div>
                        <div class="booking-price-row">
                            <div class="booking-price-amount">₹${e.price} <small>onwards</small></div>
                            <button class="hero-cta-button" style="padding:11px 22px;" onclick="openTicketSelection('${eventKey}')">Book Tickets</button>
                        </div>
                        <div class="event-detail-line">
                            <span>📍</span>
                            <div><div class="event-detail-title">${e.venue}</div><div class="event-detail-subtitle">${e.distance}</div></div>
                        </div>
                        <div class="event-detail-line">
                            <span>🕒</span>
                            <div><div class="event-detail-title">${e.dateLabel}</div><div class="event-detail-subtitle">View full schedule & timeline</div></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /* ---------- TICKET SELECTION PAGE (Events) ---------- */
    let ticketState = {};

    function openTicketSelection(eventKey) {
        const e = EVENTS[eventKey];
        ticketState = {};
        e.tickets.forEach((t, i) => ticketState[i] = 0);
        pushView(() => renderTicketSelection(eventKey));
    }

    function ticketTotal(eventKey) {
        const e = EVENTS[eventKey];
        return e.tickets.reduce((sum, t, i) => sum + ticketState[i] * t.price, 0);
    }
    function ticketCount() {
        return Object.values(ticketState).reduce((a, b) => a + b, 0);
    }

    function changeTicketQty(eventKey, idx, delta) {
        const newVal = ticketState[idx] + delta;
        if (newVal < 0 || newVal > 10) return;
        ticketState[idx] = newVal;
        updateTicketUI(eventKey);
    }

    function updateTicketUI(eventKey) {
        const e = EVENTS[eventKey];
        e.tickets.forEach((t, i) => {
            const wrap = document.getElementById('ticketctrl-' + i);
            if (!wrap) return;
            if (ticketState[i] === 0) {
                wrap.innerHTML = `<button class="ticket-add-button" onclick="changeTicketQty('${eventKey}', ${i}, 1)">ADD</button>`;
            } else {
                wrap.innerHTML = `
                    <div class="quantity-stepper">
                        <button class="stepper-button" onclick="changeTicketQty('${eventKey}', ${i}, -1)">−</button>
                        <span class="stepper-count">${ticketState[i]}</span>
                        <button class="stepper-button" onclick="changeTicketQty('${eventKey}', ${i}, 1)">+</button>
                    </div>`;
            }
        });
        const total = ticketTotal(eventKey);
        const count = ticketCount();
        document.getElementById('ticketTotalAmt').textContent = '₹' + total;
        document.getElementById('ticketTotalLabel').textContent = count + ' ticket' + (count === 1 ? '' : 's');
        const proceedBtn = document.getElementById('ticketProceedBtn');
        proceedBtn.disabled = count === 0;
        proceedBtn.textContent = count === 0 ? 'Select tickets' : 'Pay ₹' + total;
    }

    function renderTicketSelection(eventKey) {
        const e = EVENTS[eventKey];
        document.getElementById('detailTopTitle').textContent = e.title;
        document.getElementById('detailTopSub').textContent = e.dateLabel + ' • ' + e.venue;

        const cards = e.tickets.map((t, i) => `
            <div class="ticket-option-card">
                <div class="ticket-option-top">
                    <div>
                        <h6>${t.name}</h6>
                        <div class="ticket-option-price">₹${t.price}</div>
                    </div>
                    <div id="ticketctrl-${i}"><button class="ticket-add-button" onclick="changeTicketQty('${eventKey}', ${i}, 1)">ADD</button></div>
                </div>
                <div class="ticket-option-desc">${t.desc}</div>
            </div>
        `).join('');

        document.getElementById('detailInner').innerHTML = `
            <div class="ticket-page-header">
                <h4>${e.title}</h4>
                <p>${e.dateLabel} • ${e.venue}</p>
            </div>
            <h5 class="fw-bold mb-3">Choose tickets</h5>
            ${cards}
            <div style="height:90px;"></div>
            <div class="checkout-bar">
                <div class="checkout-total">
                    <span id="ticketTotalAmt">₹0</span>
                    <small id="ticketTotalLabel">0 tickets</small>
                </div>
                <button class="checkout-button" id="ticketProceedBtn" disabled onclick="confirmTicketBooking('${eventKey}')">Select tickets</button>
            </div>
        `;
        updateTicketUI(eventKey);
    }

    async function confirmTicketBooking(eventKey) {
        const e = EVENTS[eventKey];
        const btn = document.getElementById('ticketProceedBtn');
        if (btn) { btn.disabled = true; btn.textContent = 'Booking...'; }
        try {
            const tickets = Object.entries(ticketState)
                .filter(([, qty]) => qty > 0)
                .map(([index, qty]) => ({ index: Number(index), qty }));
            const { booking } = await apiRequest('/bookings/event', { method: 'POST', body: { eventKey, tickets } });
            showToast("Booking Confirmed! 🎉", `Successfully booked ${booking.ticketCount} ticket(s) for "${e.title}". Total: ₹${booking.totalAmount}`, "success");
            hideOverlay();
        } catch (err) {
            showToast("Booking Failed ❌", err.message, "error");
            updateTicketUI(eventKey);
        }
    }

    /* ============================================================
       PAGE INIT / EXISTING BEHAVIOUR
    ============================================================ */
    $(document).ready(function() {
        loadCatalogFromServer().then(() => {
            renderEventGrid();
            initAllBanners();
        });

        $(document).on('click', '.movie-poster-card', function() {
            const id = $(this).data('movie-id');
            if (id) openMovieDetail(id);
        });

        $('.nav-tab-link').on('click', function(e) {
            e.preventDefault();
            let clickedTab = $(this).data('panel');
            $('.nav-pill-link').removeClass('active');
            $(`.nav-pill-link[data-panel="${clickedTab}"]`).addClass('active');
            $('.content-panel').removeClass('panel-visible').hide();
            $('#' + clickedTab).fadeIn(220).addClass('panel-visible');
            window.scrollTo({top: 0, behavior: 'smooth'});
        });

        $('#openLocationBtn').click(function() {
            $('#locationSelectionBox').css('display', 'flex').hide().fadeIn(200);
        });
        $('#closeLocationBtn, #locationSelectionBox').click(function(e) {
            if (e.target === this) { $('#locationSelectionBox').fadeOut(150); }
        });
        $('.city-select-option').click(function() {
            let chosenCity = $(this).data('city');
            let chosenState = $(this).data('state');
            $('#displayCityText').text(chosenCity);
            $('#displayStateText').text(chosenState);
            $('#locationSelectionBox').fadeOut(150);
        });
        /*Geolocation API to detect city from browser*/
        $('#runBrowserGeoAction').click(function() {
            if (!navigator.geolocation) {
                showToast("Location Error ❌", "Location features are not supported by this browser.", "error");
                return;
            }
            $(this).text("Finding city... 🔄");
            navigator.geolocation.getCurrentPosition(
                async function(pos) {
                    let latCoord = pos.coords.latitude, lonCoord = pos.coords.longitude;
                    try {
                        let webResponse = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latCoord}&lon=${lonCoord}`);
                        let jsonOutput = await webResponse.json();
                        let detectedCity = jsonOutput.address.city || jsonOutput.address.town || jsonOutput.address.village || "Pune";
                        let detectedState = jsonOutput.address.state || "Maharashtra";
                        $('#displayCityText').text(detectedCity);
                        $('#displayStateText').text(detectedState);
                        $('#locationSelectionBox').fadeOut(150);
                    } catch (err) {
                        showToast("Location Error ❌", "Could not update from map servers.", "error");
                    }
                    finally { $('#runBrowserGeoAction').text("🔮 Use Current Location"); }
                },
                function() {
                    showToast("Location Error ❌", "Location access denied.", "error");
                    $('#runBrowserGeoAction').text("🔮 Use Current Location");
                }
            );
        });

        let currentUser = null;

        function renderHeaderProfileIcon() {
            const btn = $('#openLoginMenuBtn');
            if (currentUser) {
                btn.html(`<div class="header-avatar-chip">${currentUser.initial}</div>`);
            } else {
                btn.html('<span id="headerProfileIconDefault">👤</span>');
            }
        }

        function openProfileDrawer() {
            if (!currentUser) return;
            $('#profileDrawerAvatar').text(currentUser.initial);
            $('#profileDrawerName').text(currentUser.name);
            $('#profileDrawerPhone').text(currentUser.phone);
            $('#profileDrawerBackdrop').css('display', 'block');
            requestAnimationFrame(() => $('#profileDrawerBackdrop').addClass('drawer-open'));
        }

        function closeProfileDrawer() {
            $('#profileDrawerBackdrop').removeClass('drawer-open');
            setTimeout(() => $('#profileDrawerBackdrop').css('display', 'none'), 300);
        }

        // Restore the logged-in session after a page refresh
        if (authToken) {
            apiRequest('/auth/me', { timeoutMs: 5000 })
                .then(d => { currentUser = d.user; renderHeaderProfileIcon(); })
                .catch(err => { if (err.status === 401) saveToken(null); });
        }

        $('#openLoginMenuBtn').click(function() {
            if (currentUser) { openProfileDrawer(); }
            else { $('#accountLoginScreen').css('display', 'flex').hide().fadeIn(200); }
        });
        $('#closeLoginMenuBtn, #accountLoginScreen').click(function(e) {
            if (e.target === this || e.target.id === 'closeLoginMenuBtn') { $('#accountLoginScreen').fadeOut(150); }
        });

        $('#closeProfileDrawerBtn').click(closeProfileDrawer);
        $('#profileDrawerBackdrop').click(function(e) {
            if (e.target === this) { closeProfileDrawer(); }
        });

        // Mobile Nav Drawer handlers
        function openMobileNavDrawer() {
            $('#mobileNavDrawerBackdrop').css('display', 'block');
            requestAnimationFrame(() => $('#mobileNavDrawerBackdrop').addClass('drawer-open'));
        }
        function closeMobileNavDrawer() {
            $('#mobileNavDrawerBackdrop').removeClass('drawer-open');
            setTimeout(() => $('#mobileNavDrawerBackdrop').css('display', 'none'), 300);
        }
        $('#mobileNavToggleBtn').click(openMobileNavDrawer);
        $('#closeMobileNavDrawerBtn').click(closeMobileNavDrawer);
        $('#mobileNavDrawerBackdrop').click(function(e) {
            if (e.target === this) { closeMobileNavDrawer(); }
        });
        $(document).on('click', '.mobile-nav-item', function() {
            closeMobileNavDrawer();
            $('.mobile-nav-item').removeClass('active');
            $(this).addClass('active');
        });

        $('#viewBookingsRow').click(async () => {
            try {
                const { bookings } = await apiRequest('/bookings/me');
                if (!bookings.length) {
                    showToast("My Bookings 📋", "Your bookings will show up here once you make one!", "info");
                    return;
                }
                const last = bookings[0];
                showToast("My Bookings 📋", `You have ${bookings.length} booking(s). Latest: "${last.title}" · ₹${last.totalAmount} · Ref ${last.bookingRef}`, "info");
            } catch (err) {
                showToast("My Bookings 📋", err.message, "error");
            }
        });
        $('#chatSupportRow').click(() => showToast("Support Chat 💬", "Support chat is coming soon. Stay tuned!", "info"));
        $('#termsRow').click(() => showToast("Terms & Conditions ❓", "Terms & Conditions details are coming soon.", "info"));
        $('#privacyRow').click(() => showToast("Privacy Policy 📄", "Privacy Policy details are coming soon.", "info"));
        $('#logoutRow').click(function() {
            currentUser = null;
            saveToken(null);
            renderHeaderProfileIcon();
            closeProfileDrawer();
            showToast("Logged Out 🚪", "Successfully logged out of your account.", "info");
        });

        // Live phone number validation as the person types
        $('#phoneNumberInput').on('input', function() {
            let digitsOnly = this.value.replace(/\D/g, '').slice(0, 10);
            this.value = digitsOnly;
            const code = $('#phoneCodeSelect').val();
            if (digitsOnly.length === 0) { setPhoneFieldState('empty'); return; }
            const result = validatePhoneNumber(digitsOnly, code);
            if (!result.valid && digitsOnly.length < 10) {
                setPhoneFieldState('empty');
            } else {
                setPhoneFieldState(result);
            }
        });
        $('#phoneNumberInput').on('blur', function() {
            const code = $('#phoneCodeSelect').val();
            const result = validatePhoneNumber(this.value, code);
            setPhoneFieldState(this.value.length === 0 ? 'empty' : result);
        });
        $('#phoneCodeSelect').on('change', function() {
            const input = document.getElementById('phoneNumberInput');
            if (input.value.length > 0) {
                const result = validatePhoneNumber(input.value, this.value);
                setPhoneFieldState(result);
            }
        });

        $('#mobileFormSubmit').submit(function(e) {
            e.preventDefault();
            const input = document.getElementById('phoneNumberInput');
            const code = $('#phoneCodeSelect').val();
            const result = validatePhoneNumber(input.value, code);

            if (!result.valid) {
                setPhoneFieldState(result);
                input.focus();
                showToast("Validation Error ❌", result.message, "error");
                return;
            }

            const submitBtn = document.getElementById('loginSubmitBtn');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending OTP...';

            const formEl = this;
            apiRequest('/auth/login', { method: 'POST', body: { countryCode: code, phone: input.value } })
                .then(data => {
                    saveToken(data.token);
                    currentUser = data.user;
                    renderHeaderProfileIcon();
                    $('#accountLoginScreen').fadeOut(150, () => {
                        openProfileDrawer();
                        showToast("Welcome! 🎉", "You have successfully logged in.", "success");
                    });
                    formEl.reset();
                    setPhoneFieldState('empty');
                })
                .catch(err => showToast("Login Failed ❌", err.message, "error"))
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                });
        });
    });
