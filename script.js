(function(){
var CAT0={hospital:{n:'Hospitals',i:'🏥',c:'#d92d3a',d:'Find nearby hospitals.'},blood:{n:'Blood Banks',i:'🩸',c:'#b3173a',d:'Locate blood banks.'},ngo:{n:'NGOs',i:'🤝',c:'#7a3fe0',d:'Connect with NGOs.'},food:{n:'Food Donation',i:'🍲',c:'#e8830c',d:'Find food donation centres.'},water:{n:'Water Points',i:'💧',c:'#1769e0',d:'Locate free drinking water facilities.'},emergency:{n:'Emergency Contacts',i:'☎️',c:'#d92d3a',d:'Find important emergency numbers.'}};
var DATA0=[
['Demo City Hospital','hospital','Near Andheri station, Andheri West',19.1197,72.8468],['Demo Care Hospital','hospital','Linking Road, Bandra West',19.0607,72.8362],['Demo General Hospital','hospital','Dadar East',19.0178,72.8478],['Demo Lifeline Hospital','hospital','Borivali West',19.2307,72.8567],
['Demo Blood Bank Andheri','blood','Andheri East',19.1136,72.8697],['Demo Blood Bank Parel','blood','Parel',19.0036,72.8420],['Demo Blood Centre Kurla','blood','Kurla West',19.0726,72.8795],
['Demo Helping Hands NGO','ngo','Powai',19.1176,72.9060],['Demo Seva Trust','ngo','Ghatkopar East',19.0860,72.9090],['Demo Asha Foundation','ngo','Colaba',18.9067,72.8147],
['Demo Community Kitchen','food','Malad West',19.1860,72.8480],['Demo Meal Share Centre','food','Dadar West',19.0190,72.8420],
['Demo Water Point Bandra','water','Bandra Reclamation',19.0510,72.8260],['Demo Water Point Thane','water','Thane West',19.1972,72.9700],['Demo Water Point CST','water','Near CST station',18.9400,72.8353]
].map(function(r,i){return{id:i,n:r[0],c:r[1],a:r[2]+', Mumbai',p:'Demo number (not real)',lat:r[3],lng:r[4]}});
var AREAS={andheri:[19.1197,72.8464],bandra:[19.0596,72.8295],dadar:[19.0178,72.8478],borivali:[19.2307,72.8567],kurla:[19.0726,72.8795],colaba:[18.9067,72.8147],powai:[19.1176,72.9060],ghatkopar:[19.0860,72.9090],malad:[19.1860,72.8480],thane:[19.2183,72.9781],parel:[19.0036,72.8420],mumbai:[19.0760,72.8777],'400053':[19.1197,72.8464],'400050':[19.0596,72.8295],'400028':[19.0178,72.8478],'400092':[19.2307,72.8567],'400070':[19.0726,72.8795],'400001':[18.9400,72.8353],'400005':[18.9067,72.8147],'400076':[19.1176,72.9060],'400077':[19.0860,72.9090],'400064':[19.1860,72.8480]};
var T={en:{},hi:{home:'होम',services:'सेवाएँ',about:'हमारे बारे में',add:'जगह जोड़ें',track:'अनुरोध ट्रैक करें',login:'लॉगिन / साइन अप',mission:'एक वेबसाइट, कई जन-समाधान।',heroH:'मदद आपके सोच से भी करीब है।',heroP:'अपने आस-पास अस्पताल, ब्लड बैंक, एनजीओ और ज़रूरी सार्वजनिक सेवाएँ खोजें।',search:'खोजें',locate:'मेरी वर्तमान लोकेशन',svcH:'सेवाएँ देखें',nearH:'आस-पास की मददगार सेवाएँ',mapH:'नक्शा',emH:'आपातकालीन मदद',addH:'कोई मददगार जगह सुझाएँ',trackH:'अपना अनुरोध ट्रैक करें',aboutH:'समुदायों को और मददगार बनाना।'},
mr:{home:'मुख्यपृष्ठ',services:'सेवा',about:'आमच्याबद्दल',add:'ठिकाण जोडा',track:'विनंती ट्रॅक करा',login:'लॉगिन / साइन अप',mission:'एक वेबसाइट, अनेक सार्वजनिक उपाय.',heroH:'मदत तुमच्या कल्पनेपेक्षा जवळ आहे.',heroP:'तुमच्या जवळची रुग्णालये, रक्तपेढ्या, एनजीओ आणि आवश्यक सार्वजनिक सेवा शोधा.',search:'शोधा',locate:'माझे सध्याचे स्थान',svcH:'सेवा पहा',nearH:'जवळच्या उपयुक्त सेवा',mapH:'नकाशा',emH:'आपत्कालीन मदत',addH:'उपयुक्त ठिकाण सुचवा',trackH:'तुमची विनंती ट्रॅक करा',aboutH:'समुदायांना अधिक मदतगार बनवणे.'}};
var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
var cat='all',center=AREAS.mumbai,label='Mumbai (default)';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dist(a,b,c,d){var R=6371,r=Math.PI/180,x=(c-a)*r,y=(d-b)*r,h=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)*Math.sin(y/2);return 2*R*Math.asin(Math.sqrt(h))}
function dirUrl(p){return'https://www.openstreetmap.org/directions?to='+p.lat+'%2C'+p.lng}

var CAT={};[['schools','Schools','School','🏫','#2f6fed','Find schools nearby.'],['cafes','Cafes','Cafe','☕','#a0643a','Coffee and quiet corners.'],['coaching','Coaching Classes','Coaching class','🎓','#5f3dc4','Tuition and exam prep.'],['transit','Railway & Metro Stations','Station','🚆','#0f8b8d','Trains and metro.'],['restaurants','Restaurants','Restaurant','🍽️','#e0552b','Places to eat.'],['hotels','Hotels','Hotel','🏨','#6b4de6','Where to stay.'],['bus','Bus Stops','Bus stop','🚌','#d9a400','Nearest bus stops.'],['cyber','Cyber Cafes','Cyber cafe','💻','#1c7ed6','Internet and printing.'],['parks','Gardens & Parks','Park','🌳','#2f9e44','Green open spaces.'],['malls','Shopping Malls','Mall','🛍️','#d6336c','Malls and shopping.'],['playgrounds','Playgrounds','Playground','⚽','#f08c00','Play areas for kids.'],['hospital','Hospitals','Hospital','🏥','#d92d3a','Find nearby hospitals.'],['blood','Blood Banks','Blood bank','🩸','#b3173a','Locate blood banks.'],['ngo','NGOs','NGO','🤝','#7a3fe0','Connect with NGOs.'],['food','Food Donation Centres','Food donation centre','🍲','#e8830c','Give or receive meals.'],['water','Public Drinking Water Points','Water point','💧','#1769e0','Free drinking water.'],['libraries','Libraries','Library','📖','#4263eb','Read and study.'],['atms','ATMs','ATM','🏧','#0b7285','Cash machines.'],['petrol','Petrol Pumps','Petrol pump','⛽','#e03131','Fuel stations.'],['toilets','Public Toilets','Public toilet','🚻','#3b8ea5','Public restrooms.']].forEach(function(r){CAT[r[0]]={n:r[1],s:r[2],i:r[3],c:r[4],d:r[5]}});
var DATA=DATA0.slice(),BASE=[[19.1197,72.8464],[19.0596,72.8295],[19.0178,72.8478],[19.2307,72.8567],[19.0726,72.8795],[18.94,72.8353]],osmCats={},cur=[];
Object.keys(CAT).forEach(function(k,ki){if(DATA0.some(function(p){return p.c===k}))return;for(var j=0;j<3;j++){var b=BASE[(ki+j*2)%6];DATA.push({n:'Demo '+CAT[k].s+' '+(j+1),c:k,a:'Sample address, Mumbai',p:'Demo number (not real)',lat:b[0]+((ki*7+j*3)%10-5)*0.004,lng:b[1]+((ki*5+j*4)%10-5)*0.004})}});
T.hi.exH='आस-पास की जगहें खोजें';T.mr.exH='जवळची ठिकाणे शोधा';
/* language */
function setLang(l){document.documentElement.lang=l;$$('[data-i18n]').forEach(function(e){var k=e.dataset.i18n;if(!e._o)e._o=e.textContent;e.textContent=(T[l]&&T[l][k])||e._o});$$('.langsel').forEach(function(s){s.value=l})}
$$('.langsel').forEach(function(s){s.addEventListener('change',function(){setLang(s.value)})});

/* services + chips */
$('#svcGrid').innerHTML=Object.keys(CAT).map(function(k){var c=CAT[k];return'<button class="card svc" data-k="'+k+'"><div class="ico">'+c.i+'</div><h3>'+c.n+'</h3><p>'+c.d+'</p></button>'}).join('');
$$('#svcGrid .svc').forEach(function(b){b.onclick=function(){var k=b.dataset.k;if(k==='emergency'){location.hash='emergency';return}setCat(k);location.hash='nearby'}});
function chips(){var h='<button class="chip" data-k="all" aria-pressed="'+(cat==='all')+'">All</button>';Object.keys(CAT).filter(function(k){return k!=='emergency'}).forEach(function(k){h+='<button class="chip" data-k="'+k+'" aria-pressed="'+(cat===k)+'">'+CAT[k].i+' '+CAT[k].n+'</button>'});$('#chips').innerHTML=h;$$('#chips .chip').forEach(function(b){b.onclick=function(){setCat(b.dataset.k)}})}
function setCat(k){cat=k;chips();render()}

/* map */
var map=null,layer=null;
function initMap(){if(!window.L){$('#map').innerHTML='<p class="empty">The map library could not load.</p>';return}
map=L.map('map',{scrollWheelZoom:false}).setView(center,11);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(map);layer=L.layerGroup().addTo(map)}
function icon(k){return L.divIcon({className:'',html:'<div class="pin" style="background:'+CAT[k].c+'"><i>'+CAT[k].i+'</i></div>',iconSize:[34,34],iconAnchor:[17,34],popupAnchor:[0,-30]})}

/* render */
function render(){
var rows=DATA.filter(function(p){return cat==='all'||p.c===cat}).map(function(p){p.km=dist(center[0],center[1],p.lat,p.lng);return p}).sort(function(a,b){return a.km-b.km});
$('#list').innerHTML=rows.length?rows.map(function(p){return'<article class="card item"><div class="top"><div class="ico">'+CAT[p.c].i+'</div><div><h3>'+esc(p.n)+'</h3><span class="tag">Demo data</span><span class="tag d">'+CAT[p.c].n+'</span></div></div><p class="meta">📍 '+esc(p.a)+'</p><p class="meta">📞 '+esc(p.p)+'</p><p class="meta">🧭 '+p.km.toFixed(1)+' km from '+esc(label)+'</p><p class="meta">🕒 Hours not verified</p><div class="acts"><button class="btn sm" data-d="'+p.id+'">View details</button><a class="btn sm ghost" target="_blank" rel="noopener" href="'+dirUrl(p)+'">Get directions</a></div></article>'}).join(''):'<p class="empty">No places found in this category yet.</p>';
$$('#list [data-d]').forEach(function(b){b.onclick=function(){openDetail(DATA[b.dataset.d])}});
if(map){layer.clearLayers();rows.forEach(function(p){L.marker([p.lat,p.lng],{icon:icon(p.c),title:p.n}).addTo(layer).bindPopup('<b>'+esc(p.n)+'</b><br>'+CAT[p.c].n+' · Demo data<br>'+esc(p.a)+'<br>'+p.km.toFixed(1)+' km away<br><a href="'+dirUrl(p)+'" target="_blank" rel="noopener">Get directions</a>')});
L.circleMarker(center,{radius:7,color:'#fff',weight:3,fillColor:'#1769e0',fillOpacity:1}).addTo(layer).bindPopup('You are searching here: '+esc(label));if(!live)map.setView(center,12)}}
function openDetail(p){var d=$('#detail');d.innerHTML='<div class="ico">'+CAT[p.c].i+'</div><h2>'+esc(p.n)+'</h2><p><span class="tag">Demo data</span><span class="tag d">'+CAT[p.c].n+'</span></p><p class="meta">📍 '+esc(p.a)+'</p><p class="meta">📞 '+esc(p.p)+'</p><p class="meta">🕒 Open/closed status: not verified</p><p class="mapnote">This is a fictional sample listing. Real services should be checked by phone before you travel.</p><div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="'+dirUrl(p)+'">Get directions</a><button class="btn sm ghost" data-close>Close</button></div>';d.showModal()}
document.addEventListener('click',function(e){if(e.target.closest('[data-close]')){var d=e.target.closest('dialog');if(d)d.close()}});

function card(p,i){var c=CAT[p.c],tg=p.src?'OpenStreetMap':p.ok?'Admin approved':'Demo data';return `<article class='card item'><div class='thumb' style='--c:${c.c}'><span>${c.i}</span><small>No photo yet</small></div><h3>${esc(p.n)}</h3><p style='margin:6px 0'><span class='tag${p.src||p.ok?' d':''}'>${tg}</span><span class='tag d'>${c.s}</span></p><p class='meta'>📍 ${esc(p.a)}</p><p class='meta'>📞 ${esc(p.p)}</p><p class='meta'>🧭 ${p.km.toFixed(1)} km away</p><p class='meta'>🕒 ${p.hours?esc(p.hours):'Hours not verified'}</p><p class='meta'>⭐ ${p.rating?p.rating:'No ratings yet'}</p><div class='acts'><button class='btn sm' data-d='${i}'>View details</button><a class='btn sm ghost' target='_blank' rel='noopener' href='${dirUrl(p)}'>Get directions</a></div></article>`}
function render(){var q=$('#ps').value.trim().toLowerCase(),md=+$('#fd').value,mr=+$('#fr').value,oo=$('#fo').checked;
cur=DATA.filter(function(p){return(cat==='all'||p.c===cat)&&!(osmCats[p.c]&&!p.src&&!p.ok)&&(!q||(p.n+' '+p.a).toLowerCase().indexOf(q)>-1)}).map(function(p){p.km=dist(center[0],center[1],p.lat,p.lng);return p}).filter(function(p){return(!md||p.km<=md)&&(!mr||p.rating>=mr)&&(!oo||p.open===true)}).sort(function(a,b){return a.km-b.km});
$('#catTitle').textContent=(cat==='all'?'All places':CAT[cat].i+' '+CAT[cat].n)+' near '+label;
$('#list').innerHTML=cur.length?cur.map(card).join(''):'<p class="empty">No places match. '+((mr||oo)?'Ratings and “open now” only work for listings with verified data, and the demo listings have none. ':'')+'Try a wider distance or clear the filters.</p>';
$$('#list [data-d]').forEach(function(b){b.onclick=function(){openDetail(cur[b.dataset.d])}});
if(map){layer.clearLayers();cur.forEach(function(p){L.marker([p.lat,p.lng],{icon:icon(p.c),title:p.n}).addTo(layer).bindPopup('<b>'+esc(p.n)+'</b><br>'+esc(CAT[p.c].n)+'<br>'+esc(p.a)+'<br>'+p.km.toFixed(1)+' km away<br><a href="'+dirUrl(p)+'" target="_blank" rel="noopener">Get directions</a>')});L.circleMarker(center,{radius:7,color:'#fff',weight:3,fillColor:'#1769e0',fillOpacity:1}).addTo(layer).bindPopup('Searching around: '+esc(label));if(!live)map.setView(center,12)}}
function openDetail(p){var c=CAT[p.c],d=$('#detail'),s=p.src?'Community-mapped data from OpenStreetMap contributors. HelpNear has not verified it, so call before you travel.':p.ok?'Submitted by a community member and approved by an admin (demo workflow).':'This is a fictional demo listing, not a real place.';d.innerHTML=`<div class='ico'>${c.i}</div><h2>${esc(p.n)}</h2><p class='meta'>${c.s}</p><p class='meta'>📍 ${esc(p.a)}</p><p class='meta'>📞 ${esc(p.p)}</p><p class='meta'>🕒 ${p.hours?esc(p.hours):'Opening hours not verified'}</p><p class='meta'>⭐ ${p.rating||'No ratings yet'}</p><p class='mapnote'>${s}</p><div class='acts'><a class='btn sm' target='_blank' rel='noopener' href='${dirUrl(p)}'>Get directions</a><button class='btn sm ghost' data-close>Close</button></div>`;d.showModal()}
var Q={schools:'amenity=school',cafes:'amenity=cafe',coaching:'amenity=prep_school',transit:'railway=station',restaurants:'amenity=restaurant',hotels:'tourism=hotel',bus:'highway=bus_stop',cyber:'amenity=internet_cafe',parks:'leisure=park',malls:'shop=mall',playgrounds:'leisure=playground',hospital:'amenity=hospital',blood:'healthcare=blood_donation',ngo:'office=ngo',food:'social_facility=food_bank',water:'amenity=drinking_water',libraries:'amenity=library',atms:'amenity=atm',petrol:'amenity=fuel',toilets:'amenity=toilets'};
function loadOSM(){var m=$('#osmMsg'),kv=(Q[cat]||'').split('='),k=cat;if(kv.length<2){m.textContent='Choose a category first.';return}m.textContent='Loading from OpenStreetMap…';
var qq='[out:json][timeout:20];nwr['+kv[0]+'='+kv[1]+'](around:3000,'+center[0]+','+center[1]+');out center 40;';
fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:'data='+encodeURIComponent(qq)}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){DATA=DATA.filter(function(p){return!(p.src&&p.c===k)});osmCats[k]=1;
j.elements.forEach(function(e){var t=e.tags||{},la=e.lat||(e.center&&e.center.lat),lo=e.lon||(e.center&&e.center.lon);if(!la||!t.name)return;DATA.push({n:t.name,c:k,src:1,lat:la,lng:lo,a:[t['addr:housenumber'],t['addr:street'],t['addr:suburb'],t['addr:city']].filter(Boolean).join(', ')||'Address not listed',p:t.phone||t['contact:phone']||'Not listed',hours:t.opening_hours?t.opening_hours+' (as listed on OpenStreetMap)':''})});
m.textContent='Showing named places from OpenStreetMap contributors (ODbL). Community-mapped and not verified by HelpNear.';render()}).catch(function(){m.textContent='Couldn’t reach OpenStreetMap from this page. Live data works on a copy of HelpNear hosted on your own site; demo listings are shown instead.'})}
$('#osmBtn').onclick=loadOSM;['ps','fd','fr','fo'].forEach(function(id){$('#'+id).addEventListener(id==='ps'?'input':'change',render)});
function buildExplore(){$('#svcGrid').innerHTML=Object.keys(CAT).map(function(k){var c=CAT[k];return `<a class='cat' href='#cat-${k}' style='--c1:${c.c}'><div class='th'><span>${c.i}</span></div><h3>${c.n}</h3><p>${c.d}</p></a>`}).join('');$('#pc').innerHTML='<option value="">Select…</option>'+Object.keys(CAT).map(function(k){return '<option value="'+k+'">'+CAT[k].n+'</option>'}).join('');loadOk()}
function route(){var h=location.hash,m=/^#cat-([a-z]+)$/.exec(h),on=!!(m&&CAT[m[1]]);document.body.classList.toggle('catmode',on);$('#admin').hidden=h!=='#admin';if(h==='#admin')admin();
if(on){cat=m[1];chips();if(label.indexOf('default')>-1)$('#where').textContent='Showing results around Mumbai (default). Enter your area or pincode above, or allow location access, for accurate distances.';render();window.scrollTo(0,0);setTimeout(function(){map&&map.invalidateSize();render()},60)}else if(h.length>1){var t=document.getElementById(h.slice(1));if(t)setTimeout(function(){t.scrollIntoView()},30)}}
function loadOk(){DATA=DATA.filter(function(p){return!p.ok});(store('hn_ok')||[]).forEach(function(p){p.ok=1;DATA.push(p)})}
function admin(){var a=store('hn_req')||{},ids=Object.keys(a).filter(function(i){return a[i].st==null}),el=$('#adminList');el.innerHTML=ids.length?ids.map(function(i){var r=a[i];return `<div class='card' style='margin-bottom:12px'><b>${esc(r.n)}</b> <span class='tag d'>${esc(CAT[r.c]?CAT[r.c].n:r.c||'')}</span><p class='meta'>${esc(r.a||'')} · ${esc(r.p||'no phone')}</p><p class='meta'>${esc(r.d||'')}</p><div class='acts'><button class='btn sm' data-ap='${i}'>Approve</button><button class='btn sm red' data-rj='${i}'>Reject</button><span class='mapnote'>ID ${i}</span></div></div>`}).join(''):'<p class="mapnote">No pending submissions in this browser.</p>';
$$('#adminList [data-ap]').forEach(function(b){b.onclick=function(){dec(b.dataset.ap,2)}});$$('#adminList [data-rj]').forEach(function(b){b.onclick=function(){dec(b.dataset.rj,3)}})}
function dec(i,s){var a=store('hn_req')||{},r=a[i];if(!r)return;r.st=s;store('hn_req',a);if(s===2){var ok=store('hn_ok')||[],k=Object.keys(AREAS).filter(function(x){return(r.a||'').toLowerCase().indexOf(x)>-1})[0],ll=AREAS[k||'mumbai'];ok.push({n:r.n,c:r.c,a:r.a,p:r.p||'Not provided',lat:ll[0],lng:ll[1]});store('hn_ok',ok);loadOk()}admin();render()}
/* search + location */
function search(v){v=(v||'').trim().toLowerCase();if(!v)return;var hit=AREAS[v];if(!hit){var k=Object.keys(AREAS).filter(function(a){return v.indexOf(a)>-1||a.indexOf(v)>-1})[0];if(k){hit=AREAS[k];v=k}}
if(!hit){$('#where').textContent='We don’t have “'+v+'” in the demo yet. Try Andheri, Bandra, Dadar, Borivali, Kurla, Powai, Thane or a pincode like 400053.';return}
center=hit;label=v.charAt(0).toUpperCase()+v.slice(1);$('#where').textContent='Showing results around '+label+'.';render()}
$('#heroSearch').onsubmit=function(e){e.preventDefault();search($('#q').value);if(!document.body.classList.contains('catmode'))location.hash='services'};
$('#mapSearch').onsubmit=function(e){e.preventDefault();search($('#mq').value)};
$('#locate').onclick=function(){if(!navigator.geolocation){$('#where').textContent='Your browser doesn’t support location. Type your area instead.';return}
$('#where').textContent='Your browser will ask for permission to use your location…';
navigator.geolocation.getCurrentPosition(function(p){center=[p.coords.latitude,p.coords.longitude];label='your location';$('#where').textContent='Using your current location. Demo listings are in Mumbai, so distances may be large elsewhere.';render()},function(){$('#where').textContent='Location permission was not granted. Type your area or pincode instead.'},{timeout:10000})};

/* add place + track */
var mem={};function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){if(v===undefined)return mem[k]||null;mem[k]=v}}
var SEED={'HN-1001':{s:1,n:'Demo Clinic'},'HN-1002':{s:2,n:'Demo Water Point'},'HN-1003':{s:3,n:'Demo Shelter'}};
$('#addForm').onsubmit=function(e){e.preventDefault();var id='HN-'+(2000+Math.floor(Math.random()*8000));var all=store('hn_req')||{};all[id]={n:$('#pn').value,c:$('#pc').value,a:$('#pa').value,p:$('#pt').value,d:$('#pd').value,t:Date.now()};store('hn_req',all);
var m=$('#addMsg');m.className='msg on';m.innerHTML='Thanks! Your request ID is <b>'+id+'</b>. Save it to track your submission. An admin will review it before it appears publicly.';e.target.reset()};
function trk(id){id=id.trim().toUpperCase();var r=SEED[id],steps=['Submitted','Under Review','Approved','Rejected'];if(!r){var a=store('hn_req')||{};if(a[id]){var m=(Date.now()-a[id].t)/60000;r={s:a[id].st!=null?a[id].st:(m<0.5?0:1),n:a[id].n,sim:1}}}
var s=$('#steps'),msg=$('#trMsg');if(!r){s.innerHTML='';msg.className='msg on';msg.textContent='No request found with that ID. Check the ID and try again.';return}
var on=r.s===3?3:r.s;s.innerHTML=['Submitted','Under Review','Approved','Rejected'].map(function(x,i){var c=(r.s===3?(i===0||i===1?'on':i===3?'bad':''):(i<=r.s&&i<3?'on':''));return'<div class="'+c+'">'+x+'</div>'}).join('');
msg.className='msg on';msg.textContent=(r.n?r.n+': ':'')+['Received. Waiting for an admin to pick it up.','An admin is reviewing it.','Approved and now visible to the public.','Rejected. Please check the details and submit again.'][r.s]+(r.sim?' (Demo: real admin review needs a backend.)':'')}
$('#trackForm').onsubmit=function(e){e.preventDefault();trk($('#rid').value)};

/* login + nav */
function openLogin(e){if(e)e.preventDefault();$('#login').showModal()}
$('#loginBtn').onclick=openLogin;$('.loginlink').onclick=function(e){openLogin(e);$('#menu').classList.remove('open')};
$('#loginForm').onsubmit=function(e){e.preventDefault();var m=$('#lmsg');m.className='msg on';m.textContent='Demo only: no account was created. Connect Firebase Auth to enable real sign-in.'};
$('#burger').onclick=function(){var o=$('#menu').classList.toggle('open');this.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){$('#menu').classList.remove('open')})});

buildExplore();chips();initMap();route();window.addEventListener('hashchange',route);render();
})();


/* ===== Live location on map ===== */
var live=false,follow=true,wid=null,meLayer=null,meDot=null,meAcc=null,lastR=0,firstFix=true;
function liveUI(on,msg){var b=$('#liveBtn');b.textContent=on?'⏹ Stop live location':'📡 Start live location';b.setAttribute('aria-pressed',on);$('#liveInfo').textContent=msg;var w=$('#where');if(w)w.textContent=msg}
function startLive(){
if(!navigator.geolocation){liveUI(false,'Your browser doesn’t support location. Type your area instead.');return}
if(live||!map)return;
live=true;firstFix=true;follow=true;liveUI(true,'Asking permission for your location…');
if(!meLayer)meLayer=L.layerGroup().addTo(map);
wid=navigator.geolocation.watchPosition(function(p){
var ll=[p.coords.latitude,p.coords.longitude],acc=p.coords.accuracy;
if(!meDot){meAcc=L.circle(ll,{radius:acc,color:'#1769e0',weight:1,fillOpacity:.12}).addTo(meLayer);
meDot=L.marker(ll,{icon:L.divIcon({className:'',html:'<div class="me-dot"></div>',iconSize:[22,22],iconAnchor:[11,11]}),zIndexOffset:1000}).addTo(meLayer).bindPopup('📍 You are here')}
else{meDot.setLatLng(ll);meAcc.setLatLng(ll);meAcc.setRadius(acc)}
center=ll;label='your live location';
liveUI(true,'📡 Live: '+ll[0].toFixed(5)+', '+ll[1].toFixed(5)+' (±'+Math.round(acc)+' m)'+(p.coords.speed>0.5?' · '+(p.coords.speed*3.6).toFixed(1)+' km/h':''));
if(firstFix){map.setView(ll,16);firstFix=false;meDot.openPopup()}else if(follow)map.panTo(ll);
var n=Date.now();if(n-lastR>5000){lastR=n;render()}
},function(e){live=false;wid=null;liveUI(false,e.code===1?'Location permission denied. Please allow it in your browser settings.':'Could not get your location. Check GPS and internet.')},
{enableHighAccuracy:true,maximumAge:2000,timeout:20000})}
function stopLive(){if(wid!=null)navigator.geolocation.clearWatch(wid);wid=null;live=false;if(meLayer)meLayer.clearLayers();meDot=meAcc=null;liveUI(false,'Live location is off.')}
$('#liveBtn').onclick=function(){live?stopLive():startLive()};
$('#centerBtn').onclick=function(){follow=true;if(meDot)map.setView(meDot.getLatLng(),16);else startLive()};
if(map)map.on('dragstart',function(){follow=false});
$('#locate').onclick=function(){startLive();location.hash='mapsec'};
var _search=search;search=function(q){if(live)stopLive();return _search(q)};

/* ===== Slum category + Smart Explored Path Detection ===== */
CAT.slum={n:'Slum Areas & Narrow Lanes (Galis)',s:'Slum Area',i:'🏘️',c:'#e8590c',d:'Smart Explored Path Detection for narrow, connected lanes.'};
[['Demo Community Health Post',19.0425,72.8530],['Demo Community Water Point',19.0440,72.8555],['Demo Public Toilet Block',19.0415,72.8565],['Demo NGO Help Desk',19.0452,72.8520]].forEach(function(x){DATA.push({n:x[0],c:'slum',a:'Sample address, Dharavi, Mumbai',p:'Demo number (not real)',lat:x[1],lng:x[2]})});
buildExplore();chips();render();

var EX={on:false,sim:false,w:null,lanes:[],seen:{},lc:null,last:null,cand:null,n:0,trail:null,dot:null,lyr:null,dist:0,prev:null,pend:null};
try{EX.seen=JSON.parse(localStorage.hn_seen||'{}')}catch(e){}
function exSave(){try{localStorage.hn_seen=JSON.stringify(EX.seen)}catch(e){}}
function segD(p,a,b){var k=Math.cos(p[0]*Math.PI/180),x=(p[1]-a[1])*k,y=p[0]-a[0],dx=(b[1]-a[1])*k,dy=b[0]-a[0],l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,(x*dx+y*dy)/l)):0;return Math.hypot(x-t*dx,y-t*dy)*111320}
function laneD(p,l){var m=1e9;for(var i=0;i<l.pts.length-1;i++){var d=segD(p,l.pts[i],l.pts[i+1]);if(d<m)m=d}return m}
function exPaint(l,c){l.line.setStyle({color:c||(EX.seen[l.id]?'#2f9e44':'#f08c00')})}
function exStat(msg){var n=EX.lanes.length,s=EX.lanes.filter(function(l){return EX.seen[l.id]}).length;$('#exStat').textContent=(msg||'')+' 🟢 Explored: '+s+' · 🟠 Unexplored: '+(n-s)+' · 🚶 Walked: '+Math.round(EX.dist)+' m'}
function exDemo(ll){var a=40/111320,b=a/Math.cos(ll[0]*Math.PI/180),o=[],i,k=Math.round(ll[0]*1e3)+'_'+Math.round(ll[1]*1e3);
for(i=-2;i<=2;i++){o.push({id:'dh'+k+i,name:'Demo lane H'+(i+3),pts:[[ll[0]+i*a,ll[1]-2.5*b],[ll[0]+i*a,ll[1]+2.5*b]]});o.push({id:'dv'+k+i,name:'Demo lane V'+(i+3),pts:[[ll[0]-2.5*a,ll[1]+i*b],[ll[0]+2.5*a,ll[1]+i*b]]})}return o}
function exSet(arr,msg){if(!EX.lyr)EX.lyr=L.layerGroup().addTo(map);EX.lyr.clearLayers();EX.lanes=arr;
arr.forEach(function(l){l.line=L.polyline(l.pts,{weight:6,opacity:.9}).bindTooltip(l.name).addTo(EX.lyr);exPaint(l)});exStat(msg);
if(EX.pend){var p=EX.pend;EX.pend=null;exFix(p)}}
function exLoad(ll){EX.lc=ll;exStat('Loading lanes…');
var q='[out:json][timeout:20];way(around:350,'+ll[0]+','+ll[1]+')["highway"~"^(footway|path|pedestrian|living_street|residential|service|unclassified|track|steps)$"];out geom;';
fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:'data='+encodeURIComponent(q)}).then(function(r){return r.json()}).then(function(j){
var A=(j.elements||[]).filter(function(e){return e.geometry&&e.geometry.length>1}).map(function(e){return{id:'w'+e.id,name:(e.tags&&e.tags.name)||'Unnamed lane',pts:e.geometry.map(function(g){return[g.lat,g.lon]})}});
if(!A.length)throw 0;exSet(A,'')}).catch(function(){exSet(exDemo(ll),'Using demo lanes (no map data/internet). ')})}
function exAlert(l){var b=$('#exBanner');b.textContent='⚠️ Path already explored! ('+l.name+') – try an orange lane.';b.hidden=false;exPaint(l,'#e03131');
setTimeout(function(){exPaint(l);b.hidden=true},4000);if(navigator.vibrate)navigator.vibrate(200);exStat()}
function exFix(ll){
if(EX.prev){var d=dist(EX.prev[0],EX.prev[1],ll[0],ll[1])*1000;if(d>3)EX.dist+=d}EX.prev=ll;
if(!EX.trail)EX.trail=L.polyline([],{color:'#1b5e20',weight:3,dashArray:'4 6'}).addTo(map);EX.trail.addLatLng(ll);
if(!EX.dot)EX.dot=L.circleMarker(ll,{radius:7,color:'#fff',weight:3,fillColor:'#1769e0',fillOpacity:1}).addTo(map);else EX.dot.setLatLng(ll);
if(!EX.lc||dist(EX.lc[0],EX.lc[1],ll[0],ll[1])>0.25){EX.pend=ll;exLoad(ll);return}
var best=null,bd=20;EX.lanes.forEach(function(l){var d=laneD(ll,l);if(d<bd){bd=d;best=l}});
if(!best){EX.last=null;EX.cand=null;EX.n=0;exStat();return}
if(best===EX.last){exStat();return}
if(best===EX.cand)EX.n++;else{EX.cand=best;EX.n=1}
if(EX.n<(EX.sim?1:2))return;
var again=!!EX.seen[best.id];EX.last=best;EX.cand=null;EX.n=0;
if(again)exAlert(best);else{EX.seen[best.id]=1;exSave();exPaint(best);exStat('✅ New lane: '+best.name+'.')}}
function exStop(){if(EX.w!=null)navigator.geolocation.clearWatch(EX.w);EX.w=null;EX.on=false;$('#exStart').textContent='🧭 Start path tracking'}
$('#exStart').onclick=function(){
if(EX.on){exStop();return}
EX.sim=$('#exSim').checked;EX.on=true;$('#exStart').textContent='⏹ Stop path tracking';
if(EX.sim){var c=map.getCenter();exLoad([c.lat,c.lng]);return}
if(!navigator.geolocation){exStat('GPS not supported. Use test mode.');exStop();return}
EX.w=navigator.geolocation.watchPosition(function(p){exFix([p.coords.latitude,p.coords.longitude])},function(){exStat('GPS permission denied. Try test mode.');exStop()},{enableHighAccuracy:true,maximumAge:1000,timeout:20000})};
map.on('click',function(e){if(EX.on&&EX.sim)exFix([e.latlng.lat,e.latlng.lng])});
$('#exNext').onclick=function(){var c=map.getCenter(),from=EX.prev||[c.lat,c.lng],b=null,bd=1e9;
EX.lanes.forEach(function(l){if(!EX.seen[l.id]){var d=laneD(from,l);if(d<bd){bd=d;b=l}}});
if(!b){exStat('🎉 All loaded lanes explored!');return}
map.fitBounds(b.line.getBounds(),{maxZoom:18,padding:[40,40]});b.line.openTooltip();exStat('Nearest unexplored: '+b.name+' (~'+Math.round(bd)+' m).')};
$('#exReset').onclick=function(){EX.seen={};exSave();EX.dist=0;EX.prev=null;EX.last=null;EX.cand=null;if(EX.trail){map.removeLayer(EX.trail);EX.trail=null}EX.lanes.forEach(function(l){exPaint(l)});exStat('Reset done.')};
function slumMode(){var on=location.hash==='#cat-slum';document.body.classList.toggle('slum',on);if(!on&&EX.on)exStop()}
window.addEventListener('hashchange',slumMode);slumMode();

/* ===== Animated map background: twinkling dots ===== */
(function(){var g=document.getElementById('bgDots');if(!g)return;
for(var i=0;i<26;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');
c.setAttribute('cx',Math.random()*2576|0);c.setAttribute('cy',Math.random()*1438|0);c.setAttribute('r',(2+Math.random()*3).toFixed(1));
c.setAttribute('class','dot');c.style.animationDelay=(Math.random()*4).toFixed(1)+'s';g.appendChild(c)}})();
