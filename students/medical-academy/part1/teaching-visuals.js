// Original colour teaching diagrams, not clinical photographs or diagnostic images.
const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const red="#b95065",pink="#e9a1a9",blue="#397fb0",teal="#288f8a",gold="#d3a14d",ink="#244c60",purple="#8d69af",cream="#f6e9cd";
const R=(x,y,w,h,f="#e6f0f3",r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
const C=(x,y,r,f,st="none")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+st+'" stroke-width="2"/>';
const P=(d,f="none",st=ink,w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const T=(x,y,s,size=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+ink+'" font-weight="600">'+esc(s)+'</text>';
const L=(x,y,x2,y2,color=ink,w=3)=>P("M"+x+" "+y+"L"+x2+" "+y2,"none",color,w);
const A=(x,y,x2,y2,color=ink)=>{const ang=Math.atan2(y2-y,x2-x),a=10;return L(x,y,x2,y2,color,4)+P("M"+(x2-a*Math.cos(ang-.55))+" "+(y2-a*Math.sin(ang-.55))+"L"+x2+" "+y2+"L"+(x2-a*Math.cos(ang+.55))+" "+(y2-a*Math.sin(ang+.55)),"none",color,4)};
const panel=(x,y,w,h,label,body)=>R(x,y,w,h,"#edf4f6",12)+body+T(x+w/2,y+h-12,label,12);
const heart=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+P("M0 22Q-31 -20 -53 7Q-76 40 -32 75L0 106L37 67Q69 31 44 8Q23 -11 0 22Z",pink,red,4)+P("M0 23V92M-35 48Q-12 31 0 47Q15 31 35 49","none",red,3)+P("M-22 1V-20H-5V6M18 2V-26H35V9","none",red,10)+'</g>';
const lungs=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+P("M-8 -25V10L-32 33M8 -25V10L32 33","none",teal,9)+P("M-13 5Q-37 -6 -57 22Q-76 54 -53 88Q-30 100 -13 76Z",pink,red,3)+P("M13 5Q37 -6 57 22Q76 54 53 88Q30 100 13 76Z",pink,red,3)+P("M-17 29L-40 48M17 29L40 48M-39 48l-9 22M40 48l9 22","none",teal,4)+'</g>';
const cells=(x,y,count=6,kind="red")=>Array.from({length:count},(_,i)=>{const xx=x+(i%3)*34,yy=y+Math.floor(i/3)*32;return kind==="muscle"?P("M"+(xx-14)+" "+yy+"q14 -16 29 0q-14 16 -29 0",pink,red,1.5)+C(xx,yy,3,purple):C(xx,yy,13,kind==="immune"?"#c1a8db":pink,kind==="immune"?purple:red)+C(xx,yy,kind==="immune"?7:6,kind==="immune"?purple:"#f6cdd1")}).join("");
const vessel=(x,y,w,color=red,dir=1)=>R(x,y,w,48,color,24)+R(x+5,y+12,w-10,24,"#f9e8e5",12)+A(dir===1?x+18:x+w-18,y+24,dir===1?x+w-18:x+18,y+24,color);
const kidney=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+P("M0 -40Q-45 -48 -46 2Q-41 43 -8 37Q15 29 -2 12Q-16 0 2 -9Q18 -28 0 -40Z","#bb6477",red,3)+P("M-3 10Q15 11 20 45","none",gold,5)+'</g>';
const neuron=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+C(0,0,22,"#c1a8db",purple)+C(0,0,8,purple)+P("M-16 -15l-30 -22m23 36 -34 5m42 11 -26 25M16 -14l20 -22","none",purple,4)+P("M22 0Q65 6 118 0L152 0m-5 0 25-20m-25 20 25 20","none",purple,5)+[45,75,105].map(v=>R(v,-10,20,20,cream,7)).join("")+'</g>';
const bone=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+P("M-25 -45Q-48 -58 -42 -33Q-38 -20 -16 -21V21Q-39 20 -43 38Q-47 58 -25 48H25Q47 58 43 38Q39 20 16 21V-21Q38 -20 42 -33Q48 -58 25 -45Z",cream,gold,3)+'</g>';
const scenes={
vein:v=>heart(105,55,.95)+P("M125 35Q215 17 265 67L382 67","none",blue,20)+A(260,66,180,46,"#fff")+A(360,67,290,67,"#fff")+T(100,183,"Heart")+T(295,105,"Blood returns to heart"),
artery:(v)=>{if(v%3===0)return heart(105,55,.95)+P("M125 35Q215 17 265 67L382 67","none",red,20)+A(180,46,260,66,"#fff")+A(290,67,360,67,"#fff")+T(100,183,"Heart")+T(295,105,"Blood moves away");if(v%3===1)return heart(82,56,.8)+vessel(166,44,235,red,1)+vessel(166,110,235,blue,-1)+T(280,31,"Outgoing flow")+T(280,177,"Returning flow");return C(107,91,54,red)+C(107,91,29,"#f7d4d3")+vessel(195,67,211,red,1)+T(107,170,"Thick muscular wall")+T(298,140,"Longitudinal view")},
circulation:v=>heart(210,48,1)+lungs(65,60,.58)+R(327,54,94,102,"#e0ecda",12)+cells(344,83,4,"muscle")+A(156,62,110,62,blue)+A(110,118,156,118,red)+A(265,61,324,61,red)+A(324,124,265,124,blue)+T(65,183,"Lungs")+T(210,183,"Heart")+T(373,183,"Body tissues"),
vessels:v=>panel(13,15,135,170,"Thick wall",C(80,85,45,red)+C(80,85,24,"#f7d9da"))+panel(152,15,135,170,"Thinner wall",C(219,85,45,blue)+C(219,85,34,"#d7e7f7"))+panel(291,15,135,170,"Fine exchange network",P("M310 53Q370 53 405 116M310 90Q350 32 405 53M310 127Q355 100 405 89","none",purple,6)+cells(327,75,3)),
heart:v=>v%3===0?heart(218,45,1.25)+T(219,185,"Muscular pumping organ"):v%3===1?heart(120,47,1)+P("M220 52h170v90H220z","#f8dfe2",red,2)+cells(245,73,9,"muscle")+A(176,84,215,84,teal)+T(307,168,"Muscular wall detail"):heart(100,52,.95)+R(210,37,190,118,"#e8f1f3")+P("M230 93h145","none",red,12)+P("M285 64q-18 29 0 58M308 64q18 29 0 58","none",gold,5)+A(240,93,355,93,teal)+T(305,175,"Internal flow and valves"),
tissue:v=>panel(12,18,130,166,"Individual cell",cells(77,83,1,"muscle"))+panel(154,18,130,166,"Group of cells",cells(181,55,9,"muscle"))+panel(296,18,132,166,"Whole structure",heart(363,55,.65)),
microscope:v=>v%2===0?P("M75 31l45 35-13 17-45-35z","#7da7ba",ink,3)+P("M118 77q65 24 43 76H61M61 153h115M74 116h75","none",ink,12)+R(91,107,37,7,"#98d8d1",2)+C(150,99,13,gold,ink)+T(109,183,"Microscope")+panel(218,18,208,164,"Specimen field",cells(271,57,9)):panel(12,18,207,166,"Lower-power view",C(115,87,53,"#f8e9e9")+C(115,87,12,pink,red))+panel(229,18,198,166,"Higher-power view",C(328,87,53,"#f8e9e9")+C(328,87,35,pink,red)+C(328,87,9,purple)),
blood:v=>panel(10,16,420,167,"Illustrated stained-blood field",cells(52,51,9)+cells(182,46,6,"immune")+cells(311,61,6)+[0,1,2,3].map(i=>C(173+i*16,142,4,gold)).join("")),
pulse:v=>P("M22 106h52l13-23 13 23h35l13-64 12 93 18-29h49l13-22 13 22h35l13-64 12 93 18-29h81","none",teal,4)+T(220,169,"Illustrative pulse waves · not an ECG reading"),
lungs:v=>lungs(218,45,1.25)+P("M133 158Q220 122 305 158","none",purple,7)+T(220,183,"Breathing structures"),
alveoli:v=>P("M32 35H100Q130 35 150 83","none",teal,15)+[[-28,-20],[18,-24],[-12,25],[39,18]].map(([x,y])=>C(206+x,81+y,28,"#f1b7bd",red)).join("")+P("M165 142Q230 180 298 123Q330 89 388 111","none",blue,13)+A(220,97,229,143,teal)+A(274,136,260,92,gold)+T(100,20,"Small airway")+T(290,184,"Air sacs and nearby blood"),
diaphragm:v=>panel(12,15,205,170,"Dome-shaped boundary",lungs(110,43,.7)+P("M35 133Q110 95 190 133","none",purple,6))+panel(224,15,205,170,"Boundary moves lower",lungs(325,36,.8)+P("M248 142Q325 134 404 142","none",purple,6)+A(325,104,325,131,teal)),
airway:v=>lungs(220,50,1.15)+A(220,9,220,35,teal)+P("M182 105l-19 19m95-19 19 19","none",teal,4)+T(220,184,"Branching airway pathway"),
digest:v=>P("M96 13Q77 24 96 34L110 42V80Q166 55 172 104Q182 131 140 132L140 148","none",red,15)+P("M140 148Q201 119 240 149T320 149Q350 159 327 178H182","none",gold,12)+P("M225 40q62 -34 112 15l-20 42h-92z","#ba7a61",red,3)+A(110,42,110,77,teal)+T(286,114,"Accessory organ")+T(101,186,"Food pathway"),
villi:v=>P("M20 112Q40 112 45 58Q60 10 80 58L91 110Q110 112 118 57Q134 9 152 57L164 110Q180 112 188 58Q204 10 221 58L233 110Q250 112 260 57Q275 9 294 57L304 110Q323 112 330 58Q346 10 364 58L376 110H420V146H20Z","#ecc1a8",gold,3)+P("M35 130H407","none",red,8)+[65,138,208,280,350].map(x=>A(x,30,x,95,teal)).join("")+T(220,177,"Folded intestinal surface and blood supply"),
urinary:v=>kidney(110,58,1)+kidney(327,58,1)+P("M130 90Q150 135 195 145M347 90Q321 135 245 145","none",gold,5)+P("M184 137Q220 116 256 137Q269 167 220 174Q171 167 184 137Z","#eac67e",gold,3)+P("M220 173v17","none",gold,5)+T(220,17,"Paired organs and drainage pathway"),
filter:v=>panel(12,16,200,166,"Blood entering filter",cells(60,49,6)+[0,1,2].map(i=>C(55+i*34,126,5,teal)).join(""))+R(220,20,9,155,gold,2)+[50,80,110].map(y=>A(235,y,285,y,teal)).join("")+panel(293,16,135,166,"Small particles pass",C(329,59,5,teal)+C(366,86,5,teal)+C(398,116,5,teal)),
neuron:v=>neuron(115,89,1.3)+A(172,133,327,133,teal)+T(220,179,"Signal direction along a nerve cell"),
reflex:v=>R(24,20,80,140,"#e5d8ed",12)+P("M64 29v119","none",purple,12)+P("M104 48Q180 40 240 83","none",blue,5)+A(236,81,109,49,blue)+P("M104 127Q185 152 245 115","none",red,5)+A(110,128,235,117,red)+P("M252 55q47 -25 80 0l-15 80q-28 22 -52 0Z",pink,red,3)+bone(370,94,.72)+T(64,177,"Spinal cord")+T(294,177,"Muscle"),
joint:v=>bone(137,68,.88)+bone(137,143,.6)+P("M180 28Q254 3 302 31L292 92Q252 107 210 86Z",pink,red,3)+P("M210 86L160 112","none",gold,9)+P("M98 99L109 146","none",teal,9)+T(290,139,"Muscle and attachment")+T(100,183,"Joint"),
imaging:v=>panel(12,14,130,170,"Sound echoes",R(39,35,70,29,teal,4)+P("M45 72q30 32 58 0m-58 20q30 32 58 0m-58 20q30 32 58 0","none",teal,3))+panel(155,14,130,170,"Magnetic scanner",C(220,88,48,"#9fc5d0",ink)+C(220,88,28,"#edf4f6",ink)+R(195,104,70,13,cream))+panel(298,14,130,170,"X-ray absorption",bone(363,90,.8)),
skin:v=>R(14,21,412,37,"#edbd9d",4)+R(14,58,412,64,"#e69eab",4)+R(14,122,412,44,"#f4dfac",4)+P("M98 20q-15 31 5 60l9 48M250 20q-15 31 5 60l9 48","none",ink,4)+P("M180 144q-25 -22 0-34t0-29V45","none",teal,5)+[52,86,121].map(x=>C(x,145,10,gold)).join("")+A(180,35,180,10,teal)+T(220,188,"Skin layers, follicles and glands"),
immune:v=>C(106,89,55,"#ceb5df",purple)+C(106,89,24,purple)+[0,1,2].map(i=>P("M"+(203+i*52)+" 45v30m0-15-13-16m13 16 13-16","none",teal,6)).join("")+C(329,123,38,"#edbb9d",gold)+[0,1,2,3].map(i=>C(309+i*12,111+i%2*14,5,red)).join("")+T(106,169,"Defence cell")+T(270,95,"Binding proteins")+T(329,177,"Target"),
microbes:v=>panel(10,16,132,167,"Bacterial cell",R(38,55,77,34,"#a7d6b8",17)+P("M51 72q12 -18 26 0t22 0","none",teal,2))+panel(153,16,132,167,"Virus model",C(219,87,28,"#d1b8e0",purple)+Array.from({length:8},(_,i)=>{let a=i*Math.PI/4;return L(219+28*Math.cos(a),87+28*Math.sin(a),219+40*Math.cos(a),87+40*Math.sin(a),purple,4)}).join(""))+panel(296,16,132,167,"Host cell",C(361,87,43,"#efc6cb",red)+C(361,87,15,purple)),
wash:v=>P("M70 62h120v-28h57v29h60v27h-93v-21H70Z","#b1cbd6",ink,3)+[0,1,2].map(i=>A(232+i*18,99,232+i*18,133,blue)).join("")+P("M132 154q40 -49 73 -9l36-12q35 -12 54 8l-54 31H132Z","#d8a78c",red,2)+T(220,188,"Water and hand hygiene"),
research:v=>panel(10,16,200,167,"Comparison A",R(30,42,36,80,"#b8dce1",5)+R(87,62,36,60,teal,5)+R(144,51,36,71,gold,5))+panel(224,16,204,167,"Comparison B",R(245,55,36,67,"#b8dce1",5)+R(303,41,36,81,teal,5)+R(359,67,36,55,gold,5)),
growth:v=>P("M42 22v128h365","none",ink,3)+P("M67 133L150 115L242 79L368 42","none",teal,4)+[[67,133],[150,115],[242,79],[368,42]].map(([x,y])=>C(x,y,6,gold,ink)).join("")+T(225,179,"Illustrative repeated measurements over time"),
health:v=>panel(10,16,132,167,"Rest",C(77,69,30,"#e1c676")+P("M46 120h67v-32H46Z","#a6b7d8",ink,2))+panel(153,16,132,167,"Movement",C(217,46,12,gold)+P("M217 60l-10 31 34 17m-34-17-28 35m38-66 28 16m-28-16-27 10","none",teal,7))+panel(296,16,132,167,"Food variety",C(362,86,42,"#fff",ink)+C(343,70,15,"#91b884")+C(380,71,13,gold)+C(361,103,18,pink)),
team:v=>[["Observe",60],["Share",220],["Review",380]].map(([t,x],i)=>C(x,61,24,[blue,teal,purple][i])+P("M"+(x-38)+" 125q0-44 38-44t38 44Z",["#b8d7ea","#b5ded6","#d7c9e8"][i],ink,2)+T(x,160,t)).join("")+A(103,85,174,85,teal)+A(264,85,335,85,teal)
};
const rules=[
["vein",/back to the heart|return.*to the heart|blood.*toward.*heart|\bvein\b|\bveins\b/],
["artery",/blood leaving the heart|blood.*away from the heart|vessel carries.*from the heart|vessel carries.*back to the heart|artery|arteries|vein|veins/],
["vessels",/capillar|vessel wall|exchange.*materials.*cells/],
["tissue",/level of organization|group of muscle cells|similar cells|muscle cells working|structure made of tissues|basic living unit|cell.*contraction/],
["microscope",/microscope|magnif|specimen|apparent width|focus|laboratory investigation/],
["blood",/blood cell|haemoglobin|hemoglobin|clot|blood component|oxygen.*red blood/],
["pulse",/pulse|beats per minute|beats occur|heart rate/],
["heart",/heart valve|heart.*pump|muscle that pumps|heart failure|heart muscle|heart.*chamber/],
["circulation",/circulat|oxygen.*muscle|heart.*lungs|blood.*oxygen|physical activity/],
["alveoli",/alveol|gas exchange|oxygen cross|gases move|tiny sacs|diffusion.*lung/],
["diaphragm",/diaphragm|breathing muscle|dome-shaped|chest space/],
["airway",/bronchi|trachea|larynx|airway|asthma|wheez/],
["lungs",/breathing|lung function|respiratory|breaths per minute|carbon dioxide/],
["villi",/villi|absorp|nutrients.*wall|small intestine|intestin.*surface/],
["digest",/digestion|digest|oesophag|esophag|stomach|bile|nutrient|swallow/],
["filter",/nephron|filter|dialysis|glomerul/],
["urinary",/kidney|ureter|urine|urinary|bladder|water balance/],
["reflex",/reflex|spinal cord|motor nerve|sensory nerve|knee jerk|nerve.*signal/],
["neuron",/neuron|nervous signal|nerve tissue|neural/],
["joint",/tendon|ligament|bone|joint|skeletal muscle|contracting muscle|fracture/],
["imaging",/x-ray|radiograph|ultrasound|sound echoes|magnets|magnetic resonance|internal structures|imaging/],
["skin",/skin|sweat|touch|protective boundary|liquid to gas|damaged tissue|eczema/],
["immune",/immune|antibod|defence|defense|vaccine|recognize.*target/],
["wash",/germ transfer|hand hygiene|handwash|washing hands/],
["microbes",/bacteri|virus|microorganism|infectious agent|host cell|single-celled/],
["research",/fair test|fairer|trial|variable|factor that can change|controlling other factors|study design|comparison group|reliability|scientific investigation/],
["growth",/growth|height|increase in size|increase in body size|development|measurements.*trend/],
["health",/adequate sleep|habit|reducing risk|prevention|useful variety|balanced|everyday health/],
["team",/work together|working together|coordination|handover|team communication/]
];
export function visualTopic(m,q){const p=String(q?.prompt||q?.p||"").toLowerCase();if(/vessel.*lungs|lungs.*back to the heart/.test(p))return "circulation";const primary=rules.find(([k,re])=>re.test(p));if(primary)return primary[0];if(q?.graph)return "";const context=String(q?.clue||"").toLowerCase();const secondary=rules.find(([k,re])=>re.test(context));if(secondary)return secondary[0];return ""}
const captions={artery:"Compare the direction of blood flow relative to the heart. Colours are illustrative; oxygen content depends on the vessel.",vein:"Follow blood returning towards the heart. Colours represent direction in this simplified model, not oxygen levels.",vessels:"Compare vessel wall thickness and the fine exchange network.",circulation:"Follow the connections between heart, lungs and body tissues.",heart:"Inspect the heart and its muscular structure.",tissue:"Compare individual cells, groups of similar cells and a complete structure.",microscope:"Compare the instrument and the apparent size of the specimen.",blood:"Compare cell shapes in a simplified stained-blood model.",pulse:"Observe the recurring pattern of a model pulse.",lungs:"Locate the paired lungs and the boundary below them.",alveoli:"Notice the close contact between the air sacs and blood vessels.",diaphragm:"Compare the position of the muscular boundary in two states.",airway:"Trace the branches leading into the lungs.",digest:"Follow the digestive structures from the upper tract onwards.",villi:"Examine the folded surface and its nearby blood supply.",urinary:"Trace the connected organs and drainage tubes.",filter:"Compare retained material with particles that cross a model filter.",neuron:"Follow the parts of a simplified nerve cell.",reflex:"Follow the two signal routes between the spinal cord and muscle.",joint:"Compare bones, muscle and connective attachments.",imaging:"Compare three different imaging principles; these are not actual scans.",skin:"Examine the layers and structures of the skin.",immune:"Compare a defence cell, binding proteins and a target.",microbes:"Compare the structures of three model biological entities.",wash:"Observe a handwashing model.",research:"Compare model groups under controlled conditions; bars are illustrative, not case data.",growth:"Observe the pattern formed by repeated model measurements.",health:"Consider rest, movement and nutrition in everyday health.",team:"Observe how information can move between team members."};
export function teachingVisual(m,q,variant=0,override=""){const key=override||visualTopic(m,q);if(!key||!scenes[key])return "";return '<figure class="topicIllustration" data-teaching-topic="'+key+'"><svg viewBox="0 0 440 200" role="img" aria-label="'+esc(captions[key])+'">'+R(0,0,440,200,"#f8fbfc",12)+scenes[key](Math.abs(variant))+'</svg><figcaption><b>Colour teaching diagram:</b> '+esc(captions[key])+' <small>Simplified illustration, not a photograph or to scale.</small></figcaption></figure>'}


Object.assign(scenes,{
dna:v=>P("M85 25Q320 80 85 175M320 25Q85 80 320 175","none",teal,6)+Array.from({length:8},(_,i)=>{const y=30+i*19,dist=Math.abs(117*Math.cos(i*Math.PI/7));return L(202-dist,y,202+dist,y,[gold,purple,red,blue][i%4],5)}).join("")+T(202,193,"Paired strands and bases"),
eye:v=>P("M115 27Q42 100 115 173Q240 210 369 100Q240 -10 115 27Z","#edf5f6",ink,3)+P("M112 34Q162 100 112 166","none",teal,6)+P("M176 46Q208 100 176 154Q145 100 176 46Z","#b8dfec",blue,3)+P("M305 40Q354 100 305 160","none",red,7)+L(20,50,176,76,gold)+L(176,76,320,100,gold)+L(20,150,176,124,gold)+L(176,124,320,100,gold)+T(220,188,"Light path through an eye model"),
ear:v=>P("M66 35Q8 17 17 103Q26 165 77 133Q103 116 72 87Q39 79 54 62","none",red,14)+P("M83 100h103","none",gold,21)+P("M188 68v65","none",purple,7)+C(220,91,12,cream,ink)+C(244,112,10,cream,ink)+P("M258 113Q306 42 355 85Q387 122 342 144Q301 155 294 121Q293 94 319 93Q345 93 345 117","none",teal,8)+T(220,182,"Outer, middle and inner structures"),
hormone:v=>C(70,84,42,"#d5c3e8",purple)+C(70,84,15,purple)+P("M126 54h188v66H126z","#eac2cb",red,3)+[0,1,2,3].map(i=>C(148+i*40,86,6,gold)).join("")+A(113,85,132,85,teal)+A(315,85,334,85,teal)+C(374,84,39,"#b7e0d7",teal)+P("M341 65l15 20-15 20","none",purple,5)+T(70,156,"Signal source")+T(220,145,"Bloodstream")+T(374,156,"Target cell"),
brain:v=>P("M100 130Q54 119 74 78Q44 47 87 34Q105 10 142 27Q171 4 198 34Q239 16 265 48Q309 60 287 96Q302 135 263 149L213 141L195 177H169L173 137Q125 159 100 130Z","#e5bdd7",purple,4)+P("M119 38q-20 38 15 46t-12 43M167 32q-24 30 7 51t-9 51M220 38q-24 37 4 48t-8 42M269 65q-20 22-3 43","none",purple,3)+P("M185 145v33","none",teal,9)+T(225,191,"Brain and connection to spinal cord"),
boneRepair:v=>bone(95,93,1.1)+bone(300,93,1.1)+P("M74 91l21-9 17 10","none",red,5)+C(300,94,24,"#e3b88b",gold)+T(95,183,"Injury model")+T(300,183,"Repair model"),
clinical:v=>panel(12,14,200,170,"Patient",C(112,65,26,"#d8a98a",ink)+P("M65 137q0-54 47-54t47 54Z","#b4cfe3",ink,2))+panel(224,14,204,170,"Care team",C(325,58,25,"#d8ae91",ink)+P("M278 136q0-56 47-56t47 56Z","#d6ece8",teal,2)+P("M325 94v36m-18-19h36","none",teal,3)),
equipment:v=>panel(10,14,205,170,"Examination equipment",P("M70 42v38q0 32 35 32t35-32V42M140 99q46 0 40 30","none",teal,7)+C(178,132,12,blue,ink))+panel(225,14,203,170,"Record and review",R(270,39,112,105,"#d5e8ee",6)+[0,1,2].map(i=>L(284,64+i*27,369,64+i*27,blue,3)).join(""))
});
Object.assign(captions,{dna:"Inspect the paired strands of a simplified DNA model.",eye:"Follow light through the structures of a simplified eye.",ear:"Inspect outer, middle and inner ear structures.",hormone:"Trace a chemical signal from its source to a target cell.",brain:"Examine a simplified brain and spinal connection.",boneRepair:"Compare injury and repair in a simplified bone model; not a diagnostic scan.",clinical:"Consider the patient and the clinician's separate roles.",equipment:"Compare examination equipment and the record used to review observations."});
rules.unshift(["dna",/\bdna\b|chromosom|gene expression|genetic|inheritance|recessive/],["eye",/short-sighted|myopia|cataract|retina|vision|refraction|eye-care/],["ear",/middle ear|hearing loss|hearing test|ear infection|eardrum/],["hormone",/thyroid|hormone|insulin|diabetes|glucose homeostasis|receptor binding/],["brain",/migraine|headache|concussion|cerebellum|epilepsy|brain network/],["boneRepair",/bone.*heal|bone.*repair|fracture.*heal/]);
rules.push(["blood",/anaemia|anemia|ferritin|iron stores|sickle cell/],["vessels",/high blood pressure|hypertension|arterial pressure/],["lungs",/pneumonia|cystic fibrosis|sleep apnoea|sleep apnea/],["digest",/coeliac|celiac|appendicitis|reflux disease/],["urinary",/kidney stones|urinary tract infection/],["skin",/acne|psoriasis/],["immune",/allerg|rheumatoid|autoimmune/],["joint",/scoliosis|sprain|rehabilitation|muscle adaptation/],["research",/biodiversity|evidence supporting|observations or data|screening accuracy|reproducib|randomized|randomised/],["growth",/repeated or changing trend|finding a quantity/]);
const caseVisualKeys={blood:"blood",bloodfield:"blood",bp:"vessels",pulse:"pulse",lung:"lungs",spiro:"airway",kidney:"urinary",reflex:"reflex",mri:"imaging",ultrasound:"imaging",knee:"joint",ortho:"joint",skin:"skin",immune:"immune",bacteria:"microbes",ear:"ear",eye:"eye",digestDiagram:"digest",jointDiagram:"joint"};
export function caseTeachingVisual(m,q,variant=0){const c=m?.c;if(!c||!c.phase)return "";const p=String(q?.prompt||"");if(q?.graph)return "";if(c.progressive){if(/opening before|before examining|interview|consent|kind.*language|next appointment|handover|team/.test(p.toLowerCase()))return teachingVisual(m,{prompt:"",clue:""},variant,"clinical");return ""}const title=String(c.title||"").split(" · ")[0];const specific=visualTopic(m,{prompt:title})||caseVisualKeys[c.visual];if(!specific)return "";return teachingVisual(m,q,variant,specific)}

/* Systemic circulation: one continuous pathway through body tissues, not pulmonary circulation. */
scenes.systemic = () =>
 R(132,9,176,53,"#e8eef2",10)+T(220,24,"HEART",13)+
 R(142,31,76,23,"#d6e7f7",5)+T(180,46,"Right atrium",10)+
 R(222,31,76,23,"#f7d8da",5)+T(260,46,"Left ventricle",10)+
 P("M260 62V76H363V127","none",red,7)+A(363,99,363,126,red)+
 P("M77 127V76H180V62","none",blue,7)+A(180,76,180,63,blue)+
 T(333,91,"Arteries",12)+T(107,91,"Veins",12)+
 R(52,128,336,46,"#e8f1e5",10)+
 P("M363 127V142H299C270 142 265 158 240 158S210 142 185 142S148 158 125 158H77V127","none","#976b9c",5)+
 P("M299 142Q270 165 240 142T185 158T125 142","none",purple,2)+
 A(350,142,313,142,red)+A(112,158,83,158,blue)+
 T(220,139,"Body capillaries",11)+T(220,188,"Exchange of oxygen, nutrients and wastes with body tissues",10);
captions.systemic="Systemic circulation: blood leaves the left ventricle through arteries, exchanges materials at body capillaries, and returns through veins to the right atrium. The separate lung circuit is not shown.";
