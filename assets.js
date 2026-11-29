const card='<path d="M200 12L224 176 200 200 176 176Z"/><path d="M200 388L176 224 200 200 224 224Z"/><path d="M12 200L176 176 200 200 176 224Z"/><path d="M388 200L224 224 200 200 224 176Z"/>';
const band=(dy,th,c)=>`<path fill="${c}" d="M0,${560+dy}C350,${540+dy} 760,${360+dy} 1000,${40+dy}L1000,${40+dy+th}C760,${360+dy+th} 350,${540+dy+th} 0,${560+dy+th}Z"/>`;
const BN=band(0,70,'#0b1f66'),BW=band(70,60,'#ffffff'),BR=band(130,90,'#e3122b');
const hd=(v)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}">`;
const A={
brujula:hd('0 0 400 400')+`<g fill="none" stroke="#8fa3c2" stroke-width="2.5"><circle cx="200" cy="200" r="192"/><circle cx="200" cy="200" r="168"/><circle cx="200" cy="200" r="175" stroke-width="10" stroke-dasharray="2 10"/><circle cx="200" cy="200" r="120" stroke-dasharray="4 6"/><circle cx="200" cy="200" r="62"/></g><g fill="#8fa3c2" fill-opacity=".6" stroke="#6f86ab">${card}<g transform="translate(200 200) rotate(45) scale(.66) translate(-200 -200)">${card}</g></g></svg>`,
montanas:hd('0 0 1000 300')+`<polygon fill="#0b1f66" points="0,300 0,225 80,165 140,205 250,70 330,150 410,105 500,5 590,120 670,85 760,170 840,130 920,195 1000,160 1000,300"/><polygon fill="#1d5fe0" points="500,5 430,300 640,300 590,120"/><polygon fill="#1d5fe0" points="250,70 160,300 330,300 330,150"/><polygon fill="#2b7bff" points="760,170 700,300 900,300 840,130"/><polygon fill="#fff" points="500,5 462,95 492,80 508,118 535,85 556,108 590,120"/><polygon fill="#9cc4ff" points="250,70 215,140 245,128 262,165 290,125 312,138 330,150"/><polygon fill="#cfe3ff" points="410,105 380,160 405,150 420,185 445,140 470,150 500,110"/><polygon fill="#6fa8ff" points="760,170 735,215 760,205 775,235 800,200 820,215 840,130"/><polygon fill="#9cc4ff" points="80,165 50,215 80,205 95,235 120,200 140,205"/></svg>`,
fondo:hd('0 0 1000 500')+`<polygon fill="#dfe6f2" fill-opacity=".6" points="0,500 0,330 120,190 200,260 320,80 430,230 520,150 650,40 780,220 880,160 1000,300 1000,500"/><polygon fill="#fff" fill-opacity=".7" points="320,80 285,170 330,150 350,205 390,140 430,230 380,200"/><polygon fill="#fff" fill-opacity=".7" points="650,40 610,130 650,115 670,175 715,110 780,220 700,170"/><polygon fill="#c9d6ee" fill-opacity=".45" points="0,500 120,360 260,250 400,360 560,280 700,380 860,300 1000,420 1000,500"/></svg>`,
franja_azul:hd('0 0 1000 800')+BN+'</svg>',
franja_blanca:hd('0 0 1000 800')+`<g stroke="#c9d3e6" stroke-width="2">${BW}</g></svg>`,
franja_roja:hd('0 0 1000 800')+BR+'</svg>',
franjas:hd('0 0 1000 800')+BN+`<g stroke="#c9d3e6" stroke-width="2">${BW}</g>`+BR+'</svg>',
texto:t=>hd('0 0 1600 220')+`<path d="M0 110H230M1370 110H1600" stroke="#fff" stroke-width="8"/><text x="800" y="155" text-anchor="middle" font-family="Impact,Haettenschweiler,'Arial Narrow',sans-serif" font-size="150" font-style="italic" fill="#fff">${t||'CHILLÁN - CHILE'}</text></svg>`
};
if(typeof module!='undefined')module.exports=A;
