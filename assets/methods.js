const base=document.currentScript.dataset.root;
const earthDetail=`
  <h3>Deep Earth</h3>
  <h2 id="topic-question">How do SS precursors reveal mantle composition?</h2>
  <figure>
    <img src="${base}assets/ss-section.png" alt="At 140° epicentral distance, SS reflects at the free surface while S660S reflects from below the 660 km boundary.">
    <figcaption>ObsPy TauP · iasp91 · 140° epicentral distance · Surface source</figcaption>
  </figure>
  <p><b class="blue">SS</b> reflects at Earth’s surface. <b class="orange">S660S</b> reflects from the underside of the 660 km discontinuity. It reaches the station before SS, which is why we call it a precursor.</p>
  <p>I use the shape and amplitude of S660S to constrain how shear velocity and density change across this boundary. Mineral physics helps me relate those changes to the amount of basalt in the mantle.</p>
  <a href="${base}research/2024AGUAdv_sspre_global.pdf#page=3" target="_blank" rel="noopener">Hao et al. (2024), Fig. 1&nbsp;↗</a>`;
const oceanDetail=`
  <h3>Deep Ocean</h3>
  <h2 id="topic-question">How can earthquakes tell us about ocean warming?</h2>
  <figure>
    <a href="${base}assets/sound-channel.png" target="_blank" rel="noopener">
      <img src="${base}assets/sound-channel.png" alt="Sound speed is lowest at 1.3 km. Three modeled rays travel through the ocean from a slope to a receiver 120 km away.">
    </a>
    <figcaption>Modeled rays off Hawaiʻi · Idealized Munk profile · SOFAR axis at 1.3 km</figcaption>
  </figure>
  <p>At a submarine slope, some seismic energy can enter the ocean as sound. These acoustic arrivals are called T waves. Refraction bends sound back toward the low-speed axis of the SOFAR channel.</p>
  <p>I compare T waves from repeating earthquakes. Along nearly identical paths, small differences in travel time help me estimate changes in ocean temperature.</p>
  <details><summary>How the paths were calculated</summary>
    <p>The example uses a GMT Earth Relief section at 19.4° N. I placed the conversion point and receiver at 1,300 m and traced three rays through a range-independent sound speed profile. The calculation starts at the slope and does not model the conversion itself.</p>
    <p><a href="https://calhoun.nps.edu/bitstream/handle/10945/34825/90Jun_Scott_R.pdf?sequence=3#page=77">Munk profile, Eq. 7.2 ↗</a> · <a href="https://dosits.org/hot-topic-sound-waves-from-earthquakes-can-reveal-changes-in-ocean-temperature/">Seismic ocean thermometry ↗</a></p>
  </details>`;
const examples=[
  ['Overview',null,'The three examples show different frequency bands. The highlighted section pairs nearby DAS channels with a hydrophone.'],
  ['T waves',.213,'2–6 Hz · Seismic energy from an earthquake enters the ocean and travels through the water as sound.'],
  ['Fin whale',.585,'Around 20 Hz · A fin whale call provides a low-frequency biological signal for comparing the two sensors.'],
  ['Pile driving',.162,'60–100 Hz · Repeated pile strikes provide short, impulsive signals. The band shown is specific to this comparison.'],
  ['Sensor pair',.88,'The hydrophone records pressure at a point. Each DAS channel measures axial strain over a length of fiber.']
];
const dasDetail=`
  <h3>Distributed Acoustic Sensing</h3>
  <h2 id="topic-question">What can a seafloor cable hear?</h2>
  <p>I compare axial strain measured by distributed acoustic sensing (DAS) with acoustic pressure recorded by a hydrophone at the same location.</p>
  <figure class="example">
    <div class="example-frame" tabindex="0" id="mechanism" aria-label="DAS and hydrophone schematic">
      <img src="${base}assets/das-hydrophone.png" width="1892" height="498" alt="A shore interrogator connects to a submarine cable. Earthquake T waves (2–6 Hz), fin whale calls (around 20 Hz) and pile driving (60–100 Hz) reach the cable. A hydrophone sits beside a group of channels.">
    </div>
    <div class="views" role="group" aria-label="Zoom to a detail">
      ${examples.map(([label],i)=>`<button type="button" aria-controls="mechanism" aria-pressed="${i===0}">${label}</button>`).join('')}
    </div>
    <figcaption aria-live="polite">${examples[0][2]}</figcaption>
  </figure>
  <a href="${base}assets/das-hydrophone.png" target="_blank" rel="noopener">View full schematic ↗</a>
  <details><summary>How does wave direction affect DAS strain?</summary>
    <p>These simulations compare a plane P wave traveling parallel to a straight fiber (left) with one traveling at 60° to it (right). The oblique arrival produces less axial strain. Both panels use the same color scale.</p>
    <figure>
      <a href="${base}assets/axial-strain.png" target="_blank" rel="noopener"><img src="${base}assets/axial-strain.png" alt="Synthetic strain on a straight fiber. At 0° the peak is 0.976 nanostrain. At 60° it is 0.248 nanostrain."></a>
      <figcaption>Synthetic P wave in a uniform solid · 2 km/s · 20 Hz Ricker strain pulse · 10 m gauge length</figcaption>
    </figure>
    <p>For perfect coupling, I compute the difference in axial displacement at the two ends of each gauge, divided by its length. The input peak strain along the propagation direction is 1 nanostrain. This example isolates directionality and omits water–seabed coupling.</p>
    <a href="https://academic.oup.com/gji/article/237/1/436/7604619">DAS measurement principles ↗</a>
  </details>`;
function setupExample(container){
  const frame=container.querySelector('.example-frame');
  const buttons=container.querySelectorAll('.views button');
  const caption=container.querySelector('.example figcaption');
  function setView(i){
    const [,center,note]=examples[i];
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    frame.classList.toggle('zoom',center!==null);
    frame.style.setProperty('--zoom',i===1?'240%':i===3?'194%':'155%');
    frame.scrollLeft=center===null?0:center*frame.scrollWidth-frame.clientWidth/2;
    caption.textContent=note;
  }
  buttons.forEach((b,i)=>b.onclick=()=>setView(i));
}
const methodViews={earth:earthDetail,ocean:oceanDetail,fiber:dasDetail};

function showMethod(container,key){
  container.innerHTML=methodViews[key];
  if(key==='fiber')setupExample(container);
  for(const link of container.querySelectorAll('a[href^="https:"]')){
    link.target='_blank'; link.rel='noopener';
  }
}
const dialog=document.querySelector('dialog');
document.querySelectorAll('[data-area]').forEach(b=>b.addEventListener('click',()=>{
  const key=b.dataset.area;
  const detail=dialog.querySelector('.detail');
  showMethod(detail,key);
  dialog.classList.toggle('sensing',key==='fiber');
  detail.insertAdjacentHTML('beforeend','<div class="more-link"><a href="research/index.html#'+key+'">Explore '+b.querySelector('.title').firstChild.textContent+' →</a></div>');
  dialog.showModal();dialog.scrollTop=0;
}));
document.querySelectorAll('[data-section]').forEach(section=>{
  showMethod(section,section.dataset.section);
  section.querySelector('h2').removeAttribute('id');
});
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
