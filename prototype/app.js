/* Presentation and navigation. All mutations go through the rules in state.js. */
"use strict";
(() => {
  const $ = selector => document.querySelector(selector);
  const main = $("#main"), dialog = $("#dialog");
  const repo = "https://github.com/asaaaanmyrza/Ulesh";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const iconPaths = {
    pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    store:'<path d="m3 9 2-5h14l2 5M3 9h18v2a3 3 0 0 1-4.5 2 3 3 0 0 1-4.5 0 3 3 0 0 1-4.5 0A3 3 0 0 1 3 11Zm2 5v6h14v-6M9 20v-5h5v5"/>',
    hands:'<path d="m2 13 4-2 4 3h5q2 0 2 2M3 18l6 3 8-2 5-6q-1-2-3 0l-4 3H9M14 10s-5-3-5-6q1-4 5-1 4-3 5 1 0 3-5 6Z"/>',
    leaf:'<path d="M20 3Q4 2 4 13q0 7 7 6Q20 18 20 3Z"/><path d="M3 21 15 9"/>',
    sprout:'<path d="M12 21V11M12 15Q3 16 3 7q9 0 9 8Zm0-4Q12 3 21 3q0 9-9 8Z"/>',
    box:'<path d="m3 7 9-4 9 4-9 4Zm0 0v10l9 4 9-4V7m-9 4v10m-5-16 9 4"/>',
    bread:'<path d="M4 19q-5-4 4-12 8-8 12-3 5 5-5 13-8 7-11 2Zm5-10 4 3m0-7 4 3m-12 5 4 3"/>',
    meal:'<path d="M3 12h18q-1 8-9 8t-9-8Zm3 9h12M7 8q3-2 0-5m5 5q3-2 0-5m5 5q3-2 0-5"/>',
    pantry:'<path d="M6 3h12v4H6zM7 7l-2 4v8q0 2 2 2h10q2 0 2-2v-8l-2-4ZM5 12h14M5 17h14"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    github:'<path fill="currentColor" stroke="none" d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.5.1.7-.2.7-.5v-2c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.4-2.3-.3-4.7-1.2-4.7-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.4-1.4.1-2.9 0 0 .9-.3 3 1.1a10 10 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.5 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.2-2.4 5.1-4.7 5.4.4.3.7 1 .7 2v2.8c0 .3.2.6.7.5A11.1 11.1 0 0 0 12 .9Z"/>',
    external:'<path d="M13 4h7v7m0-7L10 14m0-10H5q-1 0-1 1v14q0 1 1 1h14q1 0 1-1v-5"/>',
    swap:'<path d="M3 8h17l-4-4m5 12H4l4 4"/>', check:'<path d="m4 12 5 5 11-11"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>', plus:'<path d="M12 4v16M4 12h16"/>',
    back:'<path d="m14 5-7 7 7 7"/>', warn:'<path d="m12 3 10 17H2Zm0 6v5m0 3v.2"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.2"/>',
    clipboard:'<path d="M8 5H5v16h14V5h-3"/><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M8 12h8m-8 4h6"/>',
    reset:'<path d="M3 5v6h6M3 11a9 9 0 1 1 1 6"/>', shield:'<path d="m12 2 8 3v7q0 6-8 10-8-4-8-10V5Z"/><path d="m8 11 3 3 5-5"/>'
  };
  const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[name]+'</svg>';
  const foods = {"Bakery":["bakery","bread"],"Produce":["produce","leaf"],"Prepared meals":["meals","meal"],"Pantry":["pantry","pantry"]};
  const art = cat => './assets/' + foods[cat][0] + '.svg';
  const brand = '<a class="brand" href="#home" aria-label="Ulesh home"><img src="./assets/mark.svg" width="36" height="36" alt="">Ulesh</a>';
  const gh = '<a class="github" href="'+repo+'" target="_blank" rel="noopener noreferrer">'+icon("github")+' GitHub '+icon("external")+'</a>';
  const labels = {request:"Request donation", approve:"Approve request", reject:"Reject request", withdraw:"Withdraw request", cancel:"Cancel listing", clarify:"Clarify allergens", handover:"Confirm handover", receive:"Confirm receipt"};
  const copy = {request:"Request sent to the donor.", approve:"Request approved.", reject:"Request rejected. The listing has been updated.", withdraw:"Request withdrawn.", cancel:"Listing cancelled.", clarify:"Allergen information updated.", handover:"Handover recorded. The charity can now confirm receipt.", receive:"Receipt confirmed. Transfer completed."};
  function dateFormat(options) {
    const formatter = new Intl.DateTimeFormat("en-GB", {timeZone:"UTC", ...options});
    return time => formatter.format(time + 5 * 3600000);
  }
  const dayFmt = dateFormat({day:"numeric",month:"short"});
  const timeFmt = dateFormat({hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  const date = n => dayFmt(n) + ", " + timeFmt(n);
  const today = n => Ulesh.localTime(n).slice(0,10);
  function windowText(d) {
    const day = today(d.start) === today(Date.now()) ? "Today" : dayFmt(d.start);
    return day + ", " + timeFmt(d.start) + "–" + (today(d.start) === today(d.end) ? "" : dayFmt(d.end)+" ") + timeFmt(d.end);
  }
  const routePart = value => encodeURIComponent(value);
  function route() {
    const [section="home", ...parts] = (location.hash.slice(1) || "home").split("/");
    const donor = section === "donor", charity = section === "charity";
    const slug = donor && Object.hasOwn(Ulesh.donors, parts[0]) ? parts.shift() : "juniper";
    return {section, page:parts[0] || "", id:parts[1] || "", slug,
      actor: {role:donor ? "donor" : charity ? "charity" : "visitor", org:donor ? Ulesh.donors[slug] : Ulesh.CHARITY},
      base: donor ? "#donor/"+slug : "#charity"};
  }
  function donorBase(d) {
    const slug = Object.keys(Ulesh.donors).find(key => Ulesh.donors[key] === d?.donor);
    return "#donor/" + (slug || "juniper");
  }
  let view = route(), boardCat = "All food", donorFilter = "All listings";
  let catalog = {query:"", category:"All food", district:"All districts"};
  let toastTimer;
  function notify(message, error=false) {
    const toast = $("#toast");
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.className = "visible" + (error ? " error" : "");
    toastTimer = setTimeout(() => {toast.className=""; toast.textContent="";}, 5500);
  }
  const available = () => Ulesh.donations.filter(d => d.status === "Available");
  const item = () => Ulesh.donations.find(d => d.id === view.id);
  function status(d) {
    const wording = d.handover && d.status === "Approved" ? "Awaiting receipt" : d.status;
    return '<span class="status s-'+esc(d.status.toLowerCase())+'"><i aria-hidden="true"></i>'+esc(wording)+'</span>';
  }
  const tag = (symbol, value) => '<span class="meta">'+icon(symbol)+esc(value)+'</span>';
  function header() {
    const links = [["home","Overview"],["board","Donation board"],["how","How it works"],["about","About"]];
    $("#header").innerHTML = '<div class="container head-inner">'+brand+'<nav id="primary-nav" aria-label="Primary">'+links.map(([url,name])=>'<a href="#'+url+'" '+(view.section===url?'aria-current="page"':'')+'>'+name+'</a>').join("")+'</nav><div class="head-tools">'+gh+'<button class="menu" data-menu aria-label="Open navigation" aria-controls="primary-nav" aria-expanded="false">'+icon("menu")+'</button></div></div>';
  }
  function footer() {
    $("#footer").innerHTML = '<div class="container foot-inner">'+brand+'<span>Student prototype · Synthetic data</span><a href="#about">About &amp; open source</a><button class="text-button" data-reset>'+icon("reset")+' Reset demo</button></div>';
  }
  function card(d, full = false) {
    const url = (view.section === "donor" ? view.base : "#charity") + "/item/" + routePart(d.id);
    const safety = full ? `
      <dl class="card-facts">
        <dt>Collection</dt><dd>${esc(d.pickup)}</dd>
        <dt>Use by</dt><dd>${date(d.useBy)}</dd>
        <dt>Storage</dt><dd>${esc(d.storage)}</dd>
        <dt>Allergens</dt><dd class="${Ulesh.unknown(d.allergens) ? "attention" : ""}">${esc(d.allergens)}</dd>
      </dl>` : "";
    return `
      <article class="food-card">
        <a class="card-link" href="${esc(url)}">
          <div class="food-art"><img src="${art(d.category)}" alt="">${status(d)}</div>
          <div class="card-body">
            <div class="card-kicker">
              <span>${icon(foods[d.category][1])}${esc(d.category)}</span>
              <b>${esc(d.quantity)} ${esc(d.unit)}</b>
            </div>
            <h3>${esc(d.name)}</h3>
            <div class="donor-name">${esc(d.donor)}</div>
            <div class="card-meta">
              ${tag("pin",d.district + " district")}${tag("clock",windowText(d))}
            </div>
            ${safety}
          </div>
        </a>
      </article>`;
  }

  function empty(title, detail, action="") {
    return '<div class="empty">'+icon("box")+'<h3>'+esc(title)+'</h3><p>'+esc(detail)+'</p>'+action+'</div>';
  }
  function chipRow(values, selection, attr) {
    return '<div class="chips" role="group" aria-label="Filter listings">'+values.map(v=>'<button '+attr+'="'+esc(v)+'" aria-pressed="'+(v===selection)+'">'+esc(v)+'</button>').join("")+'</div>';
  }
  function publicBoard() {
    const listings = available().filter(d=>boardCat==="All food" || d.category===boardCat);
    return '<section class="board section-rule" id="board"><div class="container"><div class="section-heading"><div><div class="eyebrow"><span class="rule"></span> Donation board</div><h2>Available donations</h2></div><a class="btn quiet" href="#charity">'+icon("grid")+' Open catalog</a></div>'+
      '<div class="board-controls">'+chipRow(["All food",...Ulesh.categories], boardCat,"data-category")+'<span class="board-place">'+icon("pin")+' Almaty · UTC+5</span></div>'+
      '<div class="card-grid">'+(listings.length?listings.slice(0,3).map(d=>card(d)).join(""):empty("No available listings here","Choose another category to explore the board."))+'</div></div></section>';
  }
  function how() {
    const steps = [["store","Publish surplus food","The donor lists the food, quantity, ingredients, storage needs, and collection window."],["hands","Arrange a pickup","A charity requests the listing. The donor reviews the request and approves collection."],["check","Confirm the transfer","The donor records handover and the charity confirms receipt. Both see the completed transfer."]];
    return '<section id="how" class="how section-rule"><div class="container"><div class="eyebrow"><span class="rule"></span> How it works</div><h2>From kitchen to community</h2><div class="steps">'+steps.map(([i,t,d])=>'<article><span class="step-icon">'+icon(i)+'</span><h3>'+t+'</h3><p>'+d+'</p></article>').join("")+'</div></div></section>';
  }
  function mission() {
    return '<section class="mission section-rule"><div class="container mission-inner"><div><div class="eyebrow">'+icon("sprout")+' Open-source project</div><h2>Why share surplus?</h2></div><div><p>Safe food can go to waste when kitchens and charities cannot coordinate a pickup in time. Ulesh gives both sides a shared listing, collection window, and transfer record.</p><ul class="sdg-list"><li>SDG 2 · Zero Hunger</li><li>SDG 12 · Responsible Consumption and Production</li><li>SDG 17 · Partnerships for the Goals</li></ul><a class="project-link" href="#about">Project mission and MIT license</a></div></div></section>';
  }
  function home() {
    return `
      <section class="hero container">
        <div class="hero-copy">
          <div class="hero-label">${icon("sprout")} Community food exchange</div>
          <h1>Good food.<br><em>Shared locally.</em></h1>
          <p>Connecting surplus food from Almaty’s kitchens with the charities that bring it to the community.</p>
          <div class="hero-actions">
            <a class="btn primary" href="#donor/juniper">${icon("store")} Donor workspace</a>
            <a class="btn secondary" href="#charity">${icon("hands")} Charity workspace</a>
          </div>
          <div class="hero-meta">
            ${tag("pin","Almaty, Kazakhstan")}<span class="divider"></span>
            <span class="demo-dot"></span> Student prototype
          </div>
        </div>
        <div class="hero-art">
          <img src="./assets/market-bag.svg" alt="Illustrated Ulesh grocery bag filled with bread, leafy greens, and carrots against an Almaty landscape.">
        </div>
      </section>
      ${publicBoard()}${how()}${mission()}`;
  }

  function about() {
    return '<div class="container page about"><div class="eyebrow">'+icon("sprout")+' About the project</div><h1>About Ulesh</h1><p class="lead">A local food exchange for kitchens with safe surplus food and charities coordinating the next meal.</p><div class="about-grid"><section class="panel"><h2>Open source</h2><p>Ulesh is an academic open-source project in Kazakhstan, shared under the MIT License. Its design follows Digital Public Goods principles of openness, accessibility, privacy, and Do No Harm.</p>'+gh+'</section><section class="panel"><h2>Shared goals</h2><ul class="goals"><li><b>SDG 2</b> Zero Hunger</li><li><b>SDG 12</b> Responsible Consumption and Production</li><li><b>SDG 17</b> Partnerships for the Goals</li></ul></section><section class="panel"><h2>Inside the prototype</h2><p>Every listing and organization is fictional. Simulated roles share demo records in this browser. Use fictional details when publishing. Reset demo restores the sample listings.</p><p>All pickup and use-by times are shown in Almaty time (UTC+5).</p></section><section class="panel"><h2>Before real-world use</h2><p>A deployed service would require backend validation, verified organizations, access controls, and legal and food safety review. Real transfers require independent checks of ingredients, handling, and temperature.</p></section></div></div>';
  }
  function workspaceBar(d=null) {
    const donor = view.section==="donor";
    const target = (donor?"#charity":donorBase(d))+(d?"/item/"+routePart(d.id):"");
    return '<div class="workspace-bar"><div class="container workspace-inner"><div class="identity">'+icon(donor?"store":"hands")+'<span>'+(donor?"Donor":"Charity")+' workspace</span><i></i><b>'+esc(view.actor.org)+'</b></div><a href="'+target+'" class="switch">'+icon("swap")+' Switch to '+(donor?"charity":"donor")+'</a></div></div>';
  }
  function metric(title,value,symbol) {
    return '<div class="metric"><div>'+icon(symbol)+'<span>'+esc(title)+'</span></div><strong>'+value+'</strong></div>';
  }
  function row(d, requestRecord=null) {
    return '<a class="listing-row" href="'+view.base+'/item/'+routePart(d.id)+'"><img src="'+art(d.category)+'" alt=""><div class="row-title"><strong>'+esc(d.name)+'</strong><small>'+esc(requestRecord ? d.donor : d.quantity+" "+d.unit+" · "+d.category)+'</small></div><div class="row-secondary">'+(requestRecord?'Request · '+esc(requestRecord.status):esc(d.district)+' district')+'<small>'+(requestRecord?date(requestRecord.at):windowText(d))+'</small></div>'+status(d)+'</a>';
  }
  function donorPage() {
    const own = Ulesh.donations.filter(d=>d.donor===view.actor.org);
    const count = s=>own.filter(d=>d.status===s).length;
    const shown = own.filter(d=>donorFilter==="All listings" || d.status===donorFilter);
    // Pending requests and transfers surface before idle or closed listings.
    const rank = ["Requested","Approved","Available","Completed","Cancelled","Expired"];
    shown.sort((a,b)=>rank.indexOf(a.status)-rank.indexOf(b.status));
    return workspaceBar()+'<div class="container page"><div class="section-heading"><div><div class="eyebrow">'+icon("store")+' Donor dashboard</div><h1>Your donations</h1></div><a class="btn primary" href="'+view.base+'/create">'+icon("plus")+' Create donation</a></div><div class="context-line"><label for="org">Demo kitchen</label><select id="org">'+Object.entries(Ulesh.donors).map(([k,v])=>'<option value="'+k+'" '+(k===view.slug?'selected':'')+'>'+esc(v)+'</option>').join("")+'</select></div><div class="metrics">'+
      metric("Available",count("Available"),"box")+metric("Incoming requests",count("Requested"),"clipboard")+metric("Approved transfers",count("Approved"),"hands")+metric("Completed",count("Completed"),"check")+
      '</div><div class="section-heading compact"><h2>Donation activity</h2><span class="sub">Almaty time · UTC+5</span></div><div class="filter-line">'+chipRow(["All listings",...Ulesh.statuses],donorFilter,"data-donor-filter")+'</div><div class="listing-list">'+(shown.length?shown.map(d=>row(d)).join(""):empty("No listings in this view","Published donations and requests will appear here."))+'</div></div>';
  }
  const option = (value, selected) => '<option value="'+esc(value)+'" '+(value===selected?'selected':'')+'>'+esc(value)+'</option>';
  function charityTabs() {
    return '<nav class="tabs" aria-label="Charity workspace"><a href="#charity" '+(!view.page?'aria-current="page"':'')+'>Food catalog</a><a href="#charity/requests" '+(view.page==="requests"?'aria-current="page"':'')+'>My requests</a></nav>';
  }
  function filtered() {
    const q = catalog.query.trim().toLowerCase();
    return available().filter(d=>(catalog.category==="All food" || d.category===catalog.category) && (catalog.district==="All districts" || d.district===catalog.district) &&
      [d.name,d.donor,d.category,d.district,d.pickup].some(v=>String(v).toLowerCase().includes(q)));
  }
  function catalogResults() {
    const list = filtered();
    return '<div class="result-count" aria-live="polite">'+list.length+' available listing'+(list.length===1?'':'s')+' · Almaty time (UTC+5)</div><div class="card-grid">'+
      (list.length?list.map(d=>card(d,true)).join(""):empty("No matching donations","Try another district, category, or search term.",'<button class="btn secondary" data-clear>Clear filters</button>'))+'</div>';
  }
  function charityPage() {
    const requests = view.page === "requests";
    const list = Ulesh.donations.flatMap(d=>d.requests.filter(r=>r.charity===Ulesh.CHARITY).map(r=>({d,r}))).sort((a,b)=>b.r.at-a.r.at);
    return workspaceBar()+'<div class="container page"><div class="eyebrow">'+icon("hands")+' Charity dashboard</div><h1>'+(requests?"My requests":"Donation catalog")+'</h1><p class="lead">'+(requests?"Follow each request from the donor’s decision through collection.":"Find available surplus food and coordinate collection with a local donor.")+'</p>'+charityTabs()+
      (requests ? '<div class="listing-list">'+(list.length?list.map(({d,r})=>row(d,r)).join(""):empty("No requests yet","Open the food catalog and request a donation."))+'</div>' :
      '<div class="filters"><label>Search donations<span class="search-box">'+icon("search")+'<input id="query" type="search" maxlength="120" placeholder="Food, donor, or district" value="'+esc(catalog.query)+'"></span></label><label>Category<select id="category">'+["All food",...Ulesh.categories].map(v=>option(v,catalog.category)).join("")+'</select></label><label>District<select id="district">'+["All districts",...Ulesh.districts].map(v=>option(v,catalog.district)).join("")+'</select></label></div><div id="catalog-results">'+catalogResults()+'</div>')+'</div>';
  }
  const backLink = (url, label) => '<a class="back" href="'+url+'">'+icon("back")+esc(label)+'</a>';
  const facts = entries => '<dl class="facts">'+entries.map(([a,b])=>'<div><dt>'+esc(a)+'</dt><dd>'+esc(b)+'</dd></div>').join("")+'</dl>';
  function nextStep(d) {
    if (d.handover && d.status==="Approved") return "Handover is recorded. The recipient organization can confirm receipt, including after the pickup window closes.";
    switch (d.status) {
      case "Available": return "A charity can request the full listing while collection is open.";
      case "Requested": return "The donor can approve or reject this request. The charity may withdraw it before approval.";
      case "Approved": return Date.now()<d.start ? "The donor can confirm handover when the pickup window opens." : "The donor confirms handover after collection. The charity then confirms receipt.";
      case "Completed": return "The donor confirmed handover and the charity acknowledged receipt.";
      case "Expired": return "The collection deadline has passed. This listing is closed.";
      case "Cancelled": return "The donor cancelled this listing before handover.";
    }
  }
  function requestHistory(d) {
    if (!d.requests.length) return "<p>No request has been submitted.</p>";
    const rows = d.requests.slice().reverse().map(r => `
      <li><div><b>${esc(r.charity)}</b><small>${date(r.at)}</small></div><span>${esc(r.status)}</span></li>`);
    return '<ul class="history">' + rows.join("") + "</ul>";
  }

  function timeline(d) {
    const closed = ["Cancelled", "Expired"].includes(d.status);
    const steps = [
      ["Published", true],
      ["Requested", !!Ulesh.active(d) || !!d.receipt || (closed && !!d.requests.length)],
      ["Approved", d.status === "Approved" || !!d.receipt || (closed && d.events.some(e => e.label === "Approved"))],
      ["Handover", !!d.handover],
      ["Receipt", !!d.receipt]
    ];
    const milestones = steps.map(([name, done]) => `
      <li class="${done ? "done" : ""}">
        <span>${done ? icon("check") : ""}</span>${name}<small>${done ? "Recorded" : closed ? "Closed" : "Pending"}</small>
      </li>`);
    const events = d.events.map(e => `<li><b>${esc(e.label)}</b><small>${date(e.at)}</small></li>`);
    return `
      <section class="panel">
        <h2>Transfer timeline</h2><ol class="timeline">${milestones.join("")}</ol>
        <details><summary>Activity log</summary><ul class="events">${events.join("")}</ul></details>
      </section>`;
  }

  function actionPanel(d) {
    const request = Ulesh.active(d);
    const buttons = Ulesh.actions(d, view.actor).map(action => {
      const style = ["cancel", "withdraw", "reject"].includes(action) ? "quiet" : "primary";
      return `<button class="btn ${style}" data-action="${action}">${labels[action]}</button>`;
    });
    return `
      <section class="panel action-panel">
        <img class="detail-art" src="${art(d.category)}" alt="">
        <div class="action-content">
          <div class="eyebrow">Transfer status</div>
          <h2>${esc(d.handover && d.status === "Approved" ? "Awaiting receipt" : d.status)}</h2>
          <p>${nextStep(d)}</p>
          ${request ? `<p class="recipient">Recipient · ${esc(request.charity)}</p>` : ""}
          <div class="action-stack">${buttons.join("")}</div>
        </div>
      </section>`;
  }

  function details(d) {
    if (!d) return missing();
    const warning = Ulesh.unknown(d.allergens) ? `
      <div class="warning">${icon("warn")}<span><b>Allergens unknown.</b>
        The donor must clarify ingredients before handover.</span></div>` : "";
    return `${workspaceBar(d)}
      <div class="container page">
        ${backLink(view.base, view.section === "donor" ? "Your donations" : "Donation catalog")}
        <div class="detail-heading">
          <div class="eyebrow">${icon(foods[d.category][1])}${esc(d.category)}</div>
          <h1>${esc(d.name)}</h1>
          <div class="inline-meta">${status(d)}${tag("store",d.donor)}${tag("box",d.quantity + " " + d.unit)}</div>
        </div>
        <div class="details-grid">
          <div class="details-main">
            <section class="panel">
              <h2>Donation details</h2>
              ${d.description ? `<p class="description">${esc(d.description)}</p>` : ""}
              ${facts([["Food category",d.category],["Quantity",d.quantity+" "+d.unit],["Donor",d.donor]])}
            </section>
            <section class="panel">
              <h2>${icon("shield")} Food safety</h2>${warning}
              ${facts([["Allergens",d.allergens],["Storage",d.storage],["Use by",date(d.useBy)+" · UTC+5"]])}
            </section>
            <section class="panel">
              <h2>${icon("pin")} Pickup details</h2>
              ${facts([["Collection point",d.pickup],["District",d.district+", Almaty"],
                ["Pickup starts",date(d.start)],["Pickup ends",date(d.end)],["Timezone","Almaty (UTC+5)"]])}
            </section>
            <section class="panel"><h2>Request history</h2>${requestHistory(d)}</section>
          </div>
          <aside class="detail-side">${actionPanel(d)}${timeline(d)}</aside>
        </div>
      </div>`;
  }

  function field(key,label,control,extra="") {
    return '<div class="field '+extra+'"><label for="f-'+key+'">'+label+'</label>'+control+'<span class="field-error" id="err-'+key+'"></span></div>';
  }
  const input = (key,type,attrs="") => '<input id="f-'+key+'" name="'+key+'" type="'+type+'" aria-describedby="err-'+key+'" '+attrs+'>';
  function selectField(key,label,values) {
    return field(key,label,'<select required id="f-'+key+'" name="'+key+'" aria-describedby="err-'+key+'"><option value="">Select '+label.toLowerCase()+'</option>'+values.map(v=>option(v,"")).join("")+'</select>');
  }
  function createPage() {
    const now=Date.now(), datetime=(k,l,n)=>field(k,l,input(k,"datetime-local",'required value="'+Ulesh.localTime(n)+'"'));
    return workspaceBar()+'<div class="container page form-page">'+backLink(view.base,"Your donations")+'<div class="eyebrow">'+icon("store")+' '+esc(view.actor.org)+'</div><h1>Create a donation</h1><p class="lead">Use fictional food and pickup details. All fields are required unless marked optional.</p>'+
      '<form id="publish-form" novalidate><div id="form-message" role="alert"></div><fieldset class="panel"><legend>Food details</legend><div class="form-grid">'+
      field("name","Food name",input("name","text",'required maxlength="80" placeholder="e.g. Country sourdough"'),"wide")+
      selectField("category","Category",Ulesh.categories)+field("quantity","Quantity",input("quantity","number",'required min="0" step="any" placeholder="e.g. 12"'))+selectField("unit","Unit",Ulesh.units)+
      field("description","Description <small>(optional)</small>",'<textarea id="f-description" name="description" maxlength="800" aria-describedby="err-description" rows="3" placeholder="Describe the food and how it is packed."></textarea>',"wide")+'</div></fieldset>'+
      '<fieldset class="panel"><legend>Pickup and timing</legend><p class="field-note">'+icon("clock")+' Almaty time (UTC+5)</p><div class="form-grid">'+
      selectField("district","District",Ulesh.districts)+field("pickup","Collection point",input("pickup","text",'required maxlength="140" placeholder="e.g. Juniper collection counter"'))+
      datetime("start","Pickup starts",now-60000)+datetime("end","Pickup ends",now+2*3600000)+datetime("useBy","Use-by date and time",now+5*3600000)+'</div></fieldset>'+
      '<fieldset class="panel"><legend>Food safety</legend><div class="form-grid">'+
      field("allergens","Allergen information",input("allergens","text",'required maxlength="180" placeholder="e.g. Wheat (gluten), sesame"')+'<label class="checkbox"><input id="unknown" type="checkbox"> Allergen information is unknown</label><p class="warning" id="unknown-warning" hidden>'+icon("warn")+' Clarify allergens before confirming handover.</p>',"wide")+
      field("storage","Storage conditions",input("storage","text",'required maxlength="180" placeholder="e.g. Refrigerate at 0–4 °C"'),"wide")+'</div></fieldset>'+
      '<div class="form-actions"><a class="btn quiet" href="'+view.base+'">Cancel</a><button type="submit" class="btn primary">'+icon("plus")+' Publish donation</button></div></form></div>';
  }
  function missing() {
    return '<div class="container page">'+empty("Page unavailable","This page or donation could not be found.",'<a class="btn primary" href="#home">Return to overview</a>')+'</div>';
  }
  function render(navigate=false) {
    Ulesh.refresh();
    view = route();
    header(); footer();
    let html;
    if (["home","board","how"].includes(view.section)) html=home();
    else if (view.section==="about") html=about();
    else if (["donor","charity"].includes(view.section)) {
      if (view.page==="item") html=details(item());
      else if (view.section==="donor" && view.page==="create") html=createPage();
      else if (view.section==="donor" && !view.page) html=donorPage();
      else if (view.section==="charity" && ["","requests"].includes(view.page)) html=charityPage();
    }
    main.innerHTML = html || missing();
    if (!Ulesh.persistent) main.insertAdjacentHTML("afterbegin",'<div class="memory-note">Demo changes are held in memory for this session.</div>');
    document.title=(main.querySelector("h1")?.textContent || "Community food exchange")+" · Ulesh";
    if (navigate) {
      main.focus({preventScroll:true});
      const anchor = ["board","how"].includes(view.section) && document.getElementById(view.section);
      if (anchor) anchor.scrollIntoView(); else window.scrollTo(0,0);
    }
  }
  function openDialog(title,body,form) {
    dialog.innerHTML='<form method="dialog" id="dialog-form"><div class="dialog-header"><h2 id="dialog-title">'+esc(title)+'</h2><button type="button" class="menu" data-dismiss aria-label="Close dialog">'+icon("close")+'</button></div>'+body+'<div id="dialog-error" role="alert"></div><div class="form-actions"><button type="button" class="btn quiet" data-dismiss>Go back</button><button type="submit" class="btn primary">'+esc(form)+'</button></div></form>';
    dialog.showModal();
    (dialog.querySelector("input") || dialog.querySelector("[data-dismiss]")).focus();
  }
  // Serialize writes between same-origin tabs where Web Locks is available.
  async function write(fn) {
    let acquired = false;
    try {
      if (navigator.locks) {
        return await navigator.locks.request(Ulesh.KEY, () => {
          acquired = true;
          return fn();
        });
      }
    } catch (error) {
      // Opaque file origins may expose the API but deny a lock request.
      if (acquired || error.name !== "SecurityError") throw error;
    }
    return fn();
  }
  let intent = null;
  const confirmText = {
    cancel:"This closes the listing and ends any active request. It cannot be reopened.",
    reject:"The charity will see the rejection. The food becomes available again while collection is open.",
    withdraw:"The donor will see the withdrawal. You may request the listing again while it is available.",
    handover:"Confirm that the demo food was physically handed to the recipient during this pickup window.",
    receive:"Confirm that the recipient collected the food. This completes the donation."
  };
  function showIntent(action) {
    intent={action,id:view.id,actor:{...view.actor}};
    if (action==="reset") openDialog("Reset demo data?",'<p>Replace this browser’s Ulesh donations and request history with the original sample listings. This cannot be undone.</p>',"Reset demo");
    else if (action==="clarify") openDialog("Clarify allergens",'<p>Check the demo ingredient information and record the allergens, or explicitly declare none.</p><label for="clarification">Allergen information</label><input id="clarification" name="clarification" maxlength="180" required placeholder="e.g. Wheat (gluten), milk">',"Save clarification");
    else openDialog(labels[action]+"?",'<p>'+confirmText[action]+'</p>',labels[action]);
  }
  async function act(action, id=view.id, actor=view.actor, detail="") {
    await write(()=>Ulesh.transition(id,action,actor,detail));
    if (dialog.open) dialog.close();
    render(); notify(copy[action]);
    const target=main.querySelector(".action-content h2");
    if (target) {target.tabIndex=-1; target.focus({preventScroll:true});}
  }
  function applyErrors(errors) {
    const form=$("#publish-form");
    for (const el of form.querySelectorAll("[name]")) {
      const message=errors[el.name] || "";
      el.setAttribute("aria-invalid",String(!!message));
      $("#err-"+el.name).textContent=message;
    }
    $("#form-message").textContent=Object.keys(errors).length?"Review the highlighted fields before publishing.":"";
    form.querySelector('[aria-invalid="true"]')?.focus();
  }
  document.addEventListener("submit",async event=>{
    const form=event.target;
    if (!["publish-form","dialog-form"].includes(form.id)) return;
    event.preventDefault();
    const submit=form.querySelector('[type="submit"]');
    submit.disabled=true;
    try {
      if (form.id==="publish-form") {
        const values=Object.fromEntries(new FormData(form));
        if ($("#unknown").checked) values.allergens="Unknown";
        const id=await write(()=>Ulesh.publish(values,view.actor));
        location.hash=view.base+"/item/"+routePart(id);
        notify("Donation published and available in the charity catalog.");
      } else if (intent?.action==="reset") {
        await write(()=>Ulesh.reset());
        boardCat="All food"; donorFilter="All listings"; catalog={query:"",category:"All food",district:"All districts"};
        dialog.close(); location.hash="#home"; render(true); notify("Demo reset. Sample listings restored.");
      } else if (intent) {
        await act(intent.action,intent.id,intent.actor,$("#clarification")?.value || "");
      }
    } catch (error) {
      if (error.fields) applyErrors(error.fields);
      else if (dialog.open) $("#dialog-error").textContent=error.message;
      else notify(error.message,true);
    } finally {submit.disabled=false;}
  });
  let refreshAfterDialog = false;
  dialog.addEventListener("close",()=>{
    intent=null;
    if (refreshAfterDialog) {refreshAfterDialog=false; render();}
  });
  document.addEventListener("click",async event=>{
    const el=event.target.closest("button, a"); if (!el) return;
    if (el.classList.contains("skip")) { event.preventDefault(); main.focus(); return; }
    if (el.hasAttribute("data-menu")) {
      const open=el.getAttribute("aria-expanded")!=="true";
      el.setAttribute("aria-expanded",String(open)); el.setAttribute("aria-label",open?"Close navigation":"Open navigation");
      $("#primary-nav").classList.toggle("open",open);
    } else if (el.hasAttribute("data-dismiss")) dialog.close();
    else if (el.hasAttribute("data-reset")) showIntent("reset");
    else if (el.dataset.category) {
      boardCat=el.dataset.category;
      $("#board").outerHTML=publicBoard();
      $("#board [aria-pressed=true]").focus({preventScroll:true});
    } else if (el.dataset.donorFilter) {
      donorFilter=el.dataset.donorFilter; render();
      $("[data-donor-filter][aria-pressed=true]").focus({preventScroll:true});
    } else if (el.hasAttribute("data-clear")) {
      catalog={query:"",category:"All food",district:"All districts"}; render(); $("#query").focus();
    } else if (el.dataset.action) {
      const action=el.dataset.action;
      if (confirmText[action] || action==="clarify") showIntent(action);
      else {
        el.disabled=true;
        try {await act(action);} catch (error) {render(); notify(error.message,true);}
      }
    } else if (el.hash && el.hash===location.hash && !el.target) {
      event.preventDefault(); render(true);
    }
  });
  document.addEventListener("change",event=>{
    const el=event.target;
    if (el.id==="org") {donorFilter="All listings"; location.hash="#donor/"+el.value;}
    if (el.id==="category" || el.id==="district") {catalog[el.id]=el.value; $("#catalog-results").innerHTML=catalogResults();}
    if (el.id==="unknown") {
      $("#f-allergens").disabled=el.checked; $("#unknown-warning").hidden=!el.checked;
      if (el.checked) {$("#err-allergens").textContent=""; $("#f-allergens").setAttribute("aria-invalid","false");}
    }
  });
  document.addEventListener("input",event=>{
    if (event.target.id==="query") {catalog.query=event.target.value; $("#catalog-results").innerHTML=catalogResults();}
  });
  document.addEventListener("keydown",event=>{
    if (event.key==="Escape" && $("#primary-nav.open")) {$("[data-menu]").click(); $("[data-menu]").focus();}
  });
  window.addEventListener("hashchange",()=>{if(dialog.open)dialog.close(); render(true);});
  function refreshLive(external=false) {
    const changed=Ulesh.refresh();
    if (dialog.open) {refreshAfterDialog ||= changed || external; return;}
    if (view.page==="create") return;
    if (changed || external) {
      const focused=document.activeElement, id=focused?.id;
      const caret=focused?.id==="query"?focused.selectionStart:null;
      render();
      if (id) {
        const next=document.getElementById(id);
        next?.focus({preventScroll:true});
        if (next && caret!==null) next.setSelectionRange(caret,caret);
      }
    } else if (view.page==="item" && item()?.status==="Approved" && !item().handover) {
      const eligible=Ulesh.actions(item(),view.actor).includes("handover");
      if (eligible!==!!$('[data-action="handover"]')) render();
    }
  }
  window.addEventListener("storage",e=>{if(e.key===Ulesh.KEY)refreshLive(true);});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshLive(true);});
  window.setInterval(()=>refreshLive(),15000);
  render(true);
})();
