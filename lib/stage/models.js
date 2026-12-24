/* 3D pieces for the portfolio: race car, circuit board, phone, photos, letters, cone.
   The numbers are tuned by eye against the approved design. */
import * as T from 'three';

var GLYPHS={"S":{"w":0.408,"r":[[0,[[0.1704,0.66],[0.1529,0.6581],[0.1342,0.6546],[0.1158,0.6494],[0.0977,0.6419],[0.085,0.6348],[0.0762,0.6288],[0.0698,0.6235],[0.0583,0.6121],[0.0492,0.6004],[0.041,0.5873],[0.0335,0.5712],[0.0277,0.5538],[0.0231,0.5329],[0.0206,0.5112],[0.02,0.4977],[0.0202,0.4765],[0.0225,0.4512],[0.025,0.4375],[0.0281,0.425],[0.0325,0.4119],[0.0371,0.401],[0.0431,0.3896],[0.0492,0.38],[0.0573,0.3688],[0.0652,0.359],[0.0727,0.3506],[0.0862,0.3371],[0.1046,0.3208],[0.2065,0.2421],[0.2179,0.231],[0.2256,0.221],[0.2312,0.211],[0.2348,0.2025],[0.2379,0.1917],[0.2394,0.1831],[0.24,0.1662],[0.2394,0.1575],[0.2375,0.1471],[0.235,0.1398],[0.231,0.1329],[0.2256,0.1273],[0.221,0.1244],[0.2133,0.1215],[0.2054,0.1202],[0.1977,0.1202],[0.1917,0.1212],[0.184,0.1246],[0.1769,0.1308],[0.1731,0.1362],[0.1692,0.145],[0.166,0.1562],[0.1644,0.1665],[0.1635,0.1775],[0.1638,0.2015],[0.1623,0.2056],[0.1598,0.2079],[0.1562,0.209],[0.0308,0.209],[0.0279,0.2083],[0.0244,0.2058],[0.0221,0.2015],[0.0213,0.1979],[0.02,0.1838],[0.0194,0.1683],[0.0196,0.1512],[0.0206,0.1362],[0.0244,0.1125],[0.0279,0.0983],[0.0325,0.085],[0.0406,0.0677],[0.0485,0.055],[0.0552,0.0465],[0.0621,0.039],[0.0719,0.0302],[0.0827,0.0223],[0.0904,0.0175],[0.1025,0.0115],[0.1131,0.0071],[0.1344,0.0008],[0.1498,-0.0023],[0.1679,-0.0046],[0.1923,-0.0058],[0.2152,-0.0056],[0.2367,-0.0042],[0.2552,-0.0017],[0.2762,0.0029],[0.2933,0.0083],[0.3092,0.0152],[0.3233,0.0233],[0.3362,0.0331],[0.3469,0.0438],[0.3575,0.0573],[0.3654,0.0702],[0.3723,0.0846],[0.3785,0.1021],[0.3827,0.119],[0.386,0.1402],[0.3875,0.1592],[0.3879,0.1815],[0.3873,0.199],[0.386,0.2131],[0.3835,0.2294],[0.3817,0.2379],[0.3781,0.2504],[0.3725,0.2654],[0.3671,0.2769],[0.359,0.2906],[0.3529,0.2992],[0.3448,0.3092],[0.3281,0.3265],[0.3092,0.3429],[0.2096,0.4188],[0.1996,0.4269],[0.191,0.435],[0.1846,0.4423],[0.1785,0.4502],[0.1762,0.454],[0.1723,0.4625],[0.1704,0.4683],[0.1685,0.4779],[0.1677,0.4898],[0.1679,0.4988],[0.1698,0.5108],[0.1721,0.5175],[0.1767,0.525],[0.181,0.5292],[0.1879,0.5329],[0.191,0.534],[0.1975,0.535],[0.2052,0.535],[0.2106,0.534],[0.214,0.5327],[0.2196,0.529],[0.2227,0.5256],[0.2256,0.521],[0.2283,0.5148],[0.23,0.5092],[0.2321,0.4979],[0.2329,0.4885],[0.2329,0.4777],[0.2319,0.4669],[0.2321,0.46],[0.2331,0.456],[0.235,0.4531],[0.2371,0.4515],[0.2398,0.4504],[0.3685,0.4502],[0.3723,0.4515],[0.3754,0.4544],[0.3769,0.4571],[0.3783,0.4621],[0.3798,0.4831],[0.3798,0.5033],[0.3785,0.5206],[0.3767,0.5337],[0.3719,0.5542],[0.3679,0.566],[0.3648,0.5735],[0.3592,0.5848],[0.3504,0.5985],[0.3412,0.6098],[0.3294,0.6215],[0.3165,0.6312],[0.3008,0.6402],[0.284,0.6475],[0.271,0.6517],[0.2515,0.6562],[0.2298,0.6594],[0.2119,0.6606],[0.1871,0.6608]]]]},"A":{"w":0.463,"r":[[0,[[0.1452,0.6538],[0.1415,0.6508],[0.1396,0.6475],[0.1362,0.6335],[0.0015,0.0112],[0.0015,0.0075],[0.0025,0.004],[0.005,0.0015],[0.0098,0.0002],[0.1492,0.0002],[0.1538,0.0015],[0.1573,0.0042],[0.1594,0.0088],[0.176,0.1235],[0.1767,0.125],[0.2844,0.1252],[0.2852,0.1246],[0.301,0.0096],[0.3029,0.005],[0.3054,0.0023],[0.3081,0.0008],[0.3113,0.0002],[0.4542,0.0002],[0.4571,0.0008],[0.4592,0.0019],[0.461,0.0044],[0.4617,0.0062],[0.4617,0.0112],[0.3267,0.6369],[0.3238,0.6485],[0.3204,0.6527],[0.3171,0.6544],[0.3142,0.655],[0.15,0.655]]],[1,[[0.2315,0.5173],[0.2323,0.5173],[0.2331,0.5162],[0.2456,0.4119],[0.269,0.2425],[0.2681,0.2419],[0.1944,0.2419],[0.1935,0.2429],[0.214,0.3808],[0.2198,0.4244],[0.2304,0.5154]]]]},"I":{"w":0.216,"r":[[0,[[0.0419,0.6548],[0.039,0.6538],[0.0367,0.6519],[0.0348,0.6485],[0.034,0.6444],[0.034,0.0108],[0.0344,0.0081],[0.0354,0.0052],[0.0381,0.0021],[0.0404,0.0008],[0.0435,0.0002],[0.1737,0.0004],[0.1773,0.0019],[0.1794,0.004],[0.181,0.0073],[0.1817,0.0108],[0.1817,0.6446],[0.181,0.6479],[0.1796,0.651],[0.1779,0.6529],[0.1729,0.655]]]]},"F":{"w":0.389,"r":[[0,[[0.3579,0.655],[0.0431,0.655],[0.0402,0.6544],[0.0375,0.6527],[0.0348,0.6485],[0.034,0.6444],[0.034,0.0108],[0.0354,0.0052],[0.0381,0.0021],[0.0404,0.0008],[0.0435,0.0002],[0.1735,0.0002],[0.1775,0.0017],[0.1798,0.0042],[0.181,0.0071],[0.1817,0.0108],[0.1817,0.2544],[0.1821,0.255],[0.3325,0.2552],[0.3373,0.2569],[0.3404,0.2606],[0.3417,0.2646],[0.3419,0.371],[0.341,0.3767],[0.3394,0.38],[0.3373,0.3821],[0.3321,0.384],[0.1829,0.384],[0.1817,0.3848],[0.1817,0.5233],[0.1827,0.5242],[0.3573,0.5242],[0.3608,0.525],[0.3629,0.5262],[0.3654,0.5296],[0.3667,0.5342],[0.3667,0.645],[0.3656,0.6492],[0.3642,0.6517],[0.3627,0.6531]]]]},"H":{"w":0.48,"r":[[0,[[0.039,0.6535],[0.0356,0.6502],[0.034,0.6442],[0.034,0.0112],[0.0346,0.0075],[0.0358,0.0048],[0.0394,0.0015],[0.0442,0.0002],[0.1717,0.0002],[0.1746,0.0008],[0.1775,0.0023],[0.1794,0.0042],[0.1806,0.0065],[0.1817,0.0108],[0.1817,0.2644],[0.1825,0.2652],[0.2973,0.2652],[0.2981,0.2644],[0.2981,0.0106],[0.2996,0.0054],[0.3029,0.0019],[0.3052,0.0008],[0.3085,0.0002],[0.4356,0.0002],[0.439,0.0008],[0.441,0.0019],[0.4442,0.0052],[0.4454,0.0083],[0.4458,0.0115],[0.4458,0.6438],[0.4444,0.6498],[0.4415,0.6531],[0.439,0.6544],[0.436,0.655],[0.3079,0.655],[0.3046,0.6542],[0.3023,0.6529],[0.2994,0.6494],[0.2981,0.6444],[0.2981,0.3969],[0.2975,0.396],[0.1823,0.396],[0.1817,0.3969],[0.1817,0.6446],[0.1802,0.6498],[0.1773,0.6531],[0.1717,0.655],[0.0438,0.655]]]]},"K":{"w":0.462,"r":[[0,[[0.039,0.6538],[0.036,0.651],[0.0344,0.6473],[0.034,0.6444],[0.034,0.0108],[0.0354,0.0052],[0.0388,0.0017],[0.0435,0.0002],[0.1723,0.0002],[0.1773,0.0019],[0.1794,0.004],[0.181,0.0073],[0.1817,0.0108],[0.1817,0.1908],[0.2142,0.2527],[0.2152,0.2531],[0.2888,0.0119],[0.2906,0.0067],[0.2927,0.0038],[0.296,0.0015],[0.301,0.0002],[0.4535,0.0002],[0.4571,0.0008],[0.4596,0.0021],[0.461,0.0038],[0.4619,0.006],[0.4619,0.0096],[0.4604,0.0148],[0.3229,0.3775],[0.3252,0.3838],[0.4385,0.6383],[0.441,0.6458],[0.4412,0.6492],[0.4402,0.6523],[0.4383,0.654],[0.4348,0.655],[0.2906,0.655],[0.2856,0.6538],[0.2827,0.6515],[0.2294,0.5333],[0.2144,0.4969],[0.2021,0.4612],[0.1819,0.3896],[0.1775,0.3752],[0.1769,0.3744],[0.1762,0.3744],[0.1758,0.375],[0.1798,0.4544],[0.1817,0.5162],[0.1817,0.6446],[0.1806,0.6492],[0.1779,0.6529],[0.1729,0.655],[0.0431,0.655]]]]},"L":{"w":0.361,"r":[[0,[[0.0402,0.6542],[0.0373,0.6523],[0.0356,0.6502],[0.034,0.6442],[0.034,0.0112],[0.035,0.0065],[0.0365,0.004],[0.0383,0.0021],[0.0417,0.0006],[0.0442,0.0002],[0.3406,0.0002],[0.3448,0.0015],[0.3481,0.0048],[0.3498,0.01],[0.3498,0.1212],[0.3483,0.1258],[0.3454,0.1292],[0.3435,0.1302],[0.34,0.131],[0.1827,0.131],[0.1817,0.1319],[0.1817,0.6446],[0.1802,0.6498],[0.1773,0.6531],[0.1717,0.655],[0.0438,0.655]]]]},"G":{"w":0.473,"r":[[0,[[0.1344,0.6412],[0.1175,0.6323],[0.1062,0.6248],[0.0944,0.6154],[0.0796,0.6008],[0.0671,0.585],[0.0602,0.5744],[0.0525,0.5602],[0.0433,0.5387],[0.0358,0.5144],[0.0319,0.496],[0.03,0.4848],[0.0269,0.4562],[0.0258,0.4265],[0.0258,0.2138],[0.0265,0.19],[0.0288,0.1623],[0.0319,0.141],[0.0342,0.1296],[0.0398,0.1085],[0.0444,0.0952],[0.05,0.0819],[0.0596,0.064],[0.0696,0.0496],[0.0777,0.0402],[0.0844,0.0335],[0.0935,0.0256],[0.1083,0.0154],[0.1227,0.0079],[0.1388,0.0019],[0.1521,-0.0017],[0.1662,-0.0042],[0.1785,-0.0054],[0.1873,-0.0058],[0.2058,-0.0056],[0.2173,-0.0046],[0.2277,-0.0029],[0.2388,-0.0002],[0.2537,0.0054],[0.264,0.0108],[0.2725,0.0169],[0.2844,0.0275],[0.291,0.0346],[0.3031,0.0504],[0.3104,0.0625],[0.3162,0.0744],[0.3173,0.0752],[0.3185,0.075],[0.3192,0.0742],[0.32,0.0444],[0.3231,0.0162],[0.324,0.0119],[0.3256,0.0071],[0.3271,0.0046],[0.3302,0.0017],[0.3348,0.0002],[0.436,0.0002],[0.44,0.001],[0.4427,0.0027],[0.4444,0.0048],[0.4452,0.0071],[0.4454,0.0108],[0.4429,0.0269],[0.441,0.0438],[0.4379,0.0919],[0.4369,0.1329],[0.4369,0.336],[0.436,0.3423],[0.4346,0.3452],[0.4323,0.3475],[0.4296,0.3488],[0.4262,0.3492],[0.2381,0.3492],[0.2342,0.3483],[0.2308,0.346],[0.2294,0.3438],[0.2281,0.3392],[0.2281,0.2577],[0.2288,0.2546],[0.2302,0.2515],[0.2329,0.2488],[0.2377,0.2473],[0.2912,0.2473],[0.2919,0.2467],[0.2919,0.204],[0.29,0.1856],[0.2862,0.1696],[0.2835,0.1621],[0.2802,0.155],[0.2735,0.145],[0.2675,0.1388],[0.2635,0.1356],[0.2583,0.1325],[0.2483,0.1288],[0.2402,0.1273],[0.2323,0.1269],[0.2223,0.1275],[0.2104,0.13],[0.2052,0.1321],[0.1992,0.1354],[0.194,0.1396],[0.1896,0.1444],[0.1862,0.1496],[0.1835,0.1552],[0.1806,0.1635],[0.1767,0.1823],[0.1754,0.1925],[0.1742,0.2106],[0.1737,0.2279],[0.1737,0.426],[0.1742,0.4421],[0.1758,0.4621],[0.1794,0.4819],[0.1846,0.4973],[0.1877,0.5035],[0.1915,0.5092],[0.1967,0.515],[0.2013,0.5188],[0.2056,0.5215],[0.2142,0.5252],[0.2258,0.5277],[0.2375,0.5283],[0.2502,0.5271],[0.2602,0.524],[0.2679,0.5198],[0.2719,0.5167],[0.2771,0.511],[0.2812,0.5046],[0.2856,0.4946],[0.2875,0.4881],[0.29,0.4731],[0.2906,0.464],[0.2902,0.4381],[0.2908,0.4358],[0.2923,0.4333],[0.2956,0.4308],[0.2981,0.4302],[0.4275,0.4302],[0.4317,0.4319],[0.4331,0.4333],[0.435,0.4365],[0.4367,0.4421],[0.4373,0.4519],[0.4373,0.4746],[0.4367,0.4858],[0.4348,0.5027],[0.4306,0.5242],[0.4248,0.5435],[0.4179,0.5602],[0.4079,0.5785],[0.3973,0.5935],[0.3875,0.6048],[0.3758,0.6162],[0.3604,0.6281],[0.3458,0.6369],[0.3279,0.6452],[0.306,0.6525],[0.2873,0.6567],[0.2617,0.66],[0.244,0.6608],[0.2283,0.6608],[0.2104,0.66],[0.1881,0.6573],[0.1683,0.6531],[0.1504,0.6477]]]]},"R":{"w":0.452,"r":[[0,[[0.039,0.6538],[0.036,0.651],[0.0344,0.6473],[0.034,0.6444],[0.034,0.0108],[0.0354,0.0052],[0.0388,0.0017],[0.0435,0.0002],[0.1723,0.0002],[0.1773,0.0019],[0.1794,0.004],[0.181,0.0073],[0.1817,0.0108],[0.1817,0.2465],[0.1823,0.2473],[0.2013,0.2473],[0.2023,0.2462],[0.2825,0.0119],[0.2844,0.0071],[0.286,0.0046],[0.2892,0.0021],[0.2956,0.0002],[0.4367,0.0002],[0.4408,0.0015],[0.4433,0.0042],[0.4442,0.0067],[0.4442,0.0108],[0.4427,0.0169],[0.3392,0.2731],[0.3398,0.275],[0.3508,0.2815],[0.3592,0.2875],[0.3658,0.2931],[0.3744,0.3017],[0.3804,0.309],[0.3879,0.3198],[0.3958,0.3346],[0.4027,0.3515],[0.4079,0.3696],[0.4123,0.3912],[0.4154,0.4177],[0.4167,0.4412],[0.4167,0.469],[0.416,0.4815],[0.4142,0.5008],[0.4098,0.526],[0.4048,0.5444],[0.3975,0.5635],[0.389,0.5798],[0.3838,0.5879],[0.3731,0.601],[0.3598,0.6138],[0.3462,0.6235],[0.3346,0.6302],[0.3171,0.6381],[0.3027,0.6431],[0.281,0.6485],[0.2698,0.6506],[0.2504,0.6531],[0.2354,0.6544],[0.2194,0.655],[0.0431,0.655]]],[1,[[0.1827,0.5242],[0.2102,0.5242],[0.2215,0.5233],[0.2302,0.5215],[0.2358,0.5196],[0.2417,0.5167],[0.25,0.5104],[0.255,0.5048],[0.2581,0.5002],[0.2612,0.4942],[0.2654,0.4823],[0.2675,0.4719],[0.2688,0.4602],[0.269,0.441],[0.2671,0.4206],[0.2638,0.4065],[0.2612,0.3998],[0.2581,0.3935],[0.2512,0.384],[0.2467,0.3798],[0.2423,0.3767],[0.2352,0.3731],[0.2296,0.3713],[0.2242,0.37],[0.214,0.369],[0.1823,0.369],[0.1817,0.3696],[0.1817,0.5233]]]]}};
var INK='#15121B',ORANGE='#F0692F',VIOLET='#4B3CC4',SKY='#53B7E8',LILAC='#B892EA';
export function buildModels(opt){
  var o=opt;
  var V=function(x,y,z){return new T.Vector3(x,y,z);};
  function std(c,r,m,x){return new T.MeshStandardMaterial(Object.assign({color:c,roughness:r==null?.5:r,metalness:m||0},x||{}));}
  var mt={
    frame:std('#1B1820',.34,.35),tyre:std('#1D1B20',.86),rim:std('#E4E7EC',.26,.92),steel:std('#C9CDD4',.32,.85),dark:std('#26232B',.6),
    spring:std('#E3262E',.4,.1),key:std('#E3262E',.38),white:std('#FFFDF6',.5),paper:std('#FFFDF8',.7),seat:std('#2A2731',.8),
    amber:std('#FF9A1F',.25,0,{emissive:'#FF7A00',emissiveIntensity:.9}),blue:std('#2F5BFF',.22,0,{emissive:'#1C3CFF',emissiveIntensity:.9}),
    pcb:std('#1F2F86',.42,.05),gold:std('#F2C14E',.3,.8),chip:std('#1A1920',.35),led:std('#FF3B30',.4,0,{emissive:'#FF2A20',emissiveIntensity:1.4}),
    letter:std(o.letter||'#FBF3E2',.7,0,{envMapIntensity:.55}),cone:std('#FF4B1F',.5),glass:std('#2B5BFF',.3)
  };
  function mesh(g,m){var k=new T.Mesh(g,m);k.castShadow=k.receiveShadow=true;return k;}
  function grp(){var g=new T.Group();for(var i=0;i<arguments.length;i++)g.add(arguments[i]);return g;}
  function tube(a,b,r,m){var d=b.clone().sub(a),k=mesh(new T.CapsuleGeometry(r,d.length(),3,10),m);k.position.copy(a).addScaledVector(d,.5);k.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());return k;}
  function rshape(w,h,r){var s=new T.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2-.001,h/2-.001);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);var p=s.getPoints(8);if(p[0].distanceTo(p[p.length-1])<1e-6)p.pop();return new T.Shape(p.filter(function(q,i){return !i||q.distanceTo(p[i-1])>1e-6;}));}
  function slab(shape,d,b,m,seg,cs){var g=new T.ExtrudeGeometry(shape,{depth:Math.max(.001,d-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg||3,curveSegments:cs||8});g.translate(0,0,-Math.max(.001,d-2*b)/2);return mesh(g,m);}
  function box(w,h,d,r,m){return slab(rshape(w,h,r||.03),d,Math.min(r||.03,d/2-.002,.05),m);}
  function cyl(r,h,m,r2,n){return mesh(new T.CylinderGeometry(r2==null?r:r2,r,h,n||40),m);}
  function at(k,x,y,z,rx,ry,rz){k.position.set(x,y,z);k.rotation.set(rx||0,ry||0,rz||0);return k;}
  function canvas(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;}

  /* ---------- paintwork: outlined arrow shards ---------- */
  function shards(g,W,H,list){
    g.fillStyle=INK;g.fillRect(0,0,W,H);g.lineJoin='miter';g.miterLimit=6;
    list.forEach(function(s){g.beginPath();s[1].forEach(function(p,i){g[i?'lineTo':'moveTo'](p[0]*W,p[1]*H);});g.closePath();g.fillStyle=s[0];g.fill();g.lineWidth=s[2]||W*.012;g.strokeStyle=INK;g.stroke();});
    g.fillStyle=INK;var r=7;for(var i=0;i<46;i++){r=(r*16807)%2147483647;var x=r%W;r=(r*16807)%2147483647;var y=r%H;g.beginPath();g.arc(x,y,1.5+(r%5),0,7);g.fill();}
  }
  function arrow(c,x,w,t,top,bot,mid){return [c,[[x,top],[x+t,top],[x+t+w,mid],[x+t,bot],[x,bot],[x+w,mid]]];}
  var side=canvas(2048,1024,function(g,W,H){shards(g,W,H,[
    [VIOLET,[[0,0],[.30,0],[.46,.5],[.30,1],[0,1]]],[ORANGE,[[0,.10],[.17,.02],[.10,.5],[.20,.98],[0,.9]]],[SKY,[[.03,.36],[.22,.5],[.03,.64]]],
    arrow(ORANGE,.24,.20,.13,0,1,.5),arrow(SKY,.40,.20,.06,.04,.96,.5),arrow(VIOLET,.50,.20,.12,0,1,.5),
    [LILAC,[[.56,.30],[.70,.46],[.55,.42]]],arrow(ORANGE,.68,.17,.10,0,1,.5),arrow(SKY,.81,.15,.05,.06,.94,.5),[VIOLET,[[.88,0],[1,0],[1,1],[.88,1],[1,.5]]],[ORANGE,[[.93,.3],[1,.18],[1,.42]]]
  ]);});
  var cowl=canvas(1024,1024,function(g,W,H){shards(g,W,H,[
    [ORANGE,[[0,1],[.30,.10],[.46,.10],[.20,1]]],[VIOLET,[[.24,1],[.50,.06],[.66,.06],[.52,1]]],[SKY,[[.56,1],[.70,.10],[.80,.30],[.72,1]]],[ORANGE,[[.76,1],[.84,.36],[1,.62],[1,1]]],
    [LILAC,[[.36,.62],[.46,.36],[.44,.72]]],[SKY,[[.06,.96],[.20,.56],[.16,.98]]],[VIOLET,[[.86,.92],[.92,.62],[1,.76],[1,.96]]]
  ]);});
  var nose=canvas(1024,1024,function(g,W,H){shards(g,W,H,[
    [ORANGE,[[.5,1],[.10,.30],[.10,0],[.5,.62],[.90,0],[.90,.30]]],[VIOLET,[[0,0],[.12,0],[.42,.62],[.34,.92],[0,.36]]],[VIOLET,[[1,0],[.88,0],[.58,.62],[.66,.92],[1,.36]]],
    [SKY,[[0,.50],[.28,1],[0,1]]],[SKY,[[1,.50],[.72,1],[1,1]]],[LILAC,[[.5,.40],[.40,.14],[.60,.14]]]
  ]);});
  function paint(tex,rx,ry,ox,oy,flip){var t=tex.clone();t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.repeat.set(flip?-rx:rx,ry);t.offset.set(ox,oy);t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.38,metalness:.04});}
  function number(w,h){var t=canvas(768,384,function(g,W,H){g.clearRect(0,0,W,H);g.font='900 390px '+opt.fonts.big;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=34;g.strokeStyle=INK;g.strokeText('A10',W/2,H/2+18);g.fillStyle='#FFFDF6';g.fillText('A10',W/2,H/2+18);});
    var k=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));k.receiveShadow=true;return k;}

  /* photo pixels to units */
  function P(px,py,z){return V((px-470)/300,(845-py)/300,z);}
  function pair(a,b,za,zb,r,g,m){g.add(tube(P(a[0],a[1],za),P(b[0],b[1],zb),r,m),tube(P(a[0],a[1],-za),P(b[0],b[1],-zb),r,m));}
  function plate(pts,g,mat,label){
    [1,-1].forEach(function(s){var q=pts.map(function(p){return P(p[0],p[1],s*p[2]);});
      var n=q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).normalize();if(n.z*s<0)n.negate();
      var c=V(0,0,0);q.forEach(function(p){c.add(p);});c.multiplyScalar(1/q.length);
      var x=V(s,0,0).addScaledVector(n,-n.x*s).normalize(),y=n.clone().cross(x).normalize();
      var sh=new T.Shape(q.map(function(p){var d=p.clone().sub(c);return new T.Vector2(d.dot(x)*.97,d.dot(y)*.97);}));
      if(T.ShapeUtils.area(sh.getPoints())<0){sh=new T.Shape(sh.getPoints().reverse());}
      var k=slab(sh,.035,.012,s>0?mat:(mat.userData.mirror||mat));
      var holder=new T.Group();holder.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,n));holder.position.copy(c).addScaledVector(n,.045);holder.add(k);
      if(label){var l=number(label[0],label[0]/2);l.position.set(label[1]*s,label[2],.022);l.rotation.z=(label[3]||0)*s;holder.add(l);}
      g.add(holder);});}
  function mirrored(tex,rx,ry,ox,oy){var a=paint(tex,rx,ry,ox,oy);a.userData.mirror=paint(tex,rx,ry,1-ox,oy,true);return a;}
  function spring(a,b,r,g){var d=b.clone().sub(a),len=d.length(),pts=[];for(var i=0;i<=150;i++){var t=i/150,an=t*Math.PI*2*8;pts.push(V(Math.cos(an)*r,(t-.5)*len*.62,Math.sin(an)*r));}
    var q=grp(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),130,.016,6),mt.spring),at(cyl(.022,len,mt.steel),0,0,0),at(cyl(.044,len*.3,mt.dark),0,len*.33,0));q.position.copy(a).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());g.add(q);}
  function wheel(side){var g=new T.Group(),R=.447,w=.17,p=[];
    [[.25,-w*.86],[.30,-w],[.37,-w*1.02],[.415,-w*.86],[.432,-w*.45],[.436,0],[.432,w*.45],[.415,w*.86],[.37,w*1.02],[.30,w],[.25,w*.86]].forEach(function(q){p.push(new T.Vector2(q[0],q[1]));});
    g.add(mesh(new T.LatheGeometry(new T.SplineCurve(p).getPoints(26),48),mt.tyre));
    var kg=slab(rshape(.105,.062,.012),.05,.01,mt.tyre,1,1).geometry,n=20,im=new T.InstancedMesh(kg,mt.tyre,n*4),mx=new T.Matrix4(),c=0;
    for(var r=0;r<4;r++)for(var i=0;i<n;i++){var a=(i+(r%2)*.5)/n*Math.PI*2,y=[-.125,-.045,.045,.125][r],rr=(r===0||r===3)?R-.028:R-.008;
      im.setMatrixAt(c++,mx.copy(new T.Matrix4().makeRotationY(-a)).multiply(new T.Matrix4().makeTranslation(rr,y,0)).multiply(new T.Matrix4().makeRotationY(Math.PI/2)).multiply(new T.Matrix4().makeRotationZ(((r===0||r===3)?1.25:.5)*(r%2?1:-1))));}
    im.castShadow=im.receiveShadow=true;g.add(im);
    g.add(mesh(new T.LatheGeometry([new T.Vector2(.262,-.13),new T.Vector2(.262,.13),new T.Vector2(.236,.135),new T.Vector2(.226,.10),new T.Vector2(.21,.04),new T.Vector2(.21,-.13)],48),mt.rim));
    var ds=new T.Shape();ds.absarc(0,0,.222,0,Math.PI*2);for(i=0;i<8;i++){var h=new T.Path(),aa=i/8*Math.PI*2;h.absellipse(Math.cos(aa)*.142,Math.sin(aa)*.142,.034,.027,0,Math.PI*2,true,aa);ds.holes.push(h);}
    var disc=slab(ds,.035,.008,mt.rim);disc.rotation.x=-Math.PI/2;disc.position.y=.045;g.add(disc,at(cyl(.07,.10,mt.dark,.052),0,.09,0),at(cyl(.095,.2,mt.dark),0,-.06,0));
    for(i=0;i<5;i++){var b=i/5*Math.PI*2;g.add(at(cyl(.011,.03,mt.dark,null,10),Math.cos(b)*.09,.072,Math.sin(b)*.09));}
    var out=grp(g);g.rotation.x=side*Math.PI/2;out.userData.spin=g;return out;}

  /* ---------- car ---------- */
  function car(){
    var car=new T.Group(),bodyG=new T.Group(),parts=[];car.add(bodyG);function part(name,g,x,y,z){(name==='wheel'?car:bodyG).add(g);parts.push({name:name,obj:g,out:V(x,y,z),home:g.position.clone()});return g;}
    var W=[];[[141,.78],[141,-.78],[797,.78],[797,-.78]].forEach(function(q){var hub=new T.Group(),w=wheel(q[1]>0?1:-1);hub.add(w);hub.position.copy(P(q[0],711,q[1]));hub.userData.spin=w.userData.spin;hub.userData.side=q[1]>0?1:-1;W.push(hub);part('wheel',hub,q[0]<400?-.6:.6,0,q[1]>0?.9:-.9);});
    var cage=new T.Group(),r=.032,F=mt.frame;
    pair([307,95],[640,95],.40,.38,r,cage,F);pair([307,95],[376,506],.40,.52,r,cage,F);pair([376,506],[376,684],.52,.48,r,cage,F);pair([640,95],[841,474],.38,.42,r,cage,F);
    pair([307,95],[112,374],.40,.42,r,cage,F);pair([112,374],[105,520],.42,.44,r,cage,F);pair([105,520],[376,506],.44,.52,r,cage,F);pair([376,506],[841,474],.52,.42,r,cage,F);
    pair([376,684],[850,676],.48,.38,r,cage,F);pair([105,520],[150,650],.44,.42,r,cage,F);pair([150,650],[376,684],.42,.48,r,cage,F);pair([841,474],[850,676],.42,.38,r,cage,F);
    pair([112,374],[376,506],.42,.52,.022,cage,F);pair([700,210],[600,492],.39,.47,.024,cage,F);
    [[307,95,.40],[640,95,.38],[112,374,.42],[105,520,.44],[376,506,.52],[376,684,.48],[841,474,.42],[850,676,.38],[150,650,.42]].forEach(function(q){cage.add(tube(P(q[0],q[1],q[2]),P(q[0],q[1],-q[2]),r,F));});
    cage.add(tube(P(307,95,.40),P(640,95,-.38),.020,F),tube(P(376,506,.5),P(376,684,-.48),.020,F),tube(P(318,110,.40),P(372,480,-.50),.026,mt.spring));
    cage.add(at(box(.10,.08,.12,.02,mt.dark),P(640,120,0).x,P(640,122,0).y,0),at(cyl(.03,.05,mt.dark),P(640,120,0).x+.07,P(640,122,0).y,0,0,0,Math.PI/2));
    part('frame',cage,0,1.28,0);
    var skin=new T.Group();
    plate([[318,112,.41],[122,372,.44],[366,496,.53]],skin,mirrored(cowl,.62,.62,.5,.45));
    plate([[388,520,.53],[838,488,.43],[846,668,.39],[388,676,.49]],skin,mirrored(side,.62,1.55,.5,.5));
    plate([[116,392,.44],[112,512,.45],[362,504,.53]],skin,mirrored(cowl,.9,.9,.3,.3),[.40,-.16,.0,-.10]);
    plate([[740,330,.405],[838,474,.43],[690,482,.46]],skin,mirrored(cowl,.9,.9,.62,.5));
    part('skin',skin,0,.18,0);
    var ns=new T.Group(),prof=new T.Shape();prof.moveTo(1.24,.58);prof.lineTo(1.70,.64);prof.quadraticCurveTo(1.76,.66,1.76,.74);prof.lineTo(1.74,1.16);prof.quadraticCurveTo(1.72,1.30,1.58,1.33);prof.lineTo(1.24,1.42);prof.lineTo(1.24,.58);
    var body=slab(prof,.74,.035,paint(side,.9,1.15,.28,-.62),6);ns.add(body);
    var hood=new T.Mesh(new T.PlaneGeometry(.62,.36),paint(nose,1,1,0,0));hood.position.set(1.415,1.385,0);hood.rotation.set(-Math.PI/2,0,0);hood.rotation.order='ZYX';hood.rotation.set(-Math.PI/2,0,-.255);hood.scale.set(.52,1.9,1);hood.receiveShadow=true;
    var front=new T.Mesh(new T.PlaneGeometry(.66,.46),paint(nose,1,1,0,0));front.position.set(1.763,.93,0);front.rotation.y=Math.PI/2;front.rotation.x=0;front.receiveShadow=true;
    var plateNo=number(.46,.23);plateNo.position.set(1.768,.90,0);plateNo.rotation.y=Math.PI/2;
    ns.add(hood,front,plateNo,tube(V(1.80,1.22,.40),V(1.80,1.22,-.40),.022,F),at(box(.05,.13,.22,.015,mt.dark),1.78,.66,0));part('nose',ns,1.05,.1,0);
    var seat=new T.Group();seat.add(at(box(.46,.13,.44,.06,mt.seat),.10,.72,0,0,0,.08),at(box(.13,.78,.44,.06,mt.seat),-.18,1.10,0,0,0,.16),at(box(.12,.20,.26,.05,mt.seat),-.27,1.57,0,0,0,.16));
    [-.12,.12].forEach(function(z){seat.add(at(box(.012,.62,.05,.005,mt.spring),-.095,1.12,z,0,0,.16));});part('seat',seat,0,.62,0);
    var steer=new T.Group();steer.add(mesh(new T.TorusGeometry(.155,.02,14,48),mt.dark),at(box(.27,.035,.03,.012,mt.steel),0,0,0),at(cyl(.04,.05,mt.key),0,0,0,Math.PI/2),tube(V(0,0,-.03),V(0,0,-.42),.018,mt.steel));steer.position.set(.62,1.17,0);steer.rotation.set(0,-Math.PI/2,0);steer.rotateX(.42);part('steering wheel',steer,.35,.85,0);
    var arms=new T.Group();[[141,.40],[797,.38]].forEach(function(q,i){[1,-1].forEach(function(s){var h=P(q[0],711,s*.66);
      arms.add(tube(P(q[0]-70,672,s*q[1]),h.clone().add(V(0,-.07,0)),.020,F),tube(P(q[0]+70,672,s*q[1]),h.clone().add(V(0,-.07,0)),.020,F),tube(P(q[0]-55,590,s*q[1]),h.clone().add(V(0,.09,0)),.017,F),tube(P(q[0]+55,590,s*q[1]),h.clone().add(V(0,.09,0)),.017,F),at(cyl(.055,.20,mt.steel),h.x,h.y,h.z,Math.PI/2));
      spring(h.clone().add(V(0,.05,-s*.04)),P(q[0]+(i?6:60),470,s*(q[1]+.02)),.058,arms);});});part('suspension',arms,0,-.02,0);
    function ctl(){var g=new T.Group();g.add(box(.36,.14,.28,.03,mt.key),at(box(.20,.02,.14,.01,mt.white),0,.077,0));for(var i=0;i<4;i++)g.add(at(cyl(.022,.05,mt.steel,null,16),-.12+i*.08,0,.155,Math.PI/2));return g;}
    var c1=ctl(),c2=ctl(),c3=ctl();c1.position.set(-.85,.92,0);c2.position.set(.52,.70,0);c3.position.set(1.0,.88,0);part('Throttle',c1,-.70,.98,1.5);part('Brakes',c2,-.57,.85,2.0);part('Steering',c3,.55,1.02,1.3);
    var motor=new T.Group();motor.add(at(cyl(.17,.40,mt.steel),0,0,0,Math.PI/2));for(var i=0;i<9;i++)motor.add(at(cyl(.186,.014,mt.dark),0,0,-.16+i*.04,Math.PI/2));motor.add(at(cyl(.07,.52,mt.dark),0,0,0,Math.PI/2));motor.position.set(-.92,.55,0);part('motor',motor,-1.05,.05,0);
    var cpu=new T.Group();cpu.add(box(.34,.16,.30,.02,mt.dark),at(cyl(.09,.012,mt.chip),0,.085,0));for(i=0;i<6;i++)cpu.add(at(box(.30,.02,.008,.003,mt.steel),0,.084,-.12+i*.048));cpu.position.set(-.55,1.0,0);part('Main computer',cpu,-.35,2.35,.2);
    var bar=new T.Group();bar.add(box(.13,.05,.62,.015,mt.dark),at(box(.02,.20,.62,.01,mt.dark),-.055,.11,0,0,0,.1),at(box(.10,.13,.18,.03,mt.amber),.01,.10,.16),at(box(.10,.13,.18,.03,mt.blue),.01,.10,-.16));bar.position.copy(P(330,82,0));part('lights',bar,0,1.42,0);
    car.userData={body:bodyG,parts:parts,wheels:W,steer:steer,skin:skin,front:[W[2],W[3]],nose:1.8,tail:-1.55};return car;}

  /* ---------- letters standing on the floor, height 1, returns {group,width} ---------- */
  function letters(word,depth,gap,m){var g=new T.Group(),x=0,k=1/.655,list=[];word.split('').forEach(function(ch){var q=GLYPHS[ch],shape=null;q.r.forEach(function(r){var pts=r[1].map(function(p){return new T.Vector2(p[0]*k,p[1]*k);});if(!r[0]||!shape){if(T.ShapeUtils.area(pts)<0)pts.reverse();shape=new T.Shape(pts);}else{if(T.ShapeUtils.area(pts)>0)pts.reverse();shape.holes.push(new T.Path(pts));}});
      var gm=new T.ExtrudeGeometry(shape,{depth:depth,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelOffset:-.012,bevelSegments:4});gm.computeBoundingBox();var b=gm.boundingBox,w=b.max.x-b.min.x;gm.translate(-b.min.x-w/2,-Math.min(0,b.min.y),-depth/2);
      var one=mesh(gm,m||mt.letter);one.position.x=x+w/2;one.userData={w:w};x+=w+gap;g.add(one);list.push(one);});x-=gap;list.forEach(function(l){l.position.x-=x/2;l.userData.home=l.position.clone();});return {group:g,width:x,list:list};}


  /* ---------- CAN Firewall: white controller board between two blue network modules ---------- */
  function label(text,w,h,bg,fg,size){var t=canvas(512,Math.round(512*h/w),function(g,W,H){if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H);}g.fillStyle=fg;g.font='700 '+(size||90)+'px '+opt.fonts.text;g.textAlign='center';g.textBaseline='middle';text.split('|').forEach(function(l,i,a){g.fillText(l,W/2,H/2+(i-(a.length-1)/2)*(size||90)*1.05);});});
    return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,transparent:!bg,roughness:.5}));}
  function pins(n,gap,m,vert){var g=new T.BoxGeometry(.03,.03,.17),im=new T.InstancedMesh(g,m,n),q=new T.Matrix4();for(var i=0;i<n;i++){var u=(i-(n-1)/2)*gap;q.makeTranslation(vert?0:u,vert?u:0,0);im.setMatrixAt(i,q);}im.castShadow=true;return im;}
  function board(){
    var root=new T.Group(),parts=[];function part(name,g,x,y,z,ox,oy,oz){g.position.set(x,y,z);root.add(g);parts.push({name:name,obj:g,home:V(x,y,z),out:V(ox,oy,oz)});return g;}
    var pcb=std('#F7F8FA',.45),hdr=std('#1C1A22',.55),blue=std('#1F6FE0',.4),green=std('#1FA463',.5);
    var main=new T.Group();main.add(box(1.62,2.05,.07,.07,pcb));
    [-.72,.72].forEach(function(x){main.add(at(box(.15,1.5,.17,.012,hdr),x,-.16,.11),at(pins(18,.078,mt.gold,true),x,-.16,.22));});
    [-.50,.50].forEach(function(x){main.add(at(box(.085,1.05,.15,.01,hdr),x,-.22,.10));});
    main.add(at(box(.32,.24,.14,.02,mt.steel),0,1.0,.10),at(box(.30,.30,.05,.02,mt.chip),.02,.62,.06),at(cyl(.07,.06,std('#2F5BFF',.35),null,24),-.36,.62,.08,Math.PI/2),at(cyl(.07,.06,mt.dark,null,24),.40,.62,.08,Math.PI/2));
    var name=label('CAN Firewall',.86,.15,null,'#15121B',74);name.position.set(0,-.88,.037);main.add(name);
    [[-.2,.36],[.0,.36],[.2,.36]].forEach(function(q){main.add(at(box(.06,.035,.03,.005,mt.steel),q[0],q[1],.045));});
    part('board',main,0,0,0,0,0,0);
    var chip=new T.Group();chip.add(box(.56,.56,.09,.02,mt.chip));var mark=label('STM32|F446RE',.46,.30,null,'#E9E6F2',96);mark.position.set(0,0,.047);chip.add(mark,at(cyl(.022,.006,mt.steel,null,16),-.2,.2,.047,Math.PI/2));
    [0,1,2,3].forEach(function(k){var p=pins(12,.041,mt.steel,k%2===1),a=k*Math.PI/2;p.scale.set(k%2?2.6:.6,k%2?.6:2.6,.35);p.position.set(Math.cos(a+Math.PI/2)*(k%2?.30:0),Math.sin(a+Math.PI/2)*(k%2?0:.30),-.02);chip.add(p);});
    part('chip',chip,0,-.18,.09,0,0,.12);
    var plates=[];[['Rule check','#F0692F',.80,.95],['Pattern check, off by default','#B892EA',.34,1.62]].forEach(function(d){var k=box(.86,.86,.05,.02,std(d[1],.25,0,{transparent:true,opacity:d[2]}));k.castShadow=d[2]>.5;part(d[0],k,0,-.18,.2,0,0,d[3]-.2);plates.push(k);});
    function mod(){var g=new T.Group();g.add(box(.78,.92,.06,.04,blue),at(box(.30,.20,.10,.012,mt.chip),0,.05,.075),at(box(.42,.20,.20,.02,green),0,-.32,.12));[-.1,.1].forEach(function(x){g.add(at(cyl(.045,.03,mt.steel,null,20),x,-.32,.225,Math.PI/2));});g.add(at(pins(4,.10,mt.gold),0,.40,.08));return g;}
    part('Unknown messages',mod(),-1.85,-.18,0,0,0,0);part('Engine and brakes',mod(),1.85,-.18,0,0,0,0);
    var wires=new T.Group();['#F0692F','#FFC21A','#FFFDF6','#15121B'].forEach(function(c,i){var m=std(c,.5);[-1,1].forEach(function(s){var a=V(s*1.70+s*(i*.1-.15)*0+(i-1.5)*.1*1,.24,.13),b=V(s*.72,.30-i*.16,.26);wires.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([a,V(a.x-s*.05,a.y+.30,.34),V((a.x+b.x)/2,.72-i*.07,.55),V(b.x+s*.06,b.y+.10,.45),b]),40,.024,8),m));});});
    root.add(wires);
    var N=14,pk=[];for(var i=0;i<N;i++){var bad=(i%3===1);var k=slab(rshape(.23,.15,.055),.11,.02,bad?std('#FF4B2B',.35):std('#FFFDF6',.35),2,5);k.userData={bad:bad,off:i/N};root.add(k);pk.push(k);}
    root.userData={parts:parts,packets:pk,wires:wires,chip:chip,plates:plates};return root;}

  /* ---------- FiberOpticCalc: phone, its screens and coloured fibres ---------- */
  function phone(tex){
    var root=new T.Group(),parts=[],black=std('#17151C',.32,.3);
    var body=new T.Group();body.add(box(1.10,2.24,.12,.15,black),at(box(.02,.24,.05,.008,black),.556,.38,0));root.add(body);
    function face(t,frame){var g=new T.ShapeGeometry(rshape(1.0,2.13,.12),12),uv=g.attributes.uv,p=g.attributes.position;for(var i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/1.0+.5,p.getY(i)/2.13+.5);
      var q=new T.Group();if(frame)q.add(at(slab(rshape(1.04,2.17,.13),.03,.008,mt.white),0,0,-.017));var k=new T.Mesh(g,new T.MeshBasicMaterial({map:t}));q.add(k);return q;}
    [['Loss tables',tex[3],-1.32,.02,-.18],['Colour code',tex[2],-.66,.01,.02],['Signal strength',tex[1],.0,0,.22],['Plan on a map',tex[0],.66,0,.44]].forEach(function(d,i){
      var f=face(d[1],i<3);f.position.set(0,0,i===3?.066:.063-i*0-.004*(3-i));root.add(f);parts.push({name:d[0],obj:f,home:f.position.clone(),out:V(d[2]*1.42+.52,d[3],d[4]+.55),turn:-.30});});
    var fib=new T.Group(),curves=[];['#2F6FEB','#F0692F','#17A05A','#8A5A33','#FFFDF6','#E3262E'].forEach(function(c,i){var z=(i-2.5)*.16;
      var cu=new T.CatmullRomCurve3([V(5.2,-1.10,5.4+z*2.4),V(3.1,-1.10,3.1+z*2.0),V(1.2,-1.10,2.3+z*1.4),V(.25,-1.10,1.05+z*.9),V((i-2.5)*.055,-1.085,.16+z*.1),V((i-2.5)*.05,-1.06,.0)]);
      fib.add(mesh(new T.TubeGeometry(cu,90,.034,8),std(c,.36)));curves.push(cu);});root.add(fib);
    var glow=[];for(var i=0;i<12;i++){var s=new T.Mesh(new T.SphereGeometry(.05,12,8),new T.MeshBasicMaterial({color:'#FFFFFF'}));s.userData={c:curves[i%6],off:(i*.37)%1};root.add(s);glow.push(s);}
    root.userData={parts:parts,glow:glow,fib:fib};return root;}

  /* ---------- CYO Image Search: a stack of prints and a magnifier ---------- */
  function photos(tex){
    var root=new T.Group(),pr=[];tex.forEach(function(t,i){var c=new T.Group();c.add(box(1.30,1.54,.03,.03,mt.paper));var im=new T.Mesh(new T.PlaneGeometry(1.14,1.14),new T.MeshBasicMaterial({map:t}));im.position.set(0,.12,.0165);c.add(im);
      var n=tex.length,m=(n-1)/2;c.position.set((i-m)*.06,(i-m)*.03,i*.05);c.rotation.z=(i-m)*-.10;root.add(c);pr.push({obj:c,home:c.position.clone(),rot:c.rotation.z,out:V((i-m)*.98,-Math.abs(i-m)*.13,i*.07),outRot:(i-m)*-.12});});
    var gl=new T.Group(),ring=std('#15121B',.3,.3);gl.add(mesh(new T.TorusGeometry(.50,.06,18,64),ring),at(mesh(new T.CapsuleGeometry(.075,.62,6,16),std('#4B3CC4',.4)),.70,-.70,0,0,0,Math.PI/4));
    var lens=new T.Mesh(new T.CircleGeometry(.47,48),new T.MeshPhysicalMaterial({color:'#fff',transparent:true,opacity:.16,roughness:.05}));gl.add(lens);root.add(gl);
    root.userData={prints:pr,glass:gl};return root;}

  function cone(){var g=new T.Group();g.add(at(box(.46,.46,.05,.05,mt.cone),0,.028,0,Math.PI/2),at(cyl(.155,.62,mt.cone,.035),0,.36,0),at(cyl(.118,.13,mt.white,.092),0,.34,0));return g;}
  return {mt:mt,car:car,board:board,phone:phone,photos:photos,letters:letters,cone:cone,mesh:mesh,grp:grp,tube:tube,rshape:rshape,slab:slab,box:box,cyl:cyl,at:at,canvas:canvas,V:V};
}
