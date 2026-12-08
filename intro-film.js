// Four bars at 120 BPM. The transport supplies time in seconds, including audio playback time.
export const duration = 8;
const ink = "#12130f";
const paper = "#f3eee4";
const orange = "#ff6945";
const sans = 'Arial, "Helvetica Neue", sans-serif';
const serif = 'Georgia, "Times New Roman", serif';
const mono = 'Consolas, Menlo, monospace';
const sources = {
  set: "hero-on-set.jpg",
  desk: "role-video-editor.jpg",
  sound: "role-audioman.jpg",
  camera: "role-technical-crew.jpg",
  drama: "ceraikan-aku-sekali-lagi.webp",
  ai: "sepatu-merah-stileto.webp",
  film: "jangan-pandang-belakang-2.jpg",
  logo: "nartworks-logo.png",
};

// RMS amplitudes from the score and effects buses, sampled every sixteenth of a second.
const musicLevel = [
  96,59,39,33,30,16,28,24,30,15,13,12,68,39,27,19,59,50,38,29,23,15,30,29,43,21,57,44,33,22,9,5,
  85,75,32,38,30,26,22,18,34,17,24,27,33,23,45,27,79,38,40,17,25,18,16,31,49,32,31,17,61,38,30,11,
  73,61,45,34,33,30,27,18,34,19,25,31,61,36,36,34,70,46,42,35,31,20,24,18,47,30,45,25,41,33,16,13,
  100,63,43,39,35,32,32,30,36,30,29,29,57,37,31,30,42,32,30,30,29,29,19,13,18,12,10,8,6,4,2,1,
];
const effectLevel = [
  24,7,0,0,0,0,0,0,0,0,0,0,0,0,0,13,8,1,0,0,0,0,0,0,0,0,1,4,9,18,30,52,
  16,1,0,0,0,0,0,0,0,0,0,0,0,0,0,18,3,0,0,0,0,0,0,0,0,1,4,8,15,26,41,62,
  17,1,0,0,0,0,0,0,0,0,0,0,0,0,0,18,10,1,0,0,0,0,0,1,17,12,10,16,29,38,50,70,86,
  100,79,76,72,51,42,35,27,23,18,15,12,10,8,7,5,4,4,3,2,2,2,1,1,1,1,1,0,0,0,0,0,
];

const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const easeOut = x => 1 - (1 - clamp(x)) ** 3;
const easeInOut = x => { const u = clamp(x); return u * u * (3 - 2 * u); };

export function createEditorFilm(canvas) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return null;
  const images = {};
  let w = 0, h = 0, tall = false, pad = 0;

  function prepare() {
    if (images.set) return;
    for (const [key, file] of Object.entries(sources)) {
      const img = new Image();
      img.decoding = "async";
      img.src = new URL("assets/images/" + file, document.baseURI).href;
      images[key] = img;
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    // Keep the complete composition sharp while bounding pixel work on high-DPI displays.
    const scale = Math.min(window.devicePixelRatio || 1, 2, 2200 / Math.max(w, h));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    ctx.imageSmoothingQuality = "high";
    tall = w / h < 1.08;
    pad = clamp(w * .064, 19, 112);
  }

  function box(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }

  function text(value, x, y, size, face, color = paper, weight = "400", align = "left") {
    ctx.font = weight + " " + size + "px " + face;
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
    return ctx.measureText(value).width;
  }

  function label(value, x, y, size, color, spacing = 1.1) {
    ctx.font = "600 " + size + "px " + mono;
    ctx.textAlign = "left";
    ctx.fillStyle = color;
    for (const letter of value) {
      ctx.fillText(letter, x, y);
      x += ctx.measureText(letter).width + spacing;
    }
  }

  function cover(key, x, y, width, height, posX = .5, posY = .5, zoom = 1) {
    const im = images[key];
    if (!im?.naturalWidth || !im.complete || width <= 0 || height <= 0) return;
    const ratio = Math.max(width / im.naturalWidth, height / im.naturalHeight) * zoom;
    const sw = width / ratio, sh = height / ratio;
    ctx.drawImage(im, (im.naturalWidth - sw) * posX, (im.naturalHeight - sh) * posY,
      sw, sh, x, y, width, height);
  }

  function gradient(x1, y1, x2, y2, stops, rect) {
    const shade = ctx.createLinearGradient(x1,y1,x2,y2);
    for (const [at, color] of stops) shade.addColorStop(at, color);
    box(...rect, shade);
  }

  function opening(t) {
    box(0, 0, w, h, ink);
    const drift = easeOut(t / 2);
    const x = tall ? 0 : w * .26;
    const ph = tall ? h * .76 : h;
    const zoom = 1.025 + .055 * drift;
    const focusX = tall ? .92 : .73;
    cover("set", x, 0, w - x, ph, focusX, .40, zoom);
    // Like a slip edit, three portions of the same source settle back onto their frame.
    if (t < .42) {
      const offsets = [1, -.8, .46];
      const stripWidth = (w - x) / offsets.length;
      offsets.forEach((offset, i) => {
        const settle = 1 - easeOut((t - i * .035) / .34);
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + i * stripWidth, 0, stripWidth + .5, ph);
        ctx.clip();
        cover("set", x, 0, w - x, ph, focusX, .40 + .27 * offset * settle, zoom + .10 * settle);
        ctx.restore();
      });
    }
    if (tall) {
      gradient(0, h*.30, 0, ph, [[0,"#10110f00"],[.30,"#10110f24"],[.74,"#12130fe5"],[1,ink]], [0,0,w,ph+1]);
    } else {
      gradient(x,0,w*.84,0,[[0,ink],[.22,"#12130feb"],[.52,"#12130f91"],[1,"#12130f08"]],[x,0,w-x,h]);
      gradient(0,h*.63,0,h,[[0,"#10110f00"],[1,"#10110f55"]],[0,0,w,h]);
    }
    const lift = (1 - easeOut(t / .48)) * Math.min(17, h*.026);
    const byline = tall ? h*.54 : h*.29;
    const small = clamp(Math.min(w*.018,h*.026), 9, 14);
    const rule = tall ? 20 : 32;
    box(pad, byline - small*.40 + lift, rule, 2, orange);
    label("MUHAMMAD MUHAIMIN", pad+rule+10, byline+lift, small, paper);
    const upper = tall ? Math.min(w*.113,h*.115) : Math.min(w*.089,h*.182);
    const lower = tall ? Math.min(w*.345,h*.275) : Math.min(w*.206,h*.398);
    text("The Editor’s", pad-2, h * (tall ? .67 : .511) + lift, upper, sans, paper, "700");
    const lastY = h * (tall ? .885 : .833) + lift;
    const end = text("Cut", pad-4, lastY, lower, serif, paper, "italic 700");
    ctx.beginPath();
    ctx.fillStyle = orange;
    const radius = lower * .055;
    ctx.arc(pad-1+end+radius*.65, lastY-radius*.78, radius, 0, Math.PI*2);
    ctx.fill();
  }

  function wave(levels, x, y, width, height, color) {
    const cell = width / levels.length;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(.7, Math.min(2,cell*.53));
    ctx.beginPath();
    levels.forEach((value,i) => {
      const xx = x+(i+.5)*cell;
      const half = Math.max(.45, value/100*height*.47);
      ctx.moveTo(xx, y+height/2-half);
      ctx.lineTo(xx, y+height/2+half);
    });
    ctx.stroke();
  }

  function timeline(x,y,width,height,t) {
    const names = tall ? ["V1","A1","A2"] : ["V1  PICTURE","A1  SCORE","A2  EFFECTS"];
    const gutter = tall ? 28 : clamp(width*.115,82,145);
    const start = x+gutter, trackWidth=width-gutter;
    const row = height/3, gap = clamp(row*.14,2,5);
    const f = clamp(row*.40,9,13);
    const clips = [
      { key:"set", width:.25 }, { key:"desk", width:.125 }, { key:"sound", width:.125 },
      { key:"drama", width:.125 }, { key:"ai", width:.125 }, { key:"logo", width:.25 },
    ];
    names.forEach((name,i) => label(name,x,y+row*(i+.62),f,"#30332e",.5));
    let left = start;
    for (const clip of clips) {
      const segment = trackWidth * clip.width;
      box(left,y,segment-2,row-gap,"#35352e");
      if (clip.key !== "logo") {
        cover(clip.key,left,y,segment-2,row-gap,.54,.47);
      } else {
        box(left+4,y+3,Math.max(1,segment-10),2,orange);
      }
      left += segment;
    }
    box(start,y+row,trackWidth,row-gap,"#b9c1aa");
    box(start,y+2*row,trackWidth,row-gap,"#d6b59c");
    wave(musicLevel,start+2,y+row,trackWidth-4,row-gap,"#3c503e");
    wave(effectLevel,start+2,y+2*row,trackWidth-4,row-gap,"#7c4837");
    const marker = start+trackWidth*t/duration;
    box(marker-1,y-8,2,height+10,"#b63820");
    ctx.fillStyle="#b63820";
    ctx.beginPath(); ctx.moveTo(marker-4,y-9); ctx.lineTo(marker+4,y-9);
    ctx.lineTo(marker,y-3); ctx.closePath(); ctx.fill();
  }

  function workbench(t) {
    box(0,0,w,h,"#e8e3d7");
    const stageTime=t-2, sound=stageTime>=1;
    const local = sound ? stageTime-1 : stageTime;
    const wx=pad, ww=w-2*pad;
    const ty = h * (tall ? .77 : .765);
    const th = clamp(h * (tall ? .15 : .155), 30, 106);
    const px = wx, py = h * (tall ? .047 : .08);
    const pw = tall ? ww : ww*.49, ph = tall ? h*.39 : h*.545;
    box(px-3,py-3,pw+6,ph+6,"#292c24");
    cover(sound ? "sound" : "desk", px, py, pw, ph, .49, sound ? .57 : .40, 1.01+.045*easeOut(local));
    const cap = clamp(Math.min(w*.019,h*.027),9,13);
    const tx=tall?wx:wx+ww*.55;
    const sectionY=tall?h*.516:h*.242;
    label(sound?"LOCATION SOUND":"AT THE EDIT DESK",tx,sectionY,cap,"#73412f");
    const titleSize=tall?Math.min(w*.113,h*.099):Math.min(w*.064,h*.137);
    const titleY=tall?h*.625:h*.425;
    if (tall) {
      const used=text("Picture",tx-1,titleY,titleSize,sans,ink,"700");
      text("& sound.",tx+used+titleSize*.17,titleY,titleSize*.89,serif,ink,"italic 700");
    } else {
      text("Picture",tx-2,titleY,titleSize,sans,ink,"700");
      text("& sound.",tx-2,titleY+titleSize*.89,titleSize,serif,ink,"italic 700");
    }
    box(wx,ty-th*.20,ww,1,"#a6a797");
    timeline(wx,ty,ww,th,t);
  }

  const frames = [
    { key:"film", name:"Jangan Pandang Belakang 2" },
    { key:"drama", name:"Ceraikan Aku Sekali Lagi" },
    { key:"ai", name:"Sepatu Merah Stileto" },
    { key:"camera", name:"On set" },
  ];

  function selected(t) {
    box(0,0,w,h,"#191a16");
    const local=t-4;
    const cy = h * (tall ? .493 : .495);
    const fh=tall?Math.min(w*.55,h*.38):Math.min(h*.58,w*.29);
    const fw=fh*16/9;
    const gutter=clamp(w*.022,12,38), pitch=fw+gutter;
    const slide=easeInOut((local-.89)/.25);
    const center=w*.5;
    const rail=clamp(fh*.106,12,34);
    const top=cy-fh/2-rail, bottom=cy+fh/2+rail;
    const titleSize=clamp(Math.min(w*.105,h*.126),24,72);
    const labelY=tall?top-Math.min(h*.055,36):top-Math.min(h*.027,20);
    if (tall) {
      text("Selected cuts",pad,labelY,titleSize,serif,paper,"italic");
    } else {
      label("SELECTED CUTS",pad,labelY,clamp(h*.023,9,13),paper,1.6);
    }
    box(0,top,w,bottom-top,"#0a0c0a");
    const holes=Math.max(6,Math.round(pitch/Math.max(29,fh*.14)));
    let perforation = (center-fw*.5-slide*pitch) % (pitch/holes);
    if(perforation>0) perforation-=pitch/holes;
    const hw=clamp(rail*.62,5,16), hh=clamp(rail*.27,3,7);
    for(let x=perforation;x<w;x+=pitch/holes) {
      box(x,top+(rail-hh)/2,hw,hh,"#b4ac96");
      box(x,bottom-(rail+hh)/2,hw,hh,"#b4ac96");
    }
    frames.forEach((frame,i)=>{
      const x=center+(i-1-slide)*pitch-fw/2;
      if(x>w || x+fw<0) return;
      box(x,cy-fh/2,fw,fh,"#38352e");
      cover(frame.key, x, cy-fh/2, fw, fh, .5, frame.key === "film" ? .32 : .5);
      const off=Math.min(1,Math.abs(i-1-slide));
      if(off>0) box(x,cy-fh/2,fw,fh,"rgba(13,15,11,"+off*.65+")");
    });
    const active=slide<.5?1:2;
    const captionY=bottom+(tall?Math.min(h*.085,55):Math.min(h*.096,56));
    const size=clamp(Math.min(w*.052,h*.055),16,32);
    text(frames[active].name,center,captionY,size,sans,paper,"700","center");
    const credit=active===1?"TEASER & HIGHLIGHTS":"AI PRODUCTION & EDIT";
    ctx.font="600 "+clamp(size*.52,9,14)+"px "+mono;
    const cw=ctx.measureText(credit).width+(credit.length-1)*.9;
    label(credit,center-cw/2,captionY+clamp(h*.048,16,28),clamp(size*.52,9,14),orange,.9);
  }

  function signature(t) {
    const local=t-6;
    box(0,0,w,h,ink);
    const center=w*.5;
    const cy = h * .44;
    const halo=ctx.createRadialGradient(center,cy,0,center,cy,Math.max(w*.46,h*.60));
    halo.addColorStop(0,"#393329");
    halo.addColorStop(.65,"#1f201a");
    halo.addColorStop(1,ink);
    box(0,0,w,h,halo);
    const lw = Math.min(w * (tall ? .65 : .42), h*.73) * (.92+.08*easeOut(local/.4));
    const lh=lw*297/379;
    // The studio mark uses the original transparent artwork and its measured ink bounds.
    const lineEnd=center-lw*.62;
    const sideWidth=Math.max(0,lineEnd-pad);
    const pulse=Math.exp(-local*2.7);
    for(const side of [-1,1]) {
      const x=side===-1?pad:w-pad-sideWidth;
      box(x,cy,sideWidth,1,"#695f4a");
      wave(effectLevel,x,cy-h*.055*pulse,sideWidth,h*.11*pulse,orange);
    }
    const mark=images.logo;
    if(mark?.complete && mark.naturalWidth) {
      if (local < .32) {
        for (let band = 0; band < 3; band++) {
          const shift = (1 - easeOut((local - band*.022)/.25)) * (band===1 ? -1 : 1) * lw*.105;
          ctx.drawImage(mark, 67, 99+band*99, 379, 99,
            center-lw/2+shift, cy-lh/2+band*lh/3, lw, lh/3+.35);
        }
      } else ctx.drawImage(mark, 67, 99, 379, 297, center-lw/2, cy-lh/2, lw, lh);
    } else {
      text("NARTWORKS",center,cy+lw*.065,lw*.148,sans,paper,"800","center");
    }
    const y=cy+lh*.5+clamp(h*.081,16,52);
    const size=clamp(Math.min(h*.057,w*.063),18,38);
    text("Muhammad Muhaimin",center,y,size,serif,paper,"italic","center");
    const role="VIDEO EDITOR";
    const fs=clamp(size*.42,9,14);
    ctx.font="600 "+fs+"px "+mono;
    label(role,center-(ctx.measureText(role).width+(role.length-1)*1.5)/2,y+clamp(h*.051,16,32),fs,orange,1.5);
  }

  function draw(t) {
    if (t < 2) opening(t);
    else if (t < 4) workbench(t);
    else if (t < 6) selected(t);
    else signature(t);
    // A short travelling splice mark carries the cut between bars.
    const since = t % 2;
    if (t >= 2 && since < .145) {
      const u=easeOut(since/.145);
      const width=Math.max(2,(1-u)*w*.036);
      box((w+width)*u-width,0,width,h,orange);
    }
  }
  return { prepare, resize, draw };
}
