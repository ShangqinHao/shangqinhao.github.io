const pdf=(_,n)=>document.querySelector('[data-file]').dataset.file+'#page='+n;
function panel(file,alt,refWidth,x,y,w,h) {
  return `<div class="panel" style="aspect-ratio:${w}/${h}"><img src="./${file}" alt="${alt}"
  style="width:${100*refWidth/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></div>`;
}
const mapFile='2024_sspre_Fig1.png';
const alaskaFile='2023JGR_Fig1.jpg';
const aguPanels=[
  [()=>panel(mapFile,'Depth of the 660 km discontinuity, with a color scale from 635 to 685 km.',930,0,303,451,303),
   '1c',3,'Depth of the discontinuity. Blue indicates a deeper boundary. Black lines mark plate boundaries.'],
  [()=>panel(mapFile,'Global map of normalized S660S amplitudes.',930,480,303,450,303),
   '1d',3,'Normalized amplitude of S660S, a shear wave reflected from the underside of the 660 km discontinuity.'],
  [()=>panel(mapFile,'SS and S660S stacks in fast, slow and neutral regions, with normalized amplitudes.',930,0,623,930,426),
   '1e–f',3,'Corrected SS and S660S stacks for fast, slow and neutral regions. Error bars on S660S show two standard errors.'],
  [()=>'<img class="whole" src="./2024_sspre_Fig3.png" alt="Model estimates of basalt fraction versus depth.">',
   '7',10,'Modeled basalt fraction (left) and our seismic estimates near 660 km (right, blue, red and black curves).']
];
function showMap(i){
  const [plot,number,page,caption]=aguPanels[i];
  return `<a class="graphic" href="${pdf('agu',page)}">${plot()}</a>
  <figcaption><a href="${pdf('agu',page)}">Fig. ${number} ↗</a> ${caption}</figcaption>`;
}
function showSection(i){
  if(i===4) return `<a class="graphic" href="${pdf('jgr',10)}">
    ${panel(alaskaFile,'Profile locations and bounce point counts across Alaska.',928,36,1091,425,282)}</a>
    <figcaption><a href="${pdf('jgr',10)}">Fig. 4i ↗</a> Sections A1–A4 run north–south from 160° W to 142° W. Colors show the number of bounce points at 535 km depth.</figcaption>`;
  const y=[29,283,542,800][i], bottom=[281,535,795,1047][i];
  const traces=panel(alaskaFile,`Seismic section A${i+1} at ${160-i*6}° W. Vertical axis shows depth in kilometers.`,928,17,y,448,bottom-y);
  // Restore the shared latitude axis below each of the four J18 sections.
  const axis=panel(alaskaFile,'Latitude in degrees north.',928,17,1047,448,43);
  return `<a class="graphic" href="${pdf('jgr',10)}"><div class="profile-plot">${traces}${axis}</div></a>
  <figcaption><a href="${pdf('jgr',10)}">Fig. 4${'abcd'[i]} ↗</a> J18 velocity model. Horizontal dashed lines mark 410, 520 and 660 km. Blue indicates increasing seismic impedance with depth, red a decrease.</figcaption>`;
}
const isAtlas=document.body.classList.contains('atlas');

const figure=document.querySelector('#plate');
const controls=document.querySelectorAll('.options button');
function selectPanel(i){
  controls.forEach((button,j)=>button.setAttribute('aria-pressed',i===j));
  figure.innerHTML=isAtlas?showMap(i):showSection(i);
  const plot=figure.querySelector('.graphic');
  plot.setAttribute('role','button');
  plot.setAttribute('aria-label','Enlarge figure: '+figure.querySelector('img').alt);
  plot.setAttribute('aria-haspopup','dialog');
  plot.addEventListener('keydown',event=>{
    if(event.key===' '){ event.preventDefault(); plot.click(); }
  });
  plot.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey)return;
    event.preventDefault();
    const dialog=document.querySelector('dialog');
    dialog.querySelector('.zoomed').innerHTML=plot.innerHTML;
    dialog.querySelector('figcaption').innerHTML=figure.querySelector('figcaption').innerHTML;
    dialog.showModal();
    dialog.querySelector('.scroll').scrollLeft=0;
    dialog.scrollTop=0;
  });
  for(const link of figure.querySelectorAll('a')){
    link.target='_blank';
    link.rel='noopener';
  }
}
controls.forEach((button,i)=>button.addEventListener('click',()=>selectPanel(i)));
document.querySelector('.result')?.addEventListener('click',()=>{
  selectPanel(3);
  if(figure.getBoundingClientRect().bottom>innerHeight)figure.scrollIntoView({block:'center'});
});
document.body.insertAdjacentHTML('beforeend',`
<dialog aria-label="Enlarged figure">
  <form method="dialog"><button autofocus>Close ×</button></form>
  <figure><div class="scroll"><div class="zoomed"></div></div><figcaption></figcaption></figure>
</dialog>`);
selectPanel(0);
