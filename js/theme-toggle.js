// Dynamic Theme Toggle, SOS Emergency, Member Drawer & Creator About Modal Injector
window.addEventListener('DOMContentLoaded', () => {
  const isSubDir = window.location.pathname.includes('/html/');
  // 1. Inject Background Slideshow and Gradient Overlay
  const slideshowDiv = document.createElement('div');
  slideshowDiv.className = 'bg-slideshow';

  const overlayDiv = document.createElement('div');
  overlayDiv.className = 'bg-gradient-overlay';

  document.body.prepend(overlayDiv);
  document.body.prepend(slideshowDiv);

  // 2. Inject CSS Styles for Floating Buttons and Widgets
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .theme-toggle-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      background: linear-gradient(135deg, #ff9933 0%, #ff7b00 100%);
      border: 1px solid rgba(255,255,255,0.2);
      color: white;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      transition: all 0.3s ease;
    }
    .theme-toggle-btn:hover {
      transform: scale(1.1) rotate(15deg);
      box-shadow: 0 6px 25px rgba(255, 123, 0, 0.4);
    }
    .sos-toggle-btn {
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 9999;
      background: linear-gradient(135deg, #ef4444, #b91c1c);
      border: 1px solid rgba(255,255,255,0.2);
      color: white;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      box-shadow: 0 4px 20px rgba(239, 68, 68, 0.4);
      transition: all 0.3s ease;
    }
    .sos-toggle-btn:hover {
      transform: scale(1.1) rotate(-10deg);
      box-shadow: 0 6px 25px rgba(239, 68, 68, 0.6);
    }
    .portal-toggle-btn {
      position: fixed;
      top: 140px;
      right: 20px;
      z-index: 9999;
      background: linear-gradient(135deg, #fbbf24, #d97706);
      border: 1px solid rgba(255,255,255,0.2);
      color: white;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      box-shadow: 0 4px 20px rgba(251, 191, 36, 0.4);
      transition: all 0.3s ease;
    }
    .portal-toggle-btn:hover {
      transform: scale(1.1) rotate(10deg);
      box-shadow: 0 6px 25px rgba(251, 191, 36, 0.6);
    }
    .portal-drawer {
      position: fixed;
      right: -400px;
      width: 380px;
      height: 100vh;
      top: 0;
      background: rgba(8, 13, 26, 0.96);
      backdrop-filter: blur(25px);
      border-left: 1px solid rgba(255, 255, 255, 0.08);
      z-index: 10000;
      box-shadow: -10px 0 30px rgba(0,0,0,0.6);
      transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      padding: 30px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      color: #f8fafc;
      font-family: 'Inter', sans-serif;
    }
    body.light-theme .portal-drawer {
      background: rgba(248, 250, 252, 0.96);
      border-left: 1px solid rgba(15, 23, 42, 0.1);
      box-shadow: -10px 0 30px rgba(0,0,0,0.1);
      color: #0f172a;
    }
    .portal-drawer.open {
      right: 0;
    }
    .portal-drawer-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      padding-bottom: 15px;
      margin-bottom: 25px;
    }
    body.light-theme .portal-drawer-header {
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    }
    
    .sos-global-modal {
      position: fixed;
      inset: 0;
      background: rgba(8, 13, 26, 0.85);
      backdrop-filter: blur(8px);
      z-index: 10001;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: 'Inter', sans-serif;
    }
    .sos-modal-content {
      background: #0f172a;
      border: 1px solid #ef4444;
      box-shadow: 0 0 25px rgba(239, 68, 68, 0.4);
      border-radius: 24px;
      max-width: 500px;
      width: 100%;
      padding: 35px;
      box-sizing: border-box;
      color: white;
      transition: all 0.3s ease;
    }
    body.light-theme .sos-modal-content {
      background: white;
      color: #0f172a;
      border: 1px solid rgba(239, 68, 68, 0.5);
    }

    .emergency-card {
      background: rgba(15, 23, 42, 0.98);
      border: 1px solid rgba(239, 68, 68, 0.5);
      border-radius: 16px;
      padding: 25px;
      position: relative;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
      font-family: 'Inter', sans-serif;
    }
    body.light-theme .emergency-card {
      background: white;
      border-color: rgba(239, 68, 68, 0.3);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }

    .global-notification-banner {
      position: fixed;
      top: 25px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 100000;
      padding: 12px 24px;
      border-radius: 12px;
      font-weight: bold;
      color: white;
      box-shadow: 0 8px 30px rgba(0,0,0,0.5);
      display: none;
      font-family: 'Inter', sans-serif;
      animation: bannerSlideIn 0.3s ease;
    }
    @keyframes bannerSlideIn {
      from { top: -50px; opacity: 0; }
      to { top: 25px; opacity: 1; }
    }

    /* Creator Modal CSS */
    .creator-modal-content {
      background: rgba(8, 13, 26, 0.98);
      border: 1.5px solid var(--accent-blue);
      box-shadow: var(--shadow-glow);
      border-radius: 24px;
      max-width: 600px;
      width: 100%;
      padding: 35px;
      box-sizing: border-box;
      color: white;
      animation: modalSlideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      font-family: 'Inter', sans-serif;
    }
    body.light-theme .creator-modal-content {
      background: white;
      color: #0f172a;
      border-color: rgba(0, 240, 255, 0.6);
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    }
    @keyframes modalSlideUp {
      from { transform: translateY(50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .creator-profile-card {
      display: flex;
      gap: 25px;
      align-items: center;
      margin-bottom: 25px;
    }
    @media (max-width: 576px) {
      .creator-profile-card {
        flex-direction: column;
        text-align: center;
      }
    }
    .creator-img {
      width: 130px;
      height: 130px;
      object-fit: cover;
      border-radius: 50%;
      border: 3px solid var(--accent-blue);
      box-shadow: var(--shadow-glow);
    }
    .creator-skill-tag {
      background: rgba(0, 240, 255, 0.1);
      border: 1px solid rgba(0, 240, 255, 0.2);
      color: var(--accent-blue);
      padding: 5px 10px;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      display: inline-block;
      margin: 3px;
    }
  `;
  document.head.appendChild(styleEl);

  // 3. Create and Inject Theme Toggle Button
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'theme-toggle-btn';
  toggleBtn.setAttribute('title', 'Toggle Light/Dark Theme');

  const sunIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></svg>`;
  const moonIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    toggleBtn.innerHTML = moonIcon;
  } else {
    toggleBtn.innerHTML = sunIcon;
  }

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    if (isLight) {
      toggleBtn.innerHTML = moonIcon;
      localStorage.setItem('theme', 'light');
    } else {
      toggleBtn.innerHTML = sunIcon;
      localStorage.setItem('theme', 'dark');
    }
  });
  document.body.appendChild(toggleBtn);

  // 4. Create and Inject SOS Button
  const sosBtn = document.createElement('button');
  sosBtn.className = 'sos-toggle-btn';
  sosBtn.setAttribute('title', 'Trigger Emergency SOS / Report Incident');
  sosBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`;
  sosBtn.addEventListener('click', openSOSModal);
  document.body.appendChild(sosBtn);

  // 5. Create and Inject Owner Portal Button
  const portalBtn = document.createElement('button');
  portalBtn.className = 'portal-toggle-btn';
  portalBtn.setAttribute('title', 'Owner Admin Console');
  portalBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path></svg>`;
  portalBtn.addEventListener('click', () => { window.location.href = isSubDir ? 'owner.html' : 'html/owner.html'; });
  document.body.appendChild(portalBtn);

  // 6. Inject Quick Portal Drawer
  const drawer = document.createElement('div');
  drawer.className = 'portal-drawer';
  drawer.id = 'portal-quick-drawer';
  document.body.appendChild(drawer);

  // 7. Inject SOS Global Modal
  const sosModal = document.createElement('div');
  sosModal.className = 'sos-global-modal';
  sosModal.id = 'sos-global-modal';
  document.body.appendChild(sosModal);
  resetSOSModalHTML();

  // 8. Inject Creator Profile Modal creater profile in footer 
  const creatorModal = document.createElement('div');
  creatorModal.className = 'sos-global-modal';
  creatorModal.id = 'creator-profile-modal';
  creatorModal.innerHTML = `
    <div class="creator-modal-content">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:12px; margin-bottom:20px;">
        <h3 style="margin:0; font-family:'Montserrat', sans-serif; font-size:1.3rem; color:var(--accent-blue);">🙋‍♂️ Creator Profile Card</h3>
        <button onclick="closeCreatorModal()" style="background:none; border:none; color:inherit; font-size:1.5rem; cursor:pointer;">&times;</button>
      </div>

      <div class="creator-profile-card">
        <img src="${isSubDir ? '../' : ''}images/IMG_20240705_143716.jpg" alt="Shoubhik Bhattacharya" class="creator-img">
        <div style="flex-grow:1; text-align:left;">
          <h4 style="margin:0 0 5px 0; font-size:1.4rem; font-family:'Montserrat', sans-serif;">Shoubhik Bhattacharya</h4>
          <p style="color:var(--accent-blue); font-weight:bold; font-size:0.85rem; margin:0 0 10px 0;">B.Tech in Computer Science & Engineering (Gaming Technology) @ VIT Bhopal</p>
          <div style="display:flex; gap:10px;">
            <a href="https://www.linkedin.com/in/shoubhik-bhattacharya-8b4099324/" target="_blank" class="social-btn linkedin-btn" style="padding:6px 12px; font-size:0.8rem;">LinkedIn</a>
            <a href="https://github.com/Shoubhik95" target="_blank" class="social-btn github-btn" style="padding:6px 12px; font-size:0.8rem;">GitHub</a>
          </div>
        </div>
      </div>

      <p style="color:var(--text-secondary); font-size:0.9rem; line-height:1.6; margin-bottom:20px;">
        Hello! I am a developer passionate about building interactive experiences that combine creativity with technology. 
        This platform is my tribute to the incredible heritage, natural beauty, and cultural diversity of Bharat (chhattisgarh). 
        It serves as a comprehensive digital portal guiding travellers to popular locations, booking stays, tracking hidden trails, and verifying health passes.
      </p>

      <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:15px; text-align:left; margin-bottom:20px;">
        <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); padding:15px; border-radius:12px;">
          <h5 style="margin:0 0 8px 0; font-size:0.85rem; text-transform:uppercase; color:var(--text-secondary);">💻 Technical Skills</h5>
          <span class="creator-skill-tag">Web (HTML/CSS/JS)</span>
          <span class="creator-skill-tag">Programming (c++.Python,C#)</span>
          <span class="creator-skill-tag">Game Artist (Blender)</span>
          <span class="creator-skill-tag">Game Designer or devloper (unity and unreal engine 5) </span>
        </div>
        <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); padding:15px; border-radius:12px;">
          <h5 style="margin:0 0 8px 0; font-size:0.85rem; text-transform:uppercase; color:var(--text-secondary);">📫 Get In Touch</h5>
          <p style="margin:0 0 5px 0; font-size:0.85rem;">Have questions or want to collaborate?</p>
          <a href="mailto:shoubhikbhattacharya06@gmail.com" style="color:var(--accent-blue); font-weight:bold; font-size:0.9rem; text-decoration:none;">📧 shoubhikbhattacharya06@gmail.com</a>
        </div>
      </div>

      <button onclick="closeCreatorModal()" style="background:#4b5563; border:none; color:white; width:100%; padding:10px; border-radius:8px; cursor:pointer; font-weight:600; font-family:'Inter', sans-serif;">Close Profile</button>
    </div>
  `;
  document.body.appendChild(creatorModal);

  // 8. Inject Global Notification Banner
  const banner = document.createElement('div');
  banner.className = 'global-notification-banner';
  banner.id = 'global-notification-banner';
  document.body.appendChild(banner);

  // 9. Inject Translator Wrapper
  const translatorDiv = document.createElement('div');
  translatorDiv.id = 'google_translate_element';
  translatorDiv.className = 'translator-floating-wrapper';
  document.body.appendChild(translatorDiv);

  // 10. Scan footers to wrap developer name in trigger link
  scanFooterForCreator();

  // Initial draw
  updateDrawerContent();

  // 11. Inject Scroll Progress Indicator
  const progressDiv = document.createElement('div');
  progressDiv.id = 'scroll-progress-bar';
  progressDiv.style.position = 'fixed';
  progressDiv.style.top = '0';
  progressDiv.style.left = '0';
  progressDiv.style.height = '6px';
  progressDiv.style.width = '0%';
  progressDiv.style.background = 'linear-gradient(to right, #ff9933 33.3%, #ffffff 33.3%, #ffffff 66.6%, #138808 66.6%)';
  progressDiv.style.backgroundSize = '100vw 6px';
  progressDiv.style.backgroundAttachment = 'fixed';
  progressDiv.style.zIndex = '1000000';
  progressDiv.style.transition = 'width 0.05s linear';
  document.body.appendChild(progressDiv);

  const updateScrollProgress = () => {
    const winScroll = window.scrollY || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    progressDiv.style.width = scrolled + '%';
  };

  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress();
});

// Scan all footers and bind trigger
function scanFooterForCreator() {
  const footers = document.querySelectorAll('footer');
  footers.forEach(f => {
    if (f.innerHTML.includes('Shoubhik Bhattacharya')) {
      f.innerHTML = f.innerHTML.replace('Shoubhik Bhattacharya', `<span id="creator-trigger" style="color:var(--accent-blue); cursor:pointer; font-weight:bold; border-bottom:1px dashed var(--accent-blue); transition:0.3s;" onclick="openCreatorModal()">Shoubhik Bhattacharya</span>`);
    }
  });
}

// Show Notification Banner
function showGlobalBanner(text, color) {
  const b = document.getElementById('global-notification-banner');
  if (b) {
    b.innerText = text;
    b.style.background = color;
    b.style.display = 'block';
    setTimeout(() => { b.style.display = 'none'; }, 4000);
  }
}

// Reset the SOS Modal back to selection page
function resetSOSModalHTML() {
  const modal = document.getElementById('sos-global-modal');
  if (!modal) return;
  modal.innerHTML = `
    <div class="sos-modal-content" id="sos-modal-inner">
      <h3 style="margin-top:0; font-size:1.5rem; color:#ef4444; font-family:'Montserrat', sans-serif; text-align:center;">🚨 Safety & Emergency Center</h3>
      <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:25px; text-align:center;">Are you in danger or want to report a trail/road obstruction?</p>
      
      <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
        <button onclick="showEmergencyForm('SOS')" class="btn-book" style="background:#ef4444; color:white; width:100%; padding:14px; font-weight:bold; border-radius:10px; cursor:pointer;">🚨 Dispatch SOS Emergency (+100 Pts)</button>
        <button onclick="showEmergencyForm('Accident')" class="btn-book" style="background:#f59e0b; color:white; width:100%; padding:14px; font-weight:bold; border-radius:10px; cursor:pointer;">⚠️ Report Trail Obstruction (+50 Pts)</button>
      </div>
      
      <button onclick="closeSOSModal()" style="background:#4b5563; border:none; color:white; width:100%; padding:10px; border-radius:8px; cursor:pointer; font-weight:600; font-family:'Inter', sans-serif;">Close</button>
    </div>
  `;
}

// Show Emergency form pre-filled with User Data
window.showEmergencyForm = function (caseType) {
  const inner = document.getElementById('sos-modal-inner');

  // Extract user info if logged in, otherwise use defaults
  const loggedIn = localStorage.getItem('cg_tourist_logged_in') === 'true';
  const localPermit = localStorage.getItem('last_generated_permit');
  let userName = "Shoubhik Bhattacharya";
  let userPhone = "+91 98765 43210";
  let permitId = "CG-TREK-ACTIVE";

  if (localPermit) {
    try {
      const p = JSON.parse(localPermit);
      userName = p.name || userName;
      userPhone = p.phone || userPhone;
      permitId = p.id || permitId;
    } catch (e) { }
  }

  inner.innerHTML = `
    <h3 style="margin-top:0; font-size:1.4rem; color:${caseType === 'SOS' ? '#ef4444' : '#f59e0b'}; font-family:'Montserrat', sans-serif;">
      ${caseType === 'SOS' ? '🚨 SOS Dispatch Form' : '⚠️ Incident Report Form'}
    </h3>
    <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:15px;">Pre-filled from your active traveler data & GPS locator.</p>
    
    <form onsubmit="submitEmergencyCase(event, '${caseType}')" style="display:flex; flex-direction:column; gap:12px;">
      <div style="display:flex; flex-direction:column; gap:5px;">
        <label style="font-size:0.75rem; font-weight:bold; text-transform:uppercase; color:var(--text-muted);">Traveler Name</label>
        <input type="text" id="sos-form-name" value="${userName}" required style="background:rgba(15,23,42,0.4); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; color:white; font-family:'Inter';">
      </div>
      
      <div style="display:flex; flex-direction:column; gap:5px;">
        <label style="font-size:0.75rem; font-weight:bold; text-transform:uppercase; color:var(--text-muted);">Emergency Contact</label>
        <input type="tel" id="sos-form-phone" value="${userPhone}" required style="background:rgba(15,23,42,0.4); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; color:white; font-family:'Inter';">
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <div style="display:flex; flex-direction:column; gap:5px;">
          <label style="font-size:0.75rem; font-weight:bold; text-transform:uppercase; color:var(--text-muted);">Permit ID</label>
          <input type="text" id="sos-form-permit" value="${permitId}" required readonly style="background:rgba(15,23,42,0.6); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; color:#94a3b8; font-family:'Inter'; font-size:0.8rem;">
        </div>
        <div style="display:flex; flex-direction:column; gap:5px;">
          <label style="font-size:0.75rem; font-weight:bold; text-transform:uppercase; color:var(--text-muted);">GPS Coordinates</label>
          <input type="text" id="sos-form-coords" value="21.2787° N, 81.8661° E" required readonly style="background:rgba(15,23,42,0.6); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; color:#94a3b8; font-family:'Inter'; font-size:0.8rem;">
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:5px;">
        <label style="font-size:0.75rem; font-weight:bold; text-transform:uppercase; color:var(--text-muted);">Remarks / Situation Details</label>
        <select id="sos-form-remarks" style="background:rgba(15,23,42,0.4); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; color:white; font-family:'Inter';">
          ${caseType === 'SOS' ? `
            <option value="Lost in deep forest">Lost in deep forest</option>
            <option value="Severe health vitals dip / Altitude sickness">Severe health vitals dip</option>
            <option value="Animal threat / Attack danger">Animal threat / Attack danger</option>
            <option value="Physical Injury / Fracture">Physical Injury / Fracture</option>
          ` : `
            <option value="Heavy road landslide blocking route">Heavy road landslide blocking route</option>
            <option value="Road accident observed on highway">Road accident observed on highway</option>
            <option value="Forest fire hazard observed">Forest fire hazard observed</option>
            <option value="Bridge / Pathway collapsed">Bridge / Pathway collapsed</option>
          `}
        </select>
      </div>

      <div style="display:flex; gap:10px; margin-top:10px;">
        <button type="button" onclick="resetSOSModalHTML()" style="background:#4b5563; border:none; color:white; flex:1; padding:12px; border-radius:8px; cursor:pointer; font-weight:600;">Back</button>
        <button type="submit" style="background:linear-gradient(135deg, #ef4444, #b91c1c); border:none; color:white; flex:2; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">Confirm Dispatch &rarr;</button>
      </div>
    </form>
  `;
};

// Submit emergency form and trigger animated card reveal
window.submitEmergencyCase = function (event, caseType) {
  event.preventDefault();

  const name = document.getElementById('sos-form-name').value;
  const phone = document.getElementById('sos-form-phone').value;
  const permit = document.getElementById('sos-form-permit').value;
  const coords = document.getElementById('sos-form-coords').value;
  const remarks = document.getElementById('sos-form-remarks').value;

  const pointsAwarded = caseType === 'SOS' ? 100 : 50;
  const currentPoints = parseInt(localStorage.getItem('cg_star_prizes') || '0') + pointsAwarded;
  localStorage.setItem('cg_star_prizes', currentPoints);

  const userEmail = localStorage.getItem('cg_active_user_email') || (typeof firebase !== 'undefined' && typeof firebase.auth === 'function' && firebase.auth().currentUser ? firebase.auth().currentUser.email : "ankus@gmail.com");

  // Push SOS details to database
  const sosData = {
    name: name,
    phone: phone,
    email: userEmail,
    location: coords + " - " + remarks,
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  let key = "SOS-" + Math.floor(100 + Math.random() * 900);

  // Try generating Firebase key first if active
  if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
    try {
      const newRef = firebase.database().ref('sos').push();
      key = newRef.key;
      newRef.set(sosData).catch(err => {
        console.error("Firebase SOS push failed:", err);
      });
    } catch (err) {
      console.error("Firebase SOS push failed:", err);
    }
  }

  // Always write to local storage first for instant dashboard sync
  try {
    const list = JSON.parse(localStorage.getItem('owner_db_sos') || '[]');
    list.push({ id: key, ...sosData });
    localStorage.setItem('owner_db_sos', JSON.stringify(list));
    window.dispatchEvent(new Event('localDbUpdate'));
  } catch (e) {
    console.error("Local storage SOS push failed:", e);
  }

  // If on ../html/guid.html, trigger specific map markers
  if (caseType === 'SOS' && typeof window.triggerSOS === 'function') {
    window.triggerSOS();
  } else if (caseType === 'Accident' && typeof window.reportAccident === 'function') {
    window.reportAccident();
  }

  // Update DOM points display
  if (document.getElementById('star-points-val')) {
    document.getElementById('star-points-val').innerText = `${currentPoints} Points`;
  }

  // Draw simplified emergency dispatch confirmation card
  const inner = document.getElementById('sos-modal-inner');
  inner.style.border = 'none';
  inner.style.background = 'none';
  inner.style.padding = '0';
  inner.innerHTML = `
    <div class="emergency-card">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(239, 68, 68, 0.3); padding-bottom:10px; margin-bottom:15px;">
        <span style="font-weight:800; color:#ef4444; font-size:1.1rem; letter-spacing:1px; display:flex; align-items:center; gap:5px;">
          <span>🚨</span> EMERGENCY DISPATCHED
        </span>
        <span style="background:rgba(239,68,68,0.2); font-size:0.7rem; color:#f87171; border:1px solid rgba(239,68,68,0.4); padding:3px 8px; border-radius:6px; font-weight:bold; text-transform:uppercase;">
          ${caseType}
        </span>
      </div>

      <div style="display:flex; flex-direction:column; gap:8px; font-size:0.85rem; color:#e2e8f0;">
        <div><strong style="color:#f87171;">Beacon ID:</strong> CG-${Math.floor(100000 + Math.random() * 900000)}</div>
        <div><strong>Name:</strong> ${name}</div>
        <div><strong>Contact:</strong> ${phone}</div>
        <div><strong>Location GPS:</strong> ${coords}</div>
        <div><strong>Permit ID:</strong> ${permit}</div>
        <div><strong>Reported:</strong> ${remarks}</div>
      </div>

      <div style="margin-top:20px; background:rgba(239, 68, 68, 0.08); border:1px solid rgba(239, 68, 68, 0.25); padding:10px; border-radius:10px; text-align:center;">
        <span style="font-weight:bold; color:#f87171; font-size:0.8rem; display:block; margin-bottom:4px;">📡 TRANSMITTING GPS COORDINATES TO SERVICES...</span>
        <span style="color:#34d399; font-weight:800; font-size:0.95rem;">⭐ +${pointsAwarded} Star Points Awarded!</span>
      </div>

      <button onclick="closeSOSModal()" style="background:#ef4444; color:white; border:none; width:100%; padding:10px; border-radius:10px; cursor:pointer; font-weight:bold; margin-top:20px; transition:0.3s;" onmouseover="this.style.background='#dc2626'" onmouseout="this.style.background='#ef4444'">Acknowledge & Close</button>
    </div>
  `;
};

function openSOSModal() {
  resetSOSModalHTML();
  document.getElementById('sos-global-modal').style.display = 'flex';
}
window.closeSOSModal = function () {
  document.getElementById('sos-global-modal').style.display = 'none';
};

// Creator Modal Actions
window.openCreatorModal = function () {
  document.getElementById('creator-profile-modal').style.display = 'flex';
};
window.closeCreatorModal = function () {
  document.getElementById('creator-profile-modal').style.display = 'none';
};

// Portal Drawer Actions
function togglePortalDrawer() {
  const d = document.getElementById('portal-quick-drawer');
  d.classList.toggle('open');
  updateDrawerContent();
}

function updateDrawerContent() {
  const d = document.getElementById('portal-quick-drawer');
  const loggedIn = localStorage.getItem('cg_tourist_logged_in') === 'true';
  const starPoints = localStorage.getItem('cg_star_prizes') || '0';
  const bookings = JSON.parse(localStorage.getItem('cg_active_bookings') || '[]');

  if (loggedIn) {
    d.innerHTML = `
      <div class="portal-drawer-header">
        <h3 style="margin:0; font-family:'Montserrat', sans-serif;">🔐 Quick Portal Access</h3>
        <button onclick="togglePortalDrawer()" style="background:none; border:none; color:inherit; font-size:1.5rem; cursor:pointer;">&times;</button>
      </div>
      
      <div style="text-align:center; margin-bottom:25px;">
        <div style="font-size:3rem; margin-bottom:10px;">🎒</div>
        <h4 style="margin:0 0 5px 0;">Welcome, Tourist Explorer!</h4>
        <span style="font-size:0.85rem; color:#10b981; font-weight:bold;">● Status: Sync Active</span>
      </div>

      <div style="background:rgba(251,191,36,0.1); border:1px solid rgba(251,191,36,0.25); border-radius:16px; padding:15px; text-align:center; margin-bottom:20px;">
        <span style="font-size:0.85rem; color:#fbbf24; font-weight:bold;">🏆 Reward Stars Balance</span>
        <div style="font-size:1.8rem; font-weight:800; margin-top:5px;">${starPoints} Points</div>
      </div>

      <h4 style="margin-bottom:10px; font-family:'Montserrat', sans-serif;">Active Travel Bookings (${bookings.length})</h4>
      <div style="flex-grow:1; overflow-y:auto; display:flex; flex-direction:column; gap:10px; margin-bottom:20px; max-height: 250px;">
        ${bookings.length > 0 ? bookings.map(b => `
          <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06); padding:12px; border-radius:10px; font-size:0.85rem;">
            <div style="font-weight:bold; color:#00ffff; margin-bottom:4px;">${b.name}</div>
            <div style="color:var(--text-secondary); margin-bottom:2px;">📅 Date: ${b.date}</div>
            <div style="color:var(--text-secondary); font-size:0.8rem;">Ref: <code>${b.ref}</code></div>
          </div>
        `).join('') : '<div style="color:var(--text-muted); font-size:0.85rem; text-align:center; padding:15px;">No active reservations found.</div>'}
      </div>

      <a href="${isSubDir ? '../' : ''}index.html#home-portal-card" class="btn-book" style="background:var(--primary-gradient); text-align:center; text-decoration:none; margin-bottom:10px; display:block;">Open Member Dashboard &rarr;</a>
      <button onclick="portalLogout()" style="background:#ef4444; color:white; border:none; width:100%; padding:10px; border-radius:10px; cursor:pointer; font-weight:bold;">Sign Out</button>
    `;
  } else {
    d.innerHTML = `
      <div class="portal-drawer-header">
        <h3 style="margin:0; font-family:'Montserrat', sans-serif;">🔐 Quick Portal Access</h3>
        <button onclick="togglePortalDrawer()" style="background:none; border:none; color:inherit; font-size:1.5rem; cursor:pointer;">&times;</button>
      </div>

      <div style="text-align:center; margin-bottom:25px;">
        <div style="font-size:3rem; margin-bottom:10px;">🔐</div>
        <h4 style="margin:0 0 5px 0;">Sign In to Member Portal</h4>
        <p style="margin:0; color:var(--text-secondary); font-size:0.85rem;">Check booking references, carbon savings, and local passes.</p>
      </div>

      <form onsubmit="portalLogin(event)" style="display:flex; flex-direction:column; gap:15px; flex-grow:1;">
        <div style="display:flex; flex-direction:column; gap:6px;">
          <label style="font-size:0.75rem; font-weight:bold; text-transform:uppercase; color:var(--text-secondary);">Username</label>
          <input type="text" id="quick-user" value="tourist" style="background:rgba(15,23,42,0.4); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; color:white;" required>
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <label style="font-size:0.75rem; font-weight:bold; text-transform:uppercase; color:var(--text-secondary);">Password</label>
          <input type="password" id="quick-pass" value="password" style="background:rgba(15,23,42,0.4); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; color:white;" required>
        </div>
        <button type="submit" class="btn-book" style="background:var(--secondary-gradient); margin-top:10px;">Sign In</button>
      </form>
      
      <p style="font-size:0.8rem; color:var(--text-muted); text-align:center; margin-top:20px;">Use default credentials <code>tourist</code> / <code>password</code></p>
    `;
  }
}

window.portalLogin = function (event) {
  event.preventDefault();
  const u = document.getElementById('quick-user').value;
  const p = document.getElementById('quick-pass').value;

  if (u === 'tourist' && p === 'password') {
    localStorage.setItem('cg_tourist_logged_in', 'true');
    showGlobalBanner('🔐 Login Successful! Quick portal session updated.', '#10b981');
    updateDrawerContent();
  } else {
    alert("Invalid credentials! Try tourist / password.");
  }
};

window.portalLogout = function () {
  localStorage.removeItem('cg_tourist_logged_in');
  showGlobalBanner('🔐 Signed out from portal session.', '#4b5563');
  updateDrawerContent();
};

// Global Google Translate Init Function
window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement({
    pageLanguage: 'en',
    includedLanguages: 'en,hi,es,fr,de,zh-CN,ja,ru',
    layout: google.translate.TranslateElement.InlineLayout.SIMPLE
  }, 'google_translate_element');
};

// Load Google Translate Script Dynamically
const translateScript = document.createElement('script');
translateScript.type = 'text/javascript';
translateScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
document.head.appendChild(translateScript);
