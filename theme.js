(()=>{const T={
rose:["Rose",["#FFF3F6","#FFFFFF","#4A1730","#84506A","#F4D3DE","#C2185B","#8E2A7E","#FDE1EA"],["#1F0E16","#2D1621","#FDEAF1","#CDA0B2","#4A2535","#FF8FB8","#E9A6F0","#43202F"]],
orchid:["Orchid",["#F8F3FF","#FFFFFF","#33204D","#6B5887","#E3D5F5","#7B3FB8","#B0368F","#EDE0FB"],["#171022","#231833","#F2EAFD","#B9A6D4","#3B2A54","#CBA2FF","#FFA3D5","#34234B"]],
peach:["Peach",["#FFF4EE","#FFFFFF","#4B2118","#85574A","#F8D9CB","#B93F24","#B3305F","#FFE3D8"],["#1F120E","#2D1B15","#FFEDE6","#CFA393","#4A2E25","#FFA58A","#FF9CBF","#45281E"]],
berry:["Berry",["#FBF1F4","#FFFFFF","#3B0A1E","#7A4A5C","#EFCFDA","#8E1246","#5A1E6B","#F3D9E2"],["#190810","#290F1B","#FBE6EE","#C496A8","#461D2F","#F27BA5","#D79BEA","#3D1628"]],
champagne:["Champagne",["#FBF6F0","#FFFFFF","#3F2B22","#765F53","#ECDDCF","#8A5538","#93495A","#F4E6D9"],["#1A1410","#271E18","#F8EEE4","#BDA794","#40322A","#E6B894","#EBA9B4","#3A2C23"]]},
K=["bg","card","ink","mute","line","sea","sea2","soft"],mq=matchMedia("(prefers-color-scheme: dark)");
function get(){try{return JSON.parse(localStorage.getItem("iim.look"))||{}}catch(e){return{}}}
function apply(){const s=get(),dark=s.mode?s.mode==="dark":mq.matches,v=(T[s.theme]||T.rose)[dark?2:1],r=document.documentElement;K.forEach((k,i)=>r.style.setProperty("--"+k,v[i]));r.style.setProperty("--red",v[5]);r.style.colorScheme=dark?"dark":"light";const m=document.querySelector("meta[name=theme-color]");m&&(m.content=v[0])}
mq.addEventListener("change",apply);window.Look={T,get,set(o){localStorage.setItem("iim.look",JSON.stringify({...get(),...o}));apply()}};apply()})();
