(() => {
  const STORAGE_KEY = "netcut_pro_state_v1";

  const I18N = {
    ar: {
      modeDemo: "وضع المحاكاة التفاعلي",
      modeLive: "بيانات شبكة حقيقية",
      importJson: "استيراد JSON",
      openPortsLabel: "المنافذ المفتوحة المكتشفة (Open Ports)",
      noOpenPorts: "لم يتم رصد منافذ شائعة مفتوحة",
      agentUrlLabel: "رابط الفاحص المحلي (scanner.py API)",
      importSuccess: "تم استيراد الأجهزة الحقيقية بنجاح",
      importError: "تعذّر قراءة ملف JSON. تأكد من التنسيق الصحيح.",
      agentError: "تعذّر الاتصال بالفاحص المحلي — تأكد من تشغيل scanner.py --serve",
      subtitle: "منصة إدارة وتسيير شبكة الواي فاي والتحكم بالأجهزة",
      interface: "واجهة الشبكة",
      settings: "الإعدادات",
      about: "حول المنصة",
      fastScan: "فحص سريع (ARP)",
      deepScan: "فحص عميق (Ping)",
      addDevice: "إضافة جهاز",
      blockAll: "حظر الكل",
      unblockAll: "السماح للكل",
      arpShield: "درع الحماية",
      liveMonitor: "مراقبة حية",
      kpiTotal: "إجمالي الأجهزة",
      kpiDownload: "سرعة التحميل الكلية",
      kpiUpload: "سرعة الرفع الكلية",
      kpiHealth: "صحة البوابة والحماية",
      online: "متصل",
      limited: "مقيّد",
      blocked: "محظور",
      trusted: "موثوق",
      gateway: "البوابة",
      you: "جهازك",
      peak: "الذروة",
      shieldOn: "درع الحماية نشط ومؤمّن",
      shieldOff: "تنبيه: درع الحماية متوقف",
      trafficTitle: "حركة الشبكة المباشرة",
      trafficSub: "مراقبة التحميل والرفع خلال آخر 60 ثانية",
      download: "تحميل",
      upload: "رفع",
      activityTitle: "سجل الأحداث",
      activitySub: "آخر عمليات الفحص والتحكم والأمان",
      clear: "مسح",
      devicesTitle: "الأجهزة المتصلة بالشبكة",
      lastScanPrefix: "آخر فحص",
      searchPlaceholder: "بحث بالاسم أو IP أو MAC أو الشركة...",
      sortIp: "ترتيب: IP",
      sortName: "ترتيب: الاسم",
      sortDown: "ترتيب: التحميل",
      sortUp: "ترتيب: الرفع",
      sortStatus: "ترتيب: الحالة",
      exportCsv: "تصدير CSV",
      exportJson: "تصدير JSON",
      filterAll: "الكل",
      colDevice: "الجهاز",
      colIpMac: "عنوان IP / MAC",
      colVendor: "الشركة",
      colSpeed: "السرعة الحالية",
      colLimit: "الحد الأقصى",
      colStatus: "الحالة",
      colActions: "التحكم",
      noResults: "لا توجد أجهزة مطابقة للبحث أو التصفية.",
      unlimited: "غير محدود",
      block: "حظر",
      unblock: "سماح",
      manage: "تحكم",
      footerNote: "مستوحى من تصميم وفكرة",
      footerSafe: "منصة ويب لإدارة الشبكة (وضع المحاكاة في المتصفح)",
      aliasLabel: "اسم الجهاز المخصص",
      typeLabel: "نوع الجهاز",
      downLimitLabel: "حد سرعة التحميل (Download Limit)",
      upLimitLabel: "حد سرعة الرفع (Upload Limit)",
      presetUnlimited: "غير محدود",
      scheduleLabel: "جدولة الوصول",
      schedAlways: "مسموح دائماً",
      schedNight: "حظر ليلي (23:00 - 06:00)",
      schedWork: "تقييد وقت العمل (09:00 - 17:00)",
      notesLabel: "ملاحظات",
      notesPlaceholder: "مثال: هاتف غرفة المعيشة",
      trafficDump: "ملخص حركة المرور (Traffic Dump)",
      deleteDevice: "حذف الجهاز",
      cancel: "إلغاء",
      save: "حفظ التغييرات",
      add: "إضافة",
      close: "إغلاق",
      addDeviceTitle: "إضافة جهاز للشبكة",
      settingsTitle: "إعدادات الشبكة والمنصة",
      subnetLabel: "قناع الشبكة (Subnet)",
      gatewayLabel: "عنوان البوابة (Gateway IP)",
      refreshLabel: "فترة التحديث (مللي ثانية)",
      autoProtectLabel: "تفعيل الحماية التلقائية ضد انتحال ARP",
      autoBlockNewLabel: "تنبيه عند انضمام جهاز جديد غير معروف",
      resetData: "إعادة تعيين البيانات",
      aboutTitle: "حول NetCut Pro",
      aboutDesc: "منصة ويب عصرية لإدارة وتسيير شبكات الواي فاي، مستوحاة من واجهة ومزايا elmoCut مع دعم كامل للغة العربية (RTL) والإنجليزية (LTR)، ومزايا تحديد السرعة، جدولة الوصول، درع الحماية، وتصدير التقارير.",
      aboutNoticeTitle: "ملاحظة تقنية:",
      aboutNoticeBody: "تعمل هذه النسخة في وضع المحاكاة التفاعلي داخل المتصفح (لأن المتصفحات لا تملك صلاحية فحص Layer-2/ARP مباشرةً لأسباب أمنية). يمكنك إضافة أجهزتك يدوياً أو ربط الواجهة بواجهة API محلية مصرح بها من الراوتر.",
      scanningFast: "جاري الفحص السريع عبر ARP...",
      scanningDeep: "جاري الفحص العميق عبر Ping لجميع العناوين...",
      copied: "تم نسخ عنوان MAC",
      saved: "تم حفظ التغييرات بنجاح",
      dataToday: "استهلاك اليوم",
      pingLabel: "زمن الاستجابة",
      lastSeen: "آخر ظهور",
      now: "الآن",
      justAdded: "تمت إضافة الجهاز",
      resetDone: "تمت إعادة تعيين البيانات الافتراضية"
    },
    en: {
      modeDemo: "Interactive Demo Mode",
      modeLive: "Live Network Data",
      importJson: "Import JSON",
      openPortsLabel: "Detected Open Ports",
      noOpenPorts: "No common open ports detected",
      agentUrlLabel: "Local Scanner API (scanner.py)",
      importSuccess: "Real devices imported successfully",
      importError: "Could not read JSON file. Please verify the format.",
      agentError: "Could not reach local scanner — make sure scanner.py --serve is running",
      subtitle: "Wi-Fi Network Management & Device Control Platform",
      interface: "Network Interface",
      settings: "Settings",
      about: "About",
      fastScan: "Fast Scan (ARP)",
      deepScan: "Deep Scan (Ping)",
      addDevice: "Add Device",
      blockAll: "Block All",
      unblockAll: "Allow All",
      arpShield: "ARP Shield",
      liveMonitor: "Live Monitor",
      kpiTotal: "Total Devices",
      kpiDownload: "Total Download",
      kpiUpload: "Total Upload",
      kpiHealth: "Gateway Health",
      online: "Online",
      limited: "Limited",
      blocked: "Blocked",
      trusted: "Trusted",
      gateway: "Gateway",
      you: "This Device",
      peak: "Peak",
      shieldOn: "ARP Shield active & protected",
      shieldOff: "Warning: ARP Shield is off",
      trafficTitle: "Live Network Traffic",
      trafficSub: "Download & upload throughput over the last 60 seconds",
      download: "Download",
      upload: "Upload",
      activityTitle: "Activity Log",
      activitySub: "Recent scans, controls & security events",
      clear: "Clear",
      devicesTitle: "Connected Network Devices",
      lastScanPrefix: "Last scan",
      searchPlaceholder: "Search by name, IP, MAC, or vendor...",
      sortIp: "Sort: IP",
      sortName: "Sort: Name",
      sortDown: "Sort: Download",
      sortUp: "Sort: Upload",
      sortStatus: "Sort: Status",
      exportCsv: "Export CSV",
      exportJson: "Export JSON",
      filterAll: "All",
      colDevice: "Device",
      colIpMac: "IP / MAC Address",
      colVendor: "Vendor",
      colSpeed: "Current Speed",
      colLimit: "Rate Limit",
      colStatus: "Status",
      colActions: "Actions",
      noResults: "No devices match your search or filter.",
      unlimited: "Unlimited",
      block: "Block",
      unblock: "Allow",
      manage: "Manage",
      footerNote: "Inspired by",
      footerSafe: "Web Wi-Fi management platform (browser simulation mode)",
      aliasLabel: "Custom Device Alias",
      typeLabel: "Device Type",
      downLimitLabel: "Download Limit",
      upLimitLabel: "Upload Limit",
      presetUnlimited: "Unlimited",
      scheduleLabel: "Access Schedule",
      schedAlways: "Always allowed",
      schedNight: "Night block (23:00 - 06:00)",
      schedWork: "Work hours limit (09:00 - 17:00)",
      notesLabel: "Notes",
      notesPlaceholder: "e.g., Living room phone",
      trafficDump: "Traffic Summary (Dump)",
      deleteDevice: "Delete Device",
      cancel: "Cancel",
      save: "Save Changes",
      add: "Add",
      close: "Close",
      addDeviceTitle: "Add Network Device",
      settingsTitle: "Network & Platform Settings",
      subnetLabel: "Subnet Mask",
      gatewayLabel: "Gateway IP",
      refreshLabel: "Refresh Interval (ms)",
      autoProtectLabel: "Auto-protect against ARP spoofing",
      autoBlockNewLabel: "Alert when an unknown device joins",
      resetData: "Reset Demo Data",
      aboutTitle: "About NetCut Pro",
      aboutDesc: "A modern web platform for managing Wi-Fi networks inspired by elmoCut, featuring full Arabic (RTL) and English (LTR) support, bandwidth limiting, access scheduling, ARP shield status, and report exports.",
      aboutNoticeTitle: "Technical Note:",
      aboutNoticeBody: "This build runs in interactive simulation mode in the browser (browsers cannot perform raw Layer-2/ARP scans directly for security reasons). You can add your own devices manually or connect to an authorized local router API.",
      scanningFast: "Running fast ARP scan...",
      scanningDeep: "Running deep Ping scan across subnet...",
      copied: "MAC address copied",
      saved: "Changes saved successfully",
      dataToday: "Today Usage",
      pingLabel: "Latency",
      lastSeen: "Last Seen",
      now: "Just now",
      justAdded: "Device added",
      resetDone: "Demo data restored"
    }
  };

  const TYPE_ICON = {
    router: "📡",
    laptop: "💻",
    phone: "📱",
    tv: "📺",
    tablet: "📲",
    console: "🎮",
    iot: "🔌"
  };

  function defaultDevices() {
    return [
      { id: "dev-gw", name: "Main Router", ip: "192.168.1.1", mac: "F4:F2:6D:10:A2:01", vendor: "TP-Link", type: "router", isGateway: true, isSelf: false, blocked: false, trusted: true, downLimit: 0, upLimit: 0, down: 0, up: 0, baseDown: 0, baseUp: 0, ping: 1, usageMB: 0, schedule: "always", notes: "Gateway" },
      { id: "dev-self", name: "Admin Workstation", ip: "192.168.1.10", mac: "3C:52:82:44:9B:12", vendor: "Intel", type: "laptop", isGateway: false, isSelf: true, blocked: false, trusted: true, downLimit: 0, upLimit: 0, down: 14.2, up: 3.1, baseDown: 12, baseUp: 2.5, ping: 2, usageMB: 1840, schedule: "always", notes: "This dashboard" },
      { id: "dev-1", name: "Galaxy S24 Ultra", ip: "192.168.1.14", mac: "A4:70:D6:88:1F:4C", vendor: "Samsung", type: "phone", isGateway: false, isSelf: false, blocked: false, trusted: true, downLimit: 0, upLimit: 0, down: 8.6, up: 1.4, baseDown: 7.5, baseUp: 1.1, ping: 18, usageMB: 920, schedule: "always", notes: "" },
      { id: "dev-2", name: "Living Room TV", ip: "192.168.1.19", mac: "00:1A:79:55:2E:8A", vendor: "LG Electronics", type: "tv", isGateway: false, isSelf: false, blocked: false, trusted: false, downLimit: 25, upLimit: 5, down: 21.4, up: 0.9, baseDown: 26, baseUp: 0.8, ping: 12, usageMB: 5230, schedule: "always", notes: "4K streaming" },
      { id: "dev-3", name: "iPhone 15 Pro", ip: "192.168.1.22", mac: "D0:81:7A:91:3C:0F", vendor: "Apple", type: "phone", isGateway: false, isSelf: false, blocked: false, trusted: true, downLimit: 0, upLimit: 0, down: 4.1, up: 1.2, baseDown: 4.5, baseUp: 1.0, ping: 21, usageMB: 615, schedule: "always", notes: "" },
      { id: "dev-4", name: "PlayStation 5", ip: "192.168.1.28", mac: "00:D9:D1:66:B4:77", vendor: "Sony", type: "console", isGateway: false, isSelf: false, blocked: false, trusted: false, downLimit: 30, upLimit: 10, down: 18.8, up: 2.6, baseDown: 22, baseUp: 2.2, ping: 9, usageMB: 3420, schedule: "night_block", notes: "Downloads" },
      { id: "dev-5", name: "Redmi Note 13", ip: "192.168.1.33", mac: "64:09:80:12:D7:53", vendor: "Xiaomi", type: "phone", isGateway: false, isSelf: false, blocked: true, trusted: false, downLimit: 0, upLimit: 0, down: 0, up: 0, baseDown: 5.2, baseUp: 0.9, ping: 0, usageMB: 410, schedule: "always", notes: "Guest device" },
      { id: "dev-6", name: "iPad Air", ip: "192.168.1.37", mac: "7C:6D:62:AA:41:29", vendor: "Apple", type: "tablet", isGateway: false, isSelf: false, blocked: false, trusted: false, downLimit: 5, upLimit: 2, down: 3.4, up: 0.5, baseDown: 6.1, baseUp: 0.7, ping: 19, usageMB: 780, schedule: "work_limit", notes: "Kids tablet" },
      { id: "dev-7", name: "Smart Camera", ip: "192.168.1.41", mac: "30:AE:A4:7F:90:E2", vendor: "Espressif", type: "iot", isGateway: false, isSelf: false, blocked: false, trusted: true, downLimit: 0, upLimit: 0, down: 0.3, up: 2.8, baseDown: 0.4, baseUp: 2.5, ping: 28, usageMB: 1120, schedule: "always", notes: "Front door" }
    ];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return null;
  }

  const saved = loadState();
  const state = {
    lang: saved?.lang || "ar",
    theme: saved?.theme || "dark",
    iface: saved?.iface || "wlan0",
    subnet: saved?.subnet || "192.168.1.0/24",
    gateway: saved?.gateway || "192.168.1.1",
    refreshMs: saved?.refreshMs || 1500,
    agentUrl: saved?.agentUrl || "",
    dataMode: saved?.dataMode || "demo",
    shieldOn: saved?.shieldOn ?? true,
    liveOn: true,
    alertNew: saved?.alertNew ?? true,
    filter: "all",
    sort: "ip",
    search: "",
    devices: Array.isArray(saved?.devices) && saved.devices.length ? saved.devices : defaultDevices(),
    logs: Array.isArray(saved?.logs) ? saved.logs.slice(0, 35) : [],
    downHistory: Array(40).fill(0),
    upHistory: Array(40).fill(0),
    peakDown: 0,
    peakUp: 0,
    lastScan: new Date().toLocaleTimeString(),
    editingId: null,
    scanning: false
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        theme: state.theme,
        iface: state.iface,
        subnet: state.subnet,
        gateway: state.gateway,
        refreshMs: state.refreshMs,
        agentUrl: state.agentUrl,
        dataMode: state.dataMode,
        shieldOn: state.shieldOn,
        alertNew: state.alertNew,
        devices: state.devices,
        logs: state.logs.slice(0, 35)
      }));
    } catch (_) {}
  }

  const t = (key) => I18N[state.lang][key] || I18N.en[key] || key;
  const $ = (id) => document.getElementById(id);

  function addLog(msg, color = "cyan") {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    state.logs.unshift({ msg, color, time });
    if (state.logs.length > 35) state.logs.pop();
    renderLogs();
    persist();
  }

  function toast(msg, color = "indigo") {
    const el = document.createElement("div");
    el.className = `toast ${color}`;
    el.textContent = msg;
    $("toastContainer").appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-theme", state.theme);
    $("langLabel").textContent = state.lang === "ar" ? "EN" : "AR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });

    $("subnetBadge").textContent = state.subnet;
    $("ifaceSelect").value = state.iface;
    const badge = $("modeBadge");
    badge.textContent = state.dataMode === "live" ? t("modeLive") : t("modeDemo");
    badge.classList.toggle("live", state.dataMode === "live");
    $("lastScanText").textContent = `${t("lastScanPrefix")}: ${state.lastScan}`;
    $("kpiShieldText").textContent = state.shieldOn ? t("shieldOn") : t("shieldOff");
    updateToggleChips();
    renderAll();
  }

  function updateToggleChips() {
    const sh = $("shieldToggle");
    sh.classList.toggle("active", state.shieldOn);
    sh.setAttribute("aria-pressed", String(state.shieldOn));
    sh.querySelector(".dot").className = `dot ${state.shieldOn ? "emerald" : "rose"}`;

    const lv = $("liveToggle");
    lv.classList.toggle("active", state.liveOn);
    lv.setAttribute("aria-pressed", String(state.liveOn));
    lv.querySelector(".dot").className = `dot ${state.liveOn ? "cyan pulse" : "amber"}`;
  }

  function ipToNum(ip) {
    return ip.split(".").reduce((acc, part) => (acc << 8) + (parseInt(part, 10) || 0), 0) >>> 0;
  }

  function getStatus(dev) {
    if (dev.isGateway) return "gateway";
    if (dev.blocked) return "blocked";
    if (dev.downLimit > 0 || dev.upLimit > 0) return "limited";
    return "online";
  }

  function filteredDevices() {
    const q = state.search.trim().toLowerCase();
    let list = state.devices.filter((d) => {
      const st = getStatus(d);
      if (state.filter === "online" && st !== "online" && st !== "gateway") return false;
      if (state.filter === "limited" && st !== "limited") return false;
      if (state.filter === "blocked" && st !== "blocked") return false;
      if (state.filter === "trusted" && !d.trusted) return false;
      if (!q) return true;
      return [d.name, d.ip, d.mac, d.vendor, d.notes].some((v) => String(v || "").toLowerCase().includes(q));
    });

    list.sort((a, b) => {
      if (a.isGateway) return -1;
      if (b.isGateway) return 1;
      switch (state.sort) {
        case "name": return a.name.localeCompare(b.name);
        case "down": return b.down - a.down;
        case "up": return b.up - a.up;
        case "status": return getStatus(a).localeCompare(getStatus(b));
        default: return ipToNum(a.ip) - ipToNum(b.ip);
      }
    });
    return list;
  }

  function renderKPIs() {
    const total = state.devices.length;
    const blocked = state.devices.filter((d) => d.blocked).length;
    const limited = state.devices.filter((d) => !d.blocked && !d.isGateway && (d.downLimit > 0 || d.upLimit > 0)).length;
    const online = total - blocked;
    const trusted = state.devices.filter((d) => d.trusted).length;

    const totalDown = state.devices.reduce((s, d) => s + (d.blocked ? 0 : d.down), 0);
    const totalUp = state.devices.reduce((s, d) => s + (d.blocked ? 0 : d.up), 0);
    if (totalDown > state.peakDown) state.peakDown = totalDown;
    if (totalUp > state.peakUp) state.peakUp = totalUp;

    $("kpiTotal").textContent = total;
    $("kpiOnline").textContent = online;
    $("kpiLimited").textContent = limited;
    $("kpiBlocked").textContent = blocked;
    $("kpiDown").textContent = totalDown.toFixed(1);
    $("kpiUp").textContent = totalUp.toFixed(1);
    $("kpiDownPeak").textContent = `${t("peak")}: ${state.peakDown.toFixed(1)} Mbps`;
    $("kpiUpPeak").textContent = `${t("peak")}: ${state.peakUp.toFixed(1)} Mbps`;

    const gw = state.devices.find((d) => d.isGateway);
    $("kpiPing").textContent = gw ? gw.ping : 3;
    $("kpiShieldText").textContent = state.shieldOn ? t("shieldOn") : t("shieldOff");

    $("countAll").textContent = total;
    $("countOnline").textContent = online - limited;
    $("countLimited").textContent = limited;
    $("countBlocked").textContent = blocked;
    $("countTrusted").textContent = trusted;
  }

  function renderLogs() {
    const ul = $("activityLog");
    ul.innerHTML = "";
    state.logs.slice(0, 20).forEach((entry) => {
      const li = document.createElement("li");
      li.className = "log-item";
      li.innerHTML = `
        <span class="dot ${entry.color}"></span>
        <span class="log-item-text">${escapeHtml(entry.msg)}</span>
        <span class="log-time">${escapeHtml(entry.time)}</span>
      `;
      ul.appendChild(li);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderDevices() {
    const tbody = $("devicesBody");
    const list = filteredDevices();
    $("emptyState").classList.toggle("hidden", list.length > 0);
    tbody.innerHTML = "";

    list.forEach((d) => {
      const st = getStatus(d);
      const tr = document.createElement("tr");
      if (d.blocked) tr.className = "row-blocked";

      const statusLabel = t(st);
      const limitText = (d.downLimit > 0 || d.upLimit > 0)
        ? `↓${d.downLimit || "∞"} / ↑${d.upLimit || "∞"} Mbps`
        : t("unlimited");

      const downPct = Math.min(100, (d.down / 35) * 100);
      const upPct = Math.min(100, (d.up / 15) * 100);

      const badges = [
        d.isSelf ? `<span class="badge-mini">${t("you")}</span>` : "",
        d.trusted ? `<span class="badge-mini" title="${t("trusted")}">★</span>` : ""
      ].join("");

      const disableBlock = d.isGateway || d.isSelf;

      tr.innerHTML = `
        <td>
          <div class="device-cell">
            <div class="device-avatar">${TYPE_ICON[d.type] || "📱"}</div>
            <div>
              <div class="device-name">${escapeHtml(d.name)} ${badges}</div>
              <div class="device-meta">${d.ping ? `${d.ping} ms` : "—"} · ${(d.usageMB / 1024).toFixed(2)} GB</div>
            </div>
          </div>
        </td>
        <td>
          <div class="mono">${escapeHtml(d.ip)}</div>
          <button type="button" class="copy-mac" data-copy="${escapeHtml(d.mac)}">${escapeHtml(d.mac)}</button>
        </td>
        <td>${escapeHtml(d.vendor || "Unknown")}</td>
        <td>
          <div class="speed-bars">
            <div class="speed-line speed-down"><span>↓</span><span>${d.down.toFixed(1)} Mbps</span></div>
            <div class="bar-track"><div class="bar-fill down" style="width:${downPct}%"></div></div>
            <div class="speed-line speed-up"><span>↑</span><span>${d.up.toFixed(1)} Mbps</span></div>
            <div class="bar-track"><div class="bar-fill up" style="width:${upPct}%"></div></div>
          </div>
        </td>
        <td class="mono">${limitText}</td>
        <td><span class="status-pill status-${st}"><i class="dot ${st === "online" ? "emerald" : st === "limited" ? "amber" : st === "blocked" ? "rose" : "cyan"}"></i>${statusLabel}</span></td>
        <td>
          <div class="actions-cell">
            <button type="button" class="act-btn ${d.blocked ? "unblock" : "block"}" data-toggle-block="${d.id}" ${disableBlock ? "disabled" : ""}>
              ${d.blocked ? t("unblock") : t("block")}
            </button>
            <button type="button" class="act-btn ${d.trusted ? "trusted" : ""}" data-toggle-trust="${d.id}" title="${t("trusted")}">★</button>
            <button type="button" class="act-btn" data-manage="${d.id}">${t("manage")}</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  function drawChart() {
    const canvas = $("trafficChart");
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = Math.max(280, rect.width);
    const height = 210;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const pad = { top: 14, right: 10, bottom: 22, left: 38 };
    const w = width - pad.left - pad.right;
    const h = height - pad.top - pad.bottom;

    const maxVal = Math.max(20, ...state.downHistory, ...state.upHistory) * 1.15;
    const isLight = state.theme === "light";
    const gridColor = isLight ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.12)";
    const labelColor = isLight ? "#475569" : "#94a3b8";

    ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = labelColor;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (h * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      const val = Math.round(maxVal * (1 - i / 4));
      ctx.fillText(String(val), 4, y + 4);
    }

    const drawSeries = (data, stroke, fillStart, fillEnd) => {
      if (data.length < 2) return;
      const step = w / (data.length - 1);
      ctx.beginPath();
      data.forEach((v, idx) => {
        const x = pad.left + idx * step;
        const y = pad.top + h - (v / maxVal) * h;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.lineTo(pad.left + (data.length - 1) * step, pad.top + h);
      ctx.lineTo(pad.left, pad.top + h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + h);
      grad.addColorStop(0, fillStart);
      grad.addColorStop(1, fillEnd);
      ctx.fillStyle = grad;
      ctx.fill();
    };

    drawSeries(state.downHistory, "#06b6d4", "rgba(6,182,212,0.28)", "rgba(6,182,212,0.01)");
    drawSeries(state.upHistory, "#10b981", "rgba(16,185,129,0.22)", "rgba(16,185,129,0.01)");
  }

  function renderAll() {
    renderKPIs();
    renderDevices();
    renderLogs();
    drawChart();
  }

  function tickTraffic() {
    if (!state.liveOn) return;
    let totalDown = 0;
    let totalUp = 0;

    state.devices.forEach((d) => {
      if (d.isGateway) {
        d.ping = Math.max(1, Math.min(8, Math.round(2 + Math.random() * 2)));
        return;
      }
      if (d.blocked) {
        d.down = 0;
        d.up = 0;
        d.ping = 0;
        return;
      }
      const jitterD = (Math.random() - 0.48) * (d.baseDown * 0.45 + 1.2);
      const jitterU = (Math.random() - 0.48) * (d.baseUp * 0.45 + 0.5);
      let nextD = Math.max(0.1, (d.baseDown || 2) + jitterD);
      let nextU = Math.max(0.1, (d.baseUp || 0.6) + jitterU);
      if (d.downLimit > 0) nextD = Math.min(nextD, d.downLimit);
      if (d.upLimit > 0) nextU = Math.min(nextU, d.upLimit);
      d.down = Number(nextD.toFixed(1));
      d.up = Number(nextU.toFixed(1));
      d.ping = Math.max(2, Math.round((d.ping || 15) + (Math.random() - 0.5) * 6));
      d.usageMB += (d.down + d.up) * 0.08;
      totalDown += d.down;
      totalUp += d.up;
    });

    state.downHistory.push(Number(totalDown.toFixed(1)));
    state.upHistory.push(Number(totalUp.toFixed(1)));
    if (state.downHistory.length > 40) state.downHistory.shift();
    if (state.upHistory.length > 40) state.upHistory.shift();

    renderKPIs();
    renderDevices();
    drawChart();
  }

  const PORT_NAMES = {
    22: "SSH", 53: "DNS", 80: "HTTP", 443: "HTTPS", 445: "SMB",
    554: "RTSP/Cam", 8000: "Hikvision", 8008: "Cast/TV", 8080: "HTTP-Alt",
    37777: "Dahua CCTV", 62078: "iOS"
  };

  function applyImportedPayload(payload, sourceLabel) {
    const list = Array.isArray(payload) ? payload : payload?.devices;
    if (!Array.isArray(list) || list.length === 0) {
      throw new Error("empty");
    }
    state.devices = list.map((item, idx) => ({
      id: item.id || `imp-${idx}-${Date.now()}`,
      name: item.name || item.hostname || `Device ${idx + 1}`,
      hostname: item.hostname || "",
      ip: String(item.ip || "192.168.1.2"),
      mac: String(item.mac || "00:00:00:00:00:00").toUpperCase(),
      vendor: item.vendor || "Unknown",
      type: TYPE_ICON[item.type] ? item.type : "phone",
      isGateway: Boolean(item.isGateway),
      isSelf: Boolean(item.isSelf),
      blocked: Boolean(item.blocked),
      trusted: Boolean(item.trusted),
      downLimit: Number(item.downLimit || 0),
      upLimit: Number(item.upLimit || 0),
      down: Number(item.down || 0),
      up: Number(item.up || 0),
      baseDown: Number(item.baseDown || item.down || 0),
      baseUp: Number(item.baseUp || item.up || 0),
      ping: Number(item.ping || 0),
      usageMB: Number(item.usageMB || 0),
      schedule: item.schedule || "always",
      openPorts: Array.isArray(item.openPorts) ? item.openPorts : [],
      notes: item.notes || ""
    }));
    if (payload && !Array.isArray(payload)) {
      if (payload.subnet) state.subnet = payload.subnet;
      if (payload.gateway) state.gateway = payload.gateway;
      if (payload.mode === "live") state.dataMode = "live";
      else state.dataMode = "live";
    } else {
      state.dataMode = "live";
    }
    state.lastScan = payload?.scannedAt || new Date().toLocaleTimeString();
    addLog(`${t("importSuccess")} (${state.devices.length}) — ${sourceLabel}`, "emerald");
    toast(`${t("importSuccess")} (${state.devices.length})`, "emerald");
    applyI18n();
    persist();
  }

  async function runScan(type) {
    if (state.scanning) return;

    // If a local scanner.py API URL is configured, perform a REAL scan
    if (state.agentUrl) {
      state.scanning = true;
      $("fastScanBtn").disabled = true;
      $("deepScanBtn").disabled = true;
      $("scanBanner").classList.remove("hidden");
      $("scanLabel").textContent = type === "fast" ? t("scanningFast") : t("scanningDeep");
      $("scanFill").style.width = "55%";
      $("scanPercent").textContent = "55%";
      try {
        const sep = state.agentUrl.includes("?") ? "&" : "?";
        const url = type === "deep" ? `${state.agentUrl}${sep}deep=1` : state.agentUrl;
        const resp = await fetch(url, { cache: "no-store" });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const json = await resp.json();
        $("scanFill").style.width = "100%";
        $("scanPercent").textContent = "100%";
        applyImportedPayload(json, "scanner.py");
      } catch (err) {
        toast(t("agentError"), "rose");
        addLog(`${t("agentError")}: ${err.message}`, "rose");
      } finally {
        state.scanning = false;
        $("fastScanBtn").disabled = false;
        $("deepScanBtn").disabled = false;
        setTimeout(() => $("scanBanner").classList.add("hidden"), 450);
      }
      return;
    }

    state.scanning = true;
    $("fastScanBtn").disabled = true;
    $("deepScanBtn").disabled = true;
    $("scanBanner").classList.remove("hidden");
    $("scanLabel").textContent = type === "fast" ? t("scanningFast") : t("scanningDeep");

    let p = 0;
    const step = type === "fast" ? 20 : 10;
    const interval = type === "fast" ? 180 : 240;

    const timer = setInterval(() => {
      p = Math.min(100, p + step);
      $("scanFill").style.width = `${p}%`;
      $("scanPercent").textContent = `${p}%`;
      if (p >= 100) {
        clearInterval(timer);
        state.scanning = false;
        $("fastScanBtn").disabled = false;
        $("deepScanBtn").disabled = false;
        setTimeout(() => $("scanBanner").classList.add("hidden"), 450);

        state.lastScan = new Date().toLocaleTimeString();
        $("lastScanText").textContent = `${t("lastScanPrefix")}: ${state.lastScan}`;

        if (type === "deep" && state.devices.length < 13 && Math.random() > 0.3) {
          const base = state.subnet.split(".").slice(0, 3).join(".");
          const octet = Math.floor(50 + Math.random() * 140);
          const vendors = ["Huawei", "OnePlus", "Amazon", "Dell", "Roku", "Xiaomi"];
          const names = ["Smart Speaker", "Guest Phone", "Work Laptop", "Echo Dot", "Streaming Stick"];
          const newDev = {
            id: `dev-${Date.now()}`,
            name: names[Math.floor(Math.random() * names.length)],
            ip: `${base}.${octet}`,
            mac: Array.from({ length: 6 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0").toUpperCase()).join(":"),
            vendor: vendors[Math.floor(Math.random() * vendors.length)],
            type: ["phone", "laptop", "iot", "tv"][Math.floor(Math.random() * 4)],
            isGateway: false,
            isSelf: false,
            blocked: false,
            trusted: false,
            downLimit: 0,
            upLimit: 0,
            down: 1.5,
            up: 0.4,
            baseDown: 3.5,
            baseUp: 0.8,
            ping: 24,
            usageMB: 120,
            schedule: "always",
            notes: "Discovered via scan"
          };
          state.devices.push(newDev);
          if (state.alertNew) {
            toast(`${t("justAdded")}: ${newDev.name} (${newDev.ip})`, "amber");
          }
          addLog(`${state.lang === "ar" ? "تم اكتشاف جهاز جديد:" : "New device discovered:"} ${newDev.name} (${newDev.ip})`, "amber");
        } else {
          addLog(
            type === "fast"
              ? (state.lang === "ar" ? `اكتمل الفحص السريع (${state.devices.length} أجهزة)` : `Fast ARP scan complete (${state.devices.length} devices)`)
              : (state.lang === "ar" ? `اكتمل الفحص العميق (${state.devices.length} أجهزة)` : `Deep Ping scan complete (${state.devices.length} devices)`),
            "emerald"
          );
        }
        renderAll();
        persist();
      }
    }, interval);
  }

  function openDeviceModal(id) {
    const d = state.devices.find((x) => x.id === id);
    if (!d) return;
    state.editingId = id;
    $("deviceModalTitle").textContent = `${TYPE_ICON[d.type] || "📱"} ${d.name}`;
    $("deviceModalSub").textContent = `${d.ip} · ${d.mac} · ${d.vendor}`;
    $("editAlias").value = d.name;
    $("editType").value = d.type;
    $("editSchedule").value = d.schedule || "always";
    $("editNotes").value = d.notes || "";
    $("downLimitSlider").value = d.downLimit || 0;
    $("upLimitSlider").value = d.upLimit || 0;
    updateSliderLabels();

    const blockBtn = $("modalBlockBtn");
    blockBtn.disabled = d.isGateway || d.isSelf;
    blockBtn.textContent = d.blocked ? t("unblock") : t("block");
    blockBtn.className = `btn ${d.blocked ? "btn-success-soft" : "btn-danger-soft"}`;
    $("modalDeleteBtn").disabled = d.isGateway || d.isSelf;

    $("deviceStats").innerHTML = `
      <div class="stat-mini"><span>${t("dataToday")}</span><strong>${(d.usageMB / 1024).toFixed(2)} GB</strong></div>
      <div class="stat-mini"><span>${t("pingLabel")}</span><strong>${d.ping ? `${d.ping} ms` : "—"}</strong></div>
      <div class="stat-mini"><span>${t("lastSeen")}</span><strong>${t("now")}</strong></div>
    `;

    const portsEl = $("devicePorts");
    const ports = Array.isArray(d.openPorts) ? d.openPorts : [];
    if (ports.length > 0) {
      portsEl.innerHTML = ports.map((p) => `<span class="port-chip">${p} (${PORT_NAMES[p] || "TCP"})</span>`).join("");
    } else {
      portsEl.innerHTML = `<span class="muted">${t("noOpenPorts")}</span>`;
    }

    $("dumpMeta").textContent = d.blocked ? t("blocked") : t("online");
    const ts = () => new Date().toLocaleTimeString([], { hour12: false });
    $("deviceDump").textContent = d.blocked
      ? `[${ts()}] POLICY   ${d.ip} -> BLOCKED (no packets forwarded)\n[${ts()}] SHIELD   Gateway ARP protection active`
      : [
          `[${ts()}] DNS      ${d.ip} -> 192.168.1.1   QUERY A api.github.com (14ms)`,
          `[${ts()}] TLSv1.3  ${d.ip} -> 142.250.74.46  ${d.down.toFixed(1)} Mbps down`,
          `[${ts()}] UDP/443  ${d.ip} -> 157.240.22.35  QUIC stream (${d.up.toFixed(1)} Mbps up)`,
          `[${ts()}] ICMP     ${d.ip} <- ${state.gateway}  RTT ${d.ping || 5} ms`
        ].join("\n");

    $("deviceModal").classList.remove("hidden");
  }

  function updateSliderLabels() {
    const d = Number($("downLimitSlider").value);
    const u = Number($("upLimitSlider").value);
    $("downLimitVal").textContent = d === 0 ? t("unlimited") : `${d} Mbps`;
    $("upLimitVal").textContent = u === 0 ? t("unlimited") : `${u} Mbps`;
  }

  function exportFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Event Bindings
  $("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    applyI18n();
    persist();
  });

  $("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    drawChart();
    persist();
  });

  $("ifaceSelect").addEventListener("change", (e) => {
    state.iface = e.target.value;
    addLog(`${state.lang === "ar" ? "تم تبديل واجهة الشبكة إلى" : "Switched interface to"} ${state.iface}`, "cyan");
    persist();
  });

  $("fastScanBtn").addEventListener("click", () => runScan("fast"));
  $("deepScanBtn").addEventListener("click", () => runScan("deep"));

  $("blockAllBtn").addEventListener("click", () => {
    state.devices.forEach((d) => {
      if (!d.isGateway && !d.isSelf && !d.trusted) {
        d.blocked = true;
        d.down = 0;
        d.up = 0;
        d.ping = 0;
      }
    });
    addLog(state.lang === "ar" ? "تم حظر جميع الأجهزة غير الموثوقة" : "Blocked all non-trusted devices", "rose");
    toast(state.lang === "ar" ? "تم حظر الأجهزة غير الموثوقة (تم استثناء الموثوقة وجهازك)" : "Blocked non-trusted devices (trusted & self kept online)", "rose");
    renderAll();
    persist();
  });

  $("unblockAllBtn").addEventListener("click", () => {
    state.devices.forEach((d) => { d.blocked = false; });
    addLog(state.lang === "ar" ? "تم السماح لجميع الأجهزة بالوصول" : "Allowed all devices back online", "emerald");
    toast(state.lang === "ar" ? "تم إلغاء الحظر عن جميع الأجهزة" : "All devices unblocked", "emerald");
    renderAll();
    persist();
  });

  $("shieldToggle").addEventListener("click", () => {
    state.shieldOn = !state.shieldOn;
    updateToggleChips();
    $("kpiShieldText").textContent = state.shieldOn ? t("shieldOn") : t("shieldOff");
    addLog(state.shieldOn ? t("shieldOn") : t("shieldOff"), state.shieldOn ? "emerald" : "rose");
    persist();
  });

  $("liveToggle").addEventListener("click", () => {
    state.liveOn = !state.liveOn;
    updateToggleChips();
    persist();
  });

  $("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderDevices();
  });

  $("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderDevices();
  });

  $("filterTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    document.querySelectorAll(".tab").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    state.filter = btn.dataset.filter;
    renderDevices();
  });

  $("devicesBody").addEventListener("click", (e) => {
    const copy = e.target.closest("[data-copy]");
    if (copy) {
      navigator.clipboard?.writeText(copy.dataset.copy).catch(() => {});
      toast(`${t("copied")}: ${copy.dataset.copy}`, "emerald");
      return;
    }
    const blk = e.target.closest("[data-toggle-block]");
    if (blk) {
      const d = state.devices.find((x) => x.id === blk.dataset.toggleBlock);
      if (!d || d.isGateway || d.isSelf) return;
      d.blocked = !d.blocked;
      if (d.blocked) { d.down = 0; d.up = 0; d.ping = 0; }
      addLog(`${d.blocked ? (state.lang === "ar" ? "حظر" : "Blocked") : (state.lang === "ar" ? "سماح" : "Allowed")}: ${d.name} (${d.ip})`, d.blocked ? "rose" : "emerald");
      renderAll();
      persist();
      return;
    }
    const tr = e.target.closest("[data-toggle-trust]");
    if (tr) {
      const d = state.devices.find((x) => x.id === tr.dataset.toggleTrust);
      if (!d) return;
      d.trusted = !d.trusted;
      addLog(`${d.trusted ? "★" : "☆"} ${d.name}`, "amber");
      renderAll();
      persist();
      return;
    }
    const mg = e.target.closest("[data-manage]");
    if (mg) openDeviceModal(mg.dataset.manage);
  });

  $("downLimitSlider").addEventListener("input", updateSliderLabels);
  $("upLimitSlider").addEventListener("input", updateSliderLabels);
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [d, u] = btn.dataset.preset.split(",");
      $("downLimitSlider").value = d;
      $("upLimitSlider").value = u;
      updateSliderLabels();
    });
  });

  $("saveDeviceBtn").addEventListener("click", () => {
    const d = state.devices.find((x) => x.id === state.editingId);
    if (!d) return;
    d.name = $("editAlias").value.trim() || d.name;
    d.type = $("editType").value;
    d.downLimit = Number($("downLimitSlider").value);
    d.upLimit = Number($("upLimitSlider").value);
    d.schedule = $("editSchedule").value;
    d.notes = $("editNotes").value.trim();
    $("deviceModal").classList.add("hidden");
    addLog(`${t("saved")}: ${d.name}`, "cyan");
    toast(t("saved"), "emerald");
    renderAll();
    persist();
  });

  $("modalBlockBtn").addEventListener("click", () => {
    const d = state.devices.find((x) => x.id === state.editingId);
    if (!d || d.isGateway || d.isSelf) return;
    d.blocked = !d.blocked;
    $("modalBlockBtn").textContent = d.blocked ? t("unblock") : t("block");
    $("modalBlockBtn").className = `btn ${d.blocked ? "btn-success-soft" : "btn-danger-soft"}`;
    renderAll();
    persist();
  });

  $("modalDeleteBtn").addEventListener("click", () => {
    const d = state.devices.find((x) => x.id === state.editingId);
    if (!d || d.isGateway || d.isSelf) return;
    state.devices = state.devices.filter((x) => x.id !== d.id);
    $("deviceModal").classList.add("hidden");
    addLog(`${state.lang === "ar" ? "تم حذف الجهاز:" : "Removed device:"} ${d.name}`, "amber");
    renderAll();
    persist();
  });

  $("addDeviceBtn").addEventListener("click", () => $("addModal").classList.remove("hidden"));
  $("confirmAddBtn").addEventListener("click", () => {
    const name = $("newName").value.trim() || "New Device";
    const ip = $("newIp").value.trim() || `192.168.1.${Math.floor(50 + Math.random() * 150)}`;
    const mac = $("newMac").value.trim() || Array.from({ length: 6 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0").toUpperCase()).join(":");
    const vendor = $("newVendor").value.trim() || "Generic";
    const type = $("newType").value;
    state.devices.push({
      id: `dev-${Date.now()}`,
      name, ip, mac, vendor, type,
      isGateway: false, isSelf: false, blocked: false, trusted: false,
      downLimit: 0, upLimit: 0, down: 0.5, up: 0.2, baseDown: 3, baseUp: 0.8,
      ping: 15, usageMB: 0, schedule: "always", notes: ""
    });
    $("addModal").classList.add("hidden");
    $("newName").value = ""; $("newIp").value = ""; $("newMac").value = ""; $("newVendor").value = "";
    toast(`${t("justAdded")}: ${name}`, "emerald");
    addLog(`${t("justAdded")}: ${name} (${ip})`, "emerald");
    renderAll();
    persist();
  });

  $("settingsBtn").addEventListener("click", () => {
    $("setSubnet").value = state.subnet;
    $("setGateway").value = state.gateway;
    $("setAgentUrl").value = state.agentUrl || "";
    $("setRefresh").value = String(state.refreshMs);
    $("setAutoProtect").checked = state.shieldOn;
    $("setAlertNew").checked = state.alertNew;
    $("settingsModal").classList.remove("hidden");
  });

  let ticker = null;
  function startTicker() {
    if (ticker) clearInterval(ticker);
    ticker = setInterval(tickTraffic, state.refreshMs);
  }

  $("saveSettingsBtn").addEventListener("click", () => {
    state.subnet = $("setSubnet").value;
    state.gateway = $("setGateway").value.trim() || "192.168.1.1";
    state.agentUrl = $("setAgentUrl").value.trim();
    state.refreshMs = Number($("setRefresh").value) || 1500;
    state.shieldOn = $("setAutoProtect").checked;
    state.alertNew = $("setAlertNew").checked;
    $("subnetBadge").textContent = state.subnet;
    $("settingsModal").classList.add("hidden");
    startTicker();
    applyI18n();
    toast(t("saved"), "emerald");
    persist();
  });

  $("resetDataBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state.devices = defaultDevices();
    state.dataMode = "demo";
    state.agentUrl = "";
    state.logs = [];
    state.peakDown = 0;
    state.peakUp = 0;
    $("settingsModal").classList.add("hidden");
    addLog(t("resetDone"), "emerald");
    toast(t("resetDone"), "emerald");
    renderAll();
  });

  $("aboutBtn").addEventListener("click", () => $("aboutModal").classList.remove("hidden"));
  $("clearLogBtn").addEventListener("click", () => { state.logs = []; renderLogs(); persist(); });

  $("importJsonBtn").addEventListener("click", () => $("importJsonInput").click());
  $("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        applyImportedPayload(parsed, file.name);
      } catch (_) {
        toast(t("importError"), "rose");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  $("exportJsonBtn").addEventListener("click", () => {
    exportFile("network-devices.json", JSON.stringify(state.devices, null, 2), "application/json");
    toast("JSON exported", "emerald");
  });

  $("exportCsvBtn").addEventListener("click", () => {
    const header = "Name,IP,MAC,Vendor,Type,Status,Download_Mbps,Upload_Mbps,Down_Limit,Up_Limit,Usage_MB";
    const rows = state.devices.map((d) => [
      `"${String(d.name).replace(/"/g, '""')}"`, d.ip, d.mac, `"${d.vendor}"`, d.type, getStatus(d),
      d.down, d.up, d.downLimit, d.upLimit, Math.round(d.usageMB)
    ].join(","));
    exportFile("network-devices.csv", [header, ...rows].join("\n"), "text/csv;charset=utf-8");
    toast("CSV exported", "emerald");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => $(btn.dataset.closeModal).classList.add("hidden"));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });

  window.addEventListener("resize", drawChart);

  if (state.logs.length === 0) {
    addLog(state.lang === "ar" ? "تم تشغيل منصة NetCut Pro بنجاح" : "NetCut Pro platform initialized", "emerald");
    addLog(state.lang === "ar" ? "تم تحميل 9 أجهزة على الشبكة 192.168.1.0/24" : "Loaded 9 devices on 192.168.1.0/24", "cyan");
  }

  applyI18n();
  tickTraffic();
  startTicker();
})();
