/* original artwork, drawn in code */
(function(){
var R=function(n){return Math.round(n*10)/10};
function g(t,x,y,a,s,c){return '<g transform="translate('+R(x)+' '+R(y)+') rotate('+R(a||0)+') scale('+(s||1)+')"'+(c?' class="'+c+'"':'')+'>'+t+'</g>'}
function rose(x,y,r,hue){var p=[['#e7b3cb','#f3cfe0','#d993b4'],['#f6d9e3','#fdeef2','#e8b6c9'],['#c9a7de','#e3d0f0','#a880c4']][hue||0],s='';
 function ring(n,d,rx,ry,f,off){for(var i=0;i<n;i++)s+=g('<ellipse cy="'+-d+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+p[2]+'" stroke-width=".8"/>',0,0,i*360/n+off)}
 ring(7,13,11,10,p[0],0);ring(6,7.5,8.5,8,p[1],26);ring(5,3.5,6,6,p[0],10);s+='<circle r="4.5" fill="'+p[2]+'"/><path d="M-3 0q3-5 6 0-3 3-5 0" fill="none" stroke="#fff5" />';
 return g(s,x,y,0,r/23)}
function leaf(x,y,a,s){return g('<path d="M0 0q14-13 32 0-18 13-32 0z" fill="#9aab8c"/><path d="M2 0h26" stroke="#c9d3bb" fill="none"/>',x,y,a,s)}
function wisteria(x,y,len,c){var s='<path d="M0 0q6 '+len/2+' 0 '+len+'" stroke="#9aab8c" fill="none"/>';for(var i=0;i<len/6;i++){var w=11*(1-i*6/len)+2;s+='<circle cx="'+R(Math.sin(i*2.1)*w)+'" cy="'+(i*6+4)+'" r="'+R(w*.42+1.5)+'" fill="'+(i%2?c:'#d9c2ec')+'"/>'}return g(s,x,y,0,1,'sway')}
function cluster(){var s='';[[10,95,-70],[50,62,20],[85,30,-20],[30,110,40],[105,12,30],[18,40,200]].forEach(function(l){s+=leaf(l[0],l[1],l[2],1.3)});
 s+=wisteria(96,30,120,'#b794d3')+wisteria(68,50,90,'#c9a7de')+wisteria(122,14,70,'#e3aac8');
 s+=rose(22,24,38,0)+rose(68,14,28,1)+rose(14,72,30,2)+rose(58,52,22,1)+rose(104,8,20,0)+rose(12,110,17,1)+rose(44,86,14,0);return s}
function svg(vb,t,extra){return '<svg viewBox="'+vb+'" '+(extra||'')+'>'+t+'</svg>'}
function peacock(){var s='',i,j;
 /* train */
 for(j=0;j<7;j++){var ex=8+j*17,ey=322-Math.abs(j-2)*10;s+='<path d="M92 150Q'+(30+j*8)+' 220 '+ex+' '+ey+'" fill="none" stroke="#b79ac9" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M92 150Q'+(30+j*8)+' 220 '+ex+' '+ey+'" fill="none" stroke="#cfa35c" stroke-width="1.2"/>';
  [1,.76,.53].forEach(function(t,k){var u=1-t,x=u*u*92+2*u*t*(30+j*8)+t*t*ex,y=u*u*150+2*u*t*220+t*t*ey;
   s+=g('<ellipse rx="9" ry="13" fill="#e9c4d8" stroke="#c9993f"/><ellipse cy="1" rx="5.5" ry="8" fill="#9d7fc0"/><circle cy="3" r="3.2" fill="#3f4f86"/>',x,y,(j-2)*-9,1-k*.16)})}
 s+='<path d="M70 118C62 150 80 172 108 170C130 166 134 146 126 130C118 112 122 98 130 86C138 74 136 56 122 54C108 53 104 68 108 80C112 96 100 108 70 118Z" fill="#a98cc9" stroke="#8c6a3a" stroke-width="1.2"/>';
 s+='<path d="M76 130q26-8 44 8-18 30-40 22-10-12-4-30z" fill="#e2bcd8" stroke="#c9993f"/>';
 for(i=0;i<4;i++)s+='<path d="M'+(82+i*7)+' '+(136+i*2)+'q10 10 2 22" fill="none" stroke="#9d6f9f"/>';
 s+='<path d="M134 62l16 5-16 6z" fill="#cfa35c"/><circle cx="124" cy="64" r="2.6" fill="#2d2350"/>';
 [[104,30],[116,24],[129,28]].forEach(function(c){s+='<path d="M120 55L'+c[0]+' '+c[1]+'" stroke="#8c6a3a"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="4.5" fill="#9d7fc0" stroke="#c9993f"/>'});
 s+='<path d="M92 170v22M108 170v22M84 192h16M100 192h16" stroke="#cfa35c" stroke-width="3" fill="none"/>';
 return svg('0 0 160 340',s)}
function ribbon(){var c='#8e4f86',d='#6f3a6a';return svg('0 0 200 240',
 '<g class="tail tl"><path d="M96 62Q70 130 52 214l14-8 10 14Q84 130 108 66Z" fill="'+c+'"/></g><g class="tail tr"><path d="M104 62Q130 130 148 214l-14-8-10 14Q116 130 92 66Z" fill="'+d+'"/></g>'+
 '<g class="bow"><path d="M100 62C60 10 12 26 22 58C30 88 74 82 100 62ZM100 62C140 10 188 26 178 58C170 88 126 82 100 62Z" fill="'+c+'"/><path d="M92 60C66 36 40 40 38 56C42 72 70 70 92 60ZM108 60C134 36 160 40 162 56C158 72 130 70 108 60Z" fill="'+d+'"/><rect x="88" y="50" width="24" height="26" rx="9" fill="'+c+'"/>'+
 '<path d="M100 76v40" stroke="#c9993f" stroke-width="2"/><circle cx="100" cy="124" r="10" fill="#e8c77e"/><path d="M90 132h20l8 22H82z" fill="#c9993f"/>'+[0,1,2,3,4].map(function(i){return '<path d="M'+(84+i*8)+' 154v20" stroke="#8e4f86" stroke-width="2"/><circle cx="'+(84+i*8)+'" cy="177" r="3" fill="#fff3e6"/>'}).join('')+'</g>')}
function dome(x,y,w,f){return '<path d="M'+(x-w)+' '+y+'C'+(x-w*1.3)+' '+(y-w*1.3)+' '+(x-w*.2)+' '+(y-w*1.2)+' '+x+' '+(y-w*1.9)+'C'+(x+w*.2)+' '+(y-w*1.2)+' '+(x+w*1.3)+' '+(y-w*1.3)+' '+(x+w)+' '+y+'Z" fill="'+f+'"/><path d="M'+x+' '+(y-w*1.9)+'v-7" stroke="#c9993f" stroke-width="1.5"/>'}
function charminar(f){var s='<rect x="140" y="348" width="120" height="82" fill="'+f+'"/><path d="M172 430v-38q4-24 28-34 24 10 28 34v38z" fill="#f6c9b8"/>';
 [128,162,238,272].forEach(function(x,i){var t=i==0||i==3?268:300;s+='<rect x="'+(x-9)+'" y="'+t+'" width="18" height="'+(430-t)+'" fill="'+f+'"/>'+[0,34,68].map(function(o){return '<rect x="'+(x-12)+'" y="'+(t+o+14)+'" width="24" height="4" fill="#e6c4d2"/>'}).join('')+dome(x,t,11,f)});
 for(var i=0;i<7;i++)s+='<path d="M'+(147+i*16)+' 348v-9q5-8 10 0v9z" fill="'+f+'"/>';
 return s}
function hero(){var s='<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3aee0"/><stop offset=".42" stop-color="#e7bbd6"/><stop offset=".62" stop-color="#fbd3b8"/><stop offset="1" stop-color="#e9c2d8"/></linearGradient><radialGradient id="su"><stop offset="0" stop-color="#fffbe8"/><stop offset=".3" stop-color="#ffe7b0"/><stop offset="1" stop-color="#ffe7b000"/></radialGradient></defs><rect width="400" height="760" fill="url(#sk)"/><circle class="sun" cx="84" cy="380" r="95" fill="url(#su)"/>';
 for(var i=0;i<34;i++){var x=i*13-10,h=24+((i*37)%44);s+='<rect x="'+x+'" y="'+(430-h)+'" width="15" height="'+h+'" fill="'+(i%2?'#b69ac6':'#a98dbb')+'"/>'+(i%5==2?dome(x+7,430-h,8,'#a98dbb'):'')}
 s+=charminar('#9a78ab');
 for(i=0;i<130;i++){var fx=(i*71)%400,fy=428+((i*29)%70);s+='<circle cx="'+fx+'" cy="'+fy+'" r="'+(5+i%6)+'" fill="'+['#b9a0d4','#d8b6da','#9d90c4','#e9c3d3'][i%4]+'"/>'}
 /* terrace, railing */
 s+='<path d="M0 610h400v150H0z" fill="#efe0ea"/>';for(i=0;i<9;i++)s+='<path d="M'+(200+(i-4)*34)+' 610L'+(200+(i-4)*92)+' 760" stroke="#d9c2d8"/>';
 s+='<rect y="506" width="400" height="14" rx="4" fill="#fbf1ef"/><rect y="598" width="400" height="14" fill="#e8d2de"/>';
 for(i=0;i<17;i++)s+='<path d="M'+(i*25+4)+' 520q-9 30 4 44q-12 16-4 34h12q8-18-4-34q13-14 4-44z" fill="#fbf1ef" stroke="#d9bfd2"/>';
 /* side pavilions */
 [24,376].forEach(function(x){s+='<rect x="'+(x-30)+'" y="300" width="8" height="300" fill="#f7eaea"/><rect x="'+(x+22)+'" y="300" width="8" height="300" fill="#f7eaea"/><rect x="'+(x-36)+'" y="290" width="72" height="14" fill="#fbf1ef"/>'+dome(x,290,28,'#f7eaea')});
 /* bride (seen from behind) */
 var b='<path d="M-26 108C-38 190-76 300-92 352Q0 382 74 350C56 292 34 190 26 108Z" fill="#c8688b"/>';
 for(i=-4;i<5;i++)b+='<path d="M'+i*5+' 118Q'+i*12+' 250 '+i*18+' 356" stroke="#e8b5a0" fill="none" stroke-width="1.5"/>';
 b+='<path d="M-85 330Q0 362 68 330M-90 346Q0 377 73 344" stroke="#e9c36e" stroke-width="5" fill="none" stroke-dasharray="2 4" stroke-linecap="round"/>';
 b+='<path d="M-25 38Q0 30 25 38L22 112Q0 120-22 112Z" fill="#b5507a"/><path d="M-26 42Q-42 90-38 138M26 42Q42 82 48 128" stroke="#dca586" stroke-width="10" fill="none" stroke-linecap="round"/>';
 b+='<path d="M0-16C-34-14-34 40-52 110C-62 160-70 215-66 250Q-30 232-12 250C-2 190 4 190 16 244Q42 226 62 240C56 180 44 120 34 60C28 14 22-14 0-16Z" fill="#f0b7c6" opacity=".93" stroke="#e9c36e" stroke-width="3"/>';
 for(i=0;i<40;i++)b+='<circle cx="'+R(Math.sin(i*5.3)*(14+i*1.1))+'" cy="'+(20+i*5.5)+'" r="1.6" fill="#f6dc98"/>';
 b+='<path d="M-2 30Q8 90 0 165" stroke="#3a2230" stroke-width="12" fill="none" stroke-linecap="round"/>';
 for(i=0;i<13;i++)b+='<circle cx="'+R(Math.sin(i*1.4)*5)+'" cy="'+(36+i*10)+'" r="4.2" fill="#fff6ea"/>';
 /* groom */
 var m='<path d="M-22 205l-3 140h17l8-132 8 132h17l-3-140z" fill="#f3e3d6"/><path d="M-28 344h22v11h-28zM6 344h22l6 11H6z" fill="#b98a4a"/>';
 m+='<path d="M-32 42Q0 26 32 42L36 150L46 254Q0 270-46 254L-36 150Z" fill="#f6e6d8" stroke="#c9993f" stroke-width="2.5"/>';
 for(i=0;i<60;i++)m+='<circle cx="'+R(-30+(i%6)*12+(i%2)*4)+'" cy="'+(55+Math.floor(i/6)*19)+'" r="1.7" fill="#d5a95e"/>';
 m+='<path d="M0 44v214" stroke="#d5a95e"/><path d="M-30 46Q-48 96-44 158M30 46Q46 96 44 160" stroke="#efdccc" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M14 36Q34 110 26 236l20-4Q42 110 30 40z" fill="#d98aa6"/>';
 m+='<rect x="-9" y="20" width="18" height="18" fill="#c99274"/><ellipse cy="6" rx="18" ry="21" fill="#3a2230"/><path d="M-23 2C-28-32 28-34 23 2Q0-8-23 2Z" fill="#cf7696" stroke="#e9c36e" stroke-width="2"/><path d="M-21-8Q0-24 21-12M-17-18Q2-30 18-20" stroke="#e8a9c0" stroke-width="3" fill="none"/><path d="M15-10q26 14 14 68-14-30-18-52z" fill="#cf7696"/>';
 s+=g(b,150,318,0,.82)+g(m,252,322,0,.82)+'<path d="M189 432Q200 452 214 434" stroke="#dca586" stroke-width="8" fill="none" stroke-linecap="round"/>';
 s+=g(cluster(),-6,770,-90,1)+g('<g transform="scale(-1 1)">'+cluster()+'</g>',406,770,90,1);
 return svg('0 0 400 760',s,'preserveAspectRatio="xMidYMax slice"')}
function hoop(date,en){var y=date.y,mo=date.m,first=(new Date(Date.UTC(y,mo,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(y,mo+1,0)).getUTCDate(),
 s='<circle cx="170" cy="180" r="150" fill="#fdf8f4"/><circle cx="170" cy="180" r="150" fill="none" stroke="#c9993f" stroke-width="9"/><circle cx="170" cy="180" r="139" fill="none" stroke="#e8cf96" stroke-width="3"/><rect x="152" y="17" width="36" height="17" rx="4" fill="#c9993f"/><circle cx="170" cy="14" r="7" fill="none" stroke="#c9993f" stroke-width="3"/>';
 function tx(x,y,t,sz,c){s+='<text x="'+x+'" y="'+y+'" font-size="'+sz+'" text-anchor="middle" fill="'+(c||'#6d3566')+'">'+t+'</text>'}
 tx(170,86,(en?['January','February','March','April','May','June','July','August','September','October','November','December']:['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'])[mo]+' '+y,22);
 (en?['Mo','Tu','We','Th','Fr','Sa','Su']:['सो','मं','बु','गु','शु','श','र']).forEach(function(d,i){tx(74+i*32,122,d,13,'#a4709b')});
 for(var d=1;d<=days;d++){var k=first+d-1,x=74+(k%7)*32,yy=150+Math.floor(k/7)*27;if(d===date.d)s+='<path class="heart" d="M'+x+' '+(yy+11)+'C'+(x-30)+' '+(yy-8)+' '+(x-10)+' '+(yy-25)+' '+x+' '+(yy-12)+'C'+(x+10)+' '+(yy-25)+' '+(x+30)+' '+(yy-8)+' '+x+' '+(yy+11)+'Z" fill="#e9a9c0" stroke="#a33c74" stroke-width="2"/>';tx(x,yy,d,14)}
 s+=leaf(20,120,-100,1.2)+leaf(60,285,30,1.3)+rose(38,95,26,0)+rose(24,140,17,2)+rose(68,62,16,1)+leaf(312,300,-140,1.2)+rose(306,292,28,0)+rose(268,320,19,1)+rose(324,252,15,2);
 return svg('0 0 340 350',s)}
window.SCENE={cluster:function(){return svg('0 0 150 165',cluster())},peacock:peacock,ribbon:ribbon,hero:hero,hoop:hoop,
 lotus:function(){var s='';[-70,-45,-20,20,45,70,0].forEach(function(a,i){s+=g('<path d="M0 0C-20-18-14-46 0-60C14-46 20-18 0 0Z" fill="'+(i%2?'#efb9cf':'#e79ab9')+'" stroke="#c9993f"/>',100,62,a,i==6?1.05:.95)});return svg('0 0 200 70',s)}};
})();
