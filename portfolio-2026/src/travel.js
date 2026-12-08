// Approximate city centres and island position for the user's confirmed travel list.
export const travelPlaces = [
  { id: 'beijing', name: '北京', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 39.9042, longitude: 116.4074, type: 'city' },
  { id: 'shanghai', name: '上海', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 31.2304, longitude: 121.4737, type: 'city' },
  { id: 'hangzhou', name: '杭州', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 30.2741, longitude: 120.1551, type: 'city' },
  { id: 'ningbo', name: '宁波', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 29.8683, longitude: 121.544, type: 'city' },
  { id: 'wenzhou', name: '温州', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 27.9949, longitude: 120.6994, type: 'city' },
  { id: 'guangzhou', name: '广州', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 23.1291, longitude: 113.2644, type: 'city' },
  { id: 'hong-kong', name: '香港', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 22.3193, longitude: 114.1694, type: 'city', aliases: ['Hong Kong'] },
  { id: 'wuhan', name: '武汉', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 30.5928, longitude: 114.3055, type: 'city' },
  { id: 'xiamen', name: '厦门', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 24.4798, longitude: 118.0894, type: 'city' },
  { id: 'suzhou', name: '苏州', country: '中国', countryKey: '中国', continent: '亚洲', latitude: 31.2989, longitude: 120.5853, type: 'city' },
  { id: 'seoul', name: '首尔', country: '韩国', countryKey: '韩国', continent: '亚洲', latitude: 37.5665, longitude: 126.978, type: 'city', aliases: ['Seoul'] },
  { id: 'tokyo', name: '东京', country: '日本', countryKey: '日本', continent: '亚洲', latitude: 35.6762, longitude: 139.6503, type: 'city', aliases: ['Tokyo'] },
  { id: 'paris', name: '巴黎', country: '法国', countryKey: '法国', continent: '欧洲', latitude: 48.8566, longitude: 2.3522, type: 'city', aliases: ['Paris'] },
  { id: 'budapest', name: '布达佩斯', country: '匈牙利', countryKey: '匈牙利', continent: '欧洲', latitude: 47.4979, longitude: 19.0402, type: 'city', aliases: ['Budapest'] },
  { id: 'vancouver', name: '温哥华', country: '加拿大', countryKey: '加拿大', continent: '北美洲', latitude: 49.2827, longitude: -123.1207, type: 'city', aliases: ['Vancouver'] },
  { id: 'seattle', name: '西雅图', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 47.6062, longitude: -122.3321, type: 'city', aliases: ['Seattle'] },
  { id: 'san-diego', name: '圣地亚哥', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 32.7157, longitude: -117.1611, type: 'city', aliases: ['San Diego'] },
  { id: 'los-angeles', name: '洛杉矶', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 34.0522, longitude: -118.2437, type: 'city', aliases: ['Los Angeles'] },
  { id: 'madison', name: '麦迪逊', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 43.0731, longitude: -89.4012, type: 'city', aliases: ['Madison'] },
  { id: 'chicago', name: '芝加哥', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 41.8781, longitude: -87.6298, type: 'city', aliases: ['Chicago'] },
  { id: 'las-vegas', name: '拉斯维加斯', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 36.1699, longitude: -115.1398, type: 'city', aliases: ['Las Vegas'] },
  { id: 'new-york', name: '纽约', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 40.7128, longitude: -74.006, type: 'city', aliases: ['New York'] },
  { id: 'miami', name: '迈阿密', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 25.7617, longitude: -80.1918, type: 'city', aliases: ['Miami'] },
  { id: 'phoenix', name: '凤凰城', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 33.4484, longitude: -112.074, type: 'city', aliases: ['Phoenix'] },
  { id: 'tucson', name: '图森', country: '美国', countryKey: '美国', continent: '北美洲', latitude: 32.2226, longitude: -110.9747, type: 'city', aliases: ['Tucson'] },
  { id: 'honolulu', name: '火奴鲁鲁', country: '美国 · 夏威夷', countryKey: '美国', continent: '北美洲', latitude: 21.3099, longitude: -157.8581, type: 'city', aliases: ['Honolulu', '夏威夷'] },
  { id: 'charlotte-amalie', name: 'Charlotte Amalie', country: '美国 · 美属维尔京群岛', countryKey: '美国', continent: '北美洲', latitude: 18.3333, longitude: -64.9333, type: 'city', aliases: ['Charlotte Amalie', '圣托马斯岛', 'St. Thomas'] },
  { id: 'philipsburg', name: 'Philipsburg', country: '荷兰 · 荷属圣马丁', countryKey: '荷兰', continent: '北美洲', latitude: 18.0256, longitude: -63.0471, type: 'city', aliases: ['Philipsburg', '圣马丁岛', 'Sint Maarten', 'Saint Martin'] },
  { id: 'cococay', name: '可可岛（CocoCay / Little Stirrup Cay）', country: '巴哈马', countryKey: '巴哈马', continent: '北美洲', latitude: 25.821, longitude: -77.941, type: 'island', aliases: ['CocoCay', 'Little Stirrup Cay', '贝里群岛'] },
  { id: 'santiago-chile', name: '圣地亚哥', country: '智利', countryKey: '智利', continent: '南美洲', latitude: -33.4489, longitude: -70.6693, type: 'city', aliases: ['Santiago'] },
  { id: 'calama', name: '卡拉马', country: '智利', countryKey: '智利', continent: '南美洲', latitude: -22.4624, longitude: -68.9272, type: 'city', aliases: ['Calama'] },
  { id: 'lima', name: '利马', country: '秘鲁', countryKey: '秘鲁', continent: '南美洲', latitude: -12.0464, longitude: -77.0428, type: 'city', aliases: ['Lima'] },
  { id: 'la-paz', name: '拉巴斯', country: '玻利维亚', countryKey: '玻利维亚', continent: '南美洲', latitude: -16.4897, longitude: -68.1193, type: 'city', aliases: ['La Paz'] },
  { id: 'uyuni', name: '乌尤尼', country: '玻利维亚', countryKey: '玻利维亚', continent: '南美洲', latitude: -20.4604, longitude: -66.825, type: 'city', aliases: ['Uyuni'] },
  { id: 'buenos-aires', name: '布宜诺斯艾利斯', country: '阿根廷', countryKey: '阿根廷', continent: '南美洲', latitude: -34.6037, longitude: -58.3816, type: 'city', aliases: ['Buenos Aires'] },
  { id: 'ushuaia', name: '乌斯怀亚', country: '阿根廷', countryKey: '阿根廷', continent: '南美洲', latitude: -54.8019, longitude: -68.303, type: 'city', aliases: ['Ushuaia'] },
];

export const travelContinents=['亚洲','欧洲','北美洲','南美洲'];
export const travelStats={continents:new Set(travelPlaces.map(p=>p.continent)).size,countries:new Set(travelPlaces.map(p=>p.countryKey)).size,cities:travelPlaces.filter(p=>p.type==='city').length,places:travelPlaces.length};


const continentEnglish={亚洲:'Asia',欧洲:'Europe',北美洲:'North America',南美洲:'South America'};
const countryEnglish={中国:'China',韩国:'South Korea',日本:'Japan',法国:'France',匈牙利:'Hungary',加拿大:'Canada',美国:'United States',智利:'Chile',秘鲁:'Peru',玻利维亚:'Bolivia',阿根廷:'Argentina',荷兰:'Netherlands',巴哈马:'Bahamas'};
const placeEnglish={beijing:'Beijing',shanghai:'Shanghai',hangzhou:'Hangzhou',ningbo:'Ningbo',wenzhou:'Wenzhou',guangzhou:'Guangzhou','hong-kong':'Hong Kong',wuhan:'Wuhan',xiamen:'Xiamen',suzhou:'Suzhou',seoul:'Seoul',tokyo:'Tokyo',paris:'Paris',budapest:'Budapest',vancouver:'Vancouver',seattle:'Seattle','san-diego':'San Diego','los-angeles':'Los Angeles',madison:'Madison',chicago:'Chicago','las-vegas':'Las Vegas','new-york':'New York',miami:'Miami',phoenix:'Phoenix',tucson:'Tucson',honolulu:'Honolulu','charlotte-amalie':'Charlotte Amalie',philipsburg:'Philipsburg',cococay:'CocoCay / Little Stirrup Cay','santiago-chile':'Santiago',calama:'Calama',lima:'Lima','la-paz':'La Paz',uyuni:'Uyuni','buenos-aires':'Buenos Aires',ushuaia:'Ushuaia'};
const html=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const tx=(zh,en,english)=>english?en:zh;

export function renderTravelSection(english,asset){
  const labels=['全部',...travelContinents];
  return `<section id="travel" class="section wrap travel-section" aria-labelledby="travel-title">
    <div class="travel-heading"><div><p class="travel-kicker">WORLD EXPLORATION</p><h2 id="travel-title">${tx('我的足迹','Places I’ve Visited',english)}</h2><p>${tx('在世界地图上查看我到访的城市与岛屿。','Cities and one island I have visited, marked on the map.',english)}</p></div>
    <div class="travel-stats" aria-label="${tx('到访统计','Travel totals',english)}"><div><strong>${travelStats.continents}</strong><span>${tx('大洲','continents',english)}</span></div><div><strong>${travelStats.countries}</strong><span>${tx('国家','countries',english)}</span></div><div><strong>${travelStats.cities}</strong><span>${tx('城市','cities',english)}</span></div></div></div>
    <div class="travel-panel"><div class="travel-toolbar"><div class="travel-filters" role="group" aria-label="${tx('按大洲筛选','Filter by continent',english)}">${labels.map(label=>`<button type="button" data-travel-continent="${label}" aria-pressed="${label==='全部'}">${label==='全部'?tx('全部','All',english):english?continentEnglish[label]:label}</button>`).join('')}</div><label class="travel-search"><span class="sr">${tx('搜索大洲、国家或城市','Search continent, country or city',english)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input id="travel-search" type="search" autocomplete="off" placeholder="${tx('搜索大洲、国家或城市','Search continents, countries or cities',english)}"></label><button class="travel-reset" type="button" id="travel-reset">${tx('重置视图','Reset view',english)}</button></div>
    <div class="travel-map-head"><p id="travel-result" role="status"></p><div class="travel-zoom" role="group" aria-label="${tx('地图缩放','Map zoom',english)}"><button type="button" data-travel-zoom="out" aria-label="${tx('缩小地图','Zoom out',english)}">−</button><span id="travel-zoom-level">100%</span><button type="button" data-travel-zoom="in" aria-label="${tx('放大地图','Zoom in',english)}">+</button></div></div>
    <div class="travel-map-viewport" id="travel-map-viewport" aria-label="${tx('到访地点世界地图','World map of visited places',english)}"><div class="travel-map-canvas" id="travel-map-canvas"><img src="${asset('world-land.svg')}" alt="" draggable="false">${travelPlaces.map(p=>{const x=(p.longitude+180)/360*100,y=(90-p.latitude)/180*100;const name=english?placeEnglish[p.id]:p.name;const country=english?countryEnglish[p.countryKey]:p.country;const continent=english?continentEnglish[p.continent]:p.continent;const full=`${name} · ${country} · ${continent}`;return `<button type="button" class="travel-pin${p.type==='island'?' travel-island':''}${x<12?' pin-left':x>88?' pin-right':''}" data-place="${p.id}" data-continent="${p.continent}" style="left:${x.toFixed(4)}%;top:${y.toFixed(4)}%" aria-label="${html(full)}"><span class="travel-pin-dot" aria-hidden="true"></span><span class="travel-tooltip" aria-hidden="true"><strong>${html(name)}</strong><small>${html(country)} · ${html(continent)}</small></span></button>`}).join('')}</div></div>
    <p class="travel-map-hint">${tx('悬停或点选图钉查看地点；可放大地图查看密集区域。可可岛为岛屿，不计入城市数。','Hover or select a pin to see its location. Zoom in for dense areas. CocoCay is an island and is not counted as a city.',english)}</p></div></section>`;
}

export function bindTravelMap(){
  const viewport=document.querySelector('#travel-map-viewport');
  if(!viewport)return;
  const canvas=document.querySelector('#travel-map-canvas');
  const search=document.querySelector('#travel-search');
  const result=document.querySelector('#travel-result');
  const zoomLabel=document.querySelector('#travel-zoom-level');
  const pins=[...canvas.querySelectorAll('.travel-pin')];
  const english=document.documentElement.lang==='en';
  let continent='全部',zoom=1,active=null;
  const baseWidth=()=>Math.max(viewport.clientWidth,1000);
  function setZoom(next,focus){
    zoom=Math.min(4,Math.max(1,next));
    const oldWidth=canvas.getBoundingClientRect().width||baseWidth();
    const oldCenter=(viewport.scrollLeft+viewport.clientWidth/2)/oldWidth;
    canvas.style.width=`${Math.round(baseWidth()*zoom)}px`;
    zoomLabel.textContent=`${Math.round(zoom*100)}%`;
    const newWidth=canvas.getBoundingClientRect().width;
    viewport.scrollLeft=Math.max(0,(focus??oldCenter)*newWidth-viewport.clientWidth/2);
  }
  function focusPin(pin){
    const x=parseFloat(pin.style.left)/100,y=parseFloat(pin.style.top)/100;
    viewport.scrollLeft=Math.max(0,x*canvas.offsetWidth-viewport.clientWidth/2);
    viewport.scrollTop=Math.max(0,y*canvas.offsetHeight-viewport.clientHeight/2);
  }
  function update(){
    const query=search.value.trim().toLocaleLowerCase();
    const matches=[];
    pins.forEach(pin=>{
      const p=travelPlaces.find(item=>item.id===pin.dataset.place);
      const haystack=[p.name,p.country,p.countryKey,p.continent,placeEnglish[p.id],countryEnglish[p.countryKey],continentEnglish[p.continent],...(p.aliases||[])].join(' ').toLocaleLowerCase();
      const visible=(continent==='全部'||p.continent===continent)&&(!query||haystack.includes(query));
      pin.hidden=!visible;
      if(visible)matches.push(pin);
    });
    document.querySelectorAll('[data-travel-continent]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.travelContinent===continent)));
    result.textContent=english?`${matches.length} of ${travelStats.places} places shown`:`显示 ${matches.length} / ${travelStats.places} 处地点`;
    if(active?.hidden){active.classList.remove('is-active');active=null;}
    if(query&&matches.length===1){setZoom(3.4,parseFloat(matches[0].style.left)/100);requestAnimationFrame(()=>focusPin(matches[0]));}
    else if(continent!=='全部'||query){setZoom(1.8);if(matches.length){const x=matches.reduce((sum,pin)=>sum+parseFloat(pin.style.left)/100,0)/matches.length;requestAnimationFrame(()=>{viewport.scrollLeft=Math.max(0,x*canvas.offsetWidth-viewport.clientWidth/2)})}}
    else setZoom(1);
  }
  document.querySelectorAll('[data-travel-continent]').forEach(button=>button.addEventListener('click',()=>{continent=button.dataset.travelContinent;update()}));
  search.addEventListener('input',update);
  document.querySelector('#travel-reset').addEventListener('click',()=>{continent='全部';search.value='';update();viewport.scrollLeft=0;viewport.scrollTop=0});
  document.querySelectorAll('[data-travel-zoom]').forEach(button=>button.addEventListener('click',()=>setZoom(zoom+(button.dataset.travelZoom==='in'?.5:-.5))));
  pins.forEach(pin=>pin.addEventListener('click',()=>{active?.classList.remove('is-active');active=pin;pin.classList.add('is-active');if(zoom>1)focusPin(pin)}));
  document.addEventListener('click',event=>{if(active&&!event.target.closest('.travel-pin')){active.classList.remove('is-active');active=null}});
  setZoom(1);
  update();
}
