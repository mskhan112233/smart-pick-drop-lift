// @ts-nocheck
"use client";
import { useEffect } from "react";
import {
  PHONE,
  DUBAI_AREAS,
  ABU_AREAS,
  PRICES,
  FLEET,
  SERVICES,
  FAQS,
  PLANS,
  GUIDES,
  POLICIES,
} from "../data/site-data";

// Interaction logic ported same-to-same from the approved prototype:
// instant quote + WhatsApp prefill, plan tabs, fleet filters, area search,
// FAQ, policy dialogs, 3D tilt/reveal/icon animations, reduced-motion support.
export function useSiteInteractions() {
  useEffect(() => {
    if (document.body.dataset.spdlReady === "1") return;
    document.body.dataset.spdlReady = "1";
    {
function $(id){return document.getElementById(id);}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  var toastTimer=null;
  function toast(msg){
    var t=$("toast"); t.textContent=msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer=setTimeout(function(){t.classList.remove("show");},3200);
  }

  /* Header menu */
  var menuBtn=$("menuBtn"), mobileNav=$("mobileNav");
  menuBtn.addEventListener("click",function(){
    var open=mobileNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded",open?"true":"false");
    menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
  });
  mobileNav.addEventListener("click",function(e){
    if(e.target.closest("a")){mobileNav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");}
  });

  /* Quote state */
  var passengers=1, bags=1;
  function direction(){return document.querySelector('input[name="direction"]:checked').value;}
  function rideType(){return document.querySelector('input[name="rideType"]:checked').value;}
  function tripType(){return document.querySelector('input[name="tripType"]:checked').value;}

  function fillSelect(sel,areas,selected){
    sel.innerHTML=areas.map(function(a){return '<option value="'+esc(a)+'"'+(a===selected?" selected":"")+'>'+esc(a)+"</option>";}).join("");
  }
  function syncAreas(keep){
    var dir=direction();
    var prevPickup=keep?$("pickup").value:"", prevDrop=keep?$("dropoff").value:"";
    if(dir==="dubai-abu"){
      fillSelect($("pickup"),DUBAI_AREAS,DUBAI_AREAS.indexOf(prevPickup)>-1?prevPickup:"Dubai Marina");
      fillSelect($("dropoff"),ABU_AREAS,ABU_AREAS.indexOf(prevDrop)>-1?prevDrop:"Abu Dhabi City");
    }else{
      fillSelect($("pickup"),ABU_AREAS,ABU_AREAS.indexOf(prevPickup)>-1?prevPickup:"Abu Dhabi City");
      fillSelect($("dropoff"),DUBAI_AREAS,DUBAI_AREAS.indexOf(prevDrop)>-1?prevDrop:"Dubai Marina");
    }
  }
  function fmt(n){return n.toLocaleString("en-US");}
  function estimate(){
    var range=PRICES[rideType()][tripType()];
    var mult=rideType()==="shared"?passengers:1;
    return [range[0]*mult,range[1]*mult];
  }
  function summaryText(){
    var est=estimate();
    var date=$("tripDate").value, time=$("tripTime").value;
    var dateText=date?new Date(date+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"Date to confirm";
    var timeText=time?new Date("2000-01-01T"+time).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}):"Time to confirm";
    var vehicle=$("vehiclePref").value;
    var lines=[
      "Hello Smart Pick & Drop Lift, I would like to book a car lift.",
      "Route: "+$("pickup").value+" → "+$("dropoff").value,
      "Ride: "+(rideType()==="shared"?"Shared":"Private")+", "+(tripType()==="oneway"?"one-way":"round trip"),
      "Passengers: "+passengers+" · Large bags: "+bags,
      "Date: "+dateText+" · Pickup time: "+timeText
    ];
    if(vehicle)lines.push("Vehicle preference: "+vehicle);
    lines.push("Estimated price from website: AED "+fmt(est[0])+"–"+fmt(est[1]));
    lines.push("Please confirm the final price and vehicle. Thank you.");
    return lines.join("\n");
  }
  function updateQuote(){
    var est=estimate();
    $("passOut").textContent=passengers;
    $("bagOut").textContent=bags;
    $("passHint").textContent=rideType()==="shared"?"Shared price is per passenger.":"Private price is for the whole car.";
    $("estRoute").textContent=$("pickup").value+" → "+$("dropoff").value;
    $("estPrice").textContent=fmt(est[0])+"–"+fmt(est[1]);
    $("estUnit").textContent=rideType()==="shared"
      ? "for "+passengers+(passengers===1?" passenger":" passengers")+", "+(tripType()==="oneway"?"one-way":"round trip")
      : "for the whole car, "+(tripType()==="oneway"?"one-way":"round trip");
    var notes=[
      "Door-to-door pickup and drop-off",
      "About 140 km · 90–120 minutes",
      "Final price confirmed on WhatsApp before you ride"
    ];
    if(rideType()==="private"&&passengers>4)notes.push("More than 4 passengers needs an SUV, van or bus — larger-vehicle price confirmed on WhatsApp.");
    if(rideType()==="shared"&&passengers>4)notes.push("For a group this size, compare a private SUV or van — ask us on WhatsApp.");
    if(bags>3)notes.push("Extra luggage noted — we will send a vehicle with enough bag space.");
    if($("vehiclePref").value)notes.push("Vehicle preference: "+$("vehiclePref").value);
    $("estNotes").innerHTML=notes.map(function(n){
      return '<li><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>'+esc(n)+"</span></li>";
    }).join("");
    $("waQuoteBtn").href="https://wa.me/"+PHONE+"?text="+encodeURIComponent(summaryText());
  }
  function validate(showErrors){
    var problems=[];
    var date=$("tripDate"), time=$("tripTime");
    date.classList.remove("invalid"); time.classList.remove("invalid");
    if(!date.value){problems.push("choose your travel date");date.classList.add("invalid");}
    else{
      var today=new Date(); today.setHours(0,0,0,0);
      if(new Date(date.value+"T00:00:00")<today){problems.push("choose a date that is today or later");date.classList.add("invalid");}
    }
    if(!time.value){problems.push("choose your pickup time");time.classList.add("invalid");}
    var box=$("errorBox");
    if(problems.length&&showErrors){
      box.textContent="Almost there — please "+problems.join(" and ")+".";
      box.classList.add("show");
    }else{
      box.classList.remove("show"); box.textContent="";
    }
    return problems.length===0;
  }

  /* Init date = today, time = next hour */
  (function initDateTime(){
    var now=new Date();
    var iso=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
    $("tripDate").min=iso; $("tripDate").value=iso;
    var nextHour=new Date(now.getTime()+60*60*1000);
    $("tripTime").value=String(nextHour.getHours()).padStart(2,"0")+":00";
  })();
  $("vehiclePref").innerHTML='<option value="">No preference — best available</option>'+FLEET.map(function(v){return '<option value="'+esc(v.name)+'">'+esc(v.name)+" · up to "+v.seats+" seats</option>";}).join("");
  syncAreas(false); updateQuote();

  document.querySelectorAll('input[name="direction"]').forEach(function(r){
    r.addEventListener("change",function(){syncAreas(true);updateQuote();});
  });
  document.querySelectorAll('input[name="rideType"],input[name="tripType"]').forEach(function(r){
    r.addEventListener("change",updateQuote);
  });
  ["pickup","dropoff","vehiclePref"].forEach(function(id){$(id).addEventListener("change",updateQuote);});
  ["tripDate","tripTime"].forEach(function(id){
    $(id).addEventListener("change",function(){validate(false);updateQuote();});
  });
  $("swapBtn").addEventListener("click",function(){
    var target=direction()==="dubai-abu"?"dirAD":"dirDA";
    $(target).checked=true; syncAreas(true); updateQuote();
    toast("Direction swapped: "+$("pickup").value+" → "+$("dropoff").value);
  });
  function stepper(minusId,plusId,get,set,min,max){
    $(minusId).addEventListener("click",function(){set(Math.max(min,get()-1));updateQuote();});
    $(plusId).addEventListener("click",function(){set(Math.min(max,get()+1));updateQuote();});
  }
  stepper("passMinus","passPlus",function(){return passengers;},function(v){passengers=v;},1,51);
  stepper("bagMinus","bagPlus",function(){return bags;},function(v){bags=v;},0,20);

  $("waQuoteBtn").addEventListener("click",function(e){
    if(!validate(true)){
      e.preventDefault();
      $("errorBox").scrollIntoView({behavior:"smooth",block:"center"});
      toast("Please add your date and pickup time first.");
    }
  });
  $("copyBtn").addEventListener("click",function(){
    var text=summaryText();
    function done(){toast("Trip summary copied. Paste it anywhere you like.");}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done,function(){fallback();});
    }else fallback();
    function fallback(){
      var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
      document.body.appendChild(ta);ta.select();
      try{document.execCommand("copy");done();}catch(err){toast("Copy was blocked by the browser. Use the WhatsApp button instead.");}
      document.body.removeChild(ta);
    }
  });
  $("quoteForm").addEventListener("submit",function(e){e.preventDefault();});

  function goToQuote(){document.getElementById("quote").scrollIntoView({behavior:"smooth"});}
  function setQuote(opts){
    if(opts.direction){$(opts.direction==="dubai-abu"?"dirDA":"dirAD").checked=true;syncAreas(true);}
    if(opts.ride)$(opts.ride==="shared"?"rideShared":"ridePrivate").checked=true;
    if(opts.trip)$(opts.trip==="oneway"?"tripOne":"tripRound").checked=true;
    if(opts.vehicle)$("vehiclePref").value=opts.vehicle;
    updateQuote(); goToQuote();
  }
  document.querySelectorAll("[data-route]").forEach(function(btn){
    btn.addEventListener("click",function(){
      setQuote({direction:btn.getAttribute("data-route")});
      toast("Route added to your quote.");
    });
  });

  /* Plans */
  var checkSvg='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  function renderPlans(key){
    var plan=PLANS[key];
    $("planGrid").innerHTML=plan.cards.map(function(c,i){
      var btn=c.wa
        ? '<a class="btn '+(c.featured?"btn-book":"btn-ghost")+'" href="https://wa.me/'+PHONE+'?text='+encodeURIComponent(c.wa)+'" target="_blank" rel="noopener">'+esc(c.cta)+"</a>"
        : '<button type="button" class="btn '+(c.featured?"btn-book":"btn-ghost")+'" data-plan-action="'+i+'">'+esc(c.cta)+"</button>";
      return '<article class="plan'+(c.featured?" featured":"")+'">'
        +(c.tag?'<span class="tag">'+esc(c.tag)+"</span>":"")
        +"<h3>"+esc(c.name)+'</h3><p class="desc">'+esc(c.desc)+"</p>"
        +'<div class="amount">'+(isNaN(parseInt(c.amount,10))?"":'<span class="aed">AED</span> ')+esc(c.amount)+' <small>'+esc(c.unit)+"</small></div>"
        +"<ul>"+c.features.map(function(f){return "<li>"+checkSvg+"<span>"+esc(f)+"</span></li>";}).join("")+"</ul>"
        +btn+"</article>";
    }).join("");
    $("planNote").textContent=plan.note;
    $("planGrid").querySelectorAll("[data-plan-action]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var card=plan.cards[Number(btn.getAttribute("data-plan-action"))];
        setQuote(card.action||{});
        toast("Plan added to your quote.");
      });
    });
  }
  document.querySelectorAll("[data-plan-tab]").forEach(function(tab){
    tab.addEventListener("click",function(){
      document.querySelectorAll("[data-plan-tab]").forEach(function(t){t.setAttribute("aria-selected","false");});
      tab.setAttribute("aria-selected","true");
      renderPlans(tab.getAttribute("data-plan-tab"));
    });
  });
  renderPlans("daily");

  /* Fleet */
  function vehicleArt(cat){
    var body=cat==="Bus"
      ? '<rect x="8" y="18" width="104" height="34" rx="8"/><path d="M8 34h104M30 18v16M52 18v16M74 18v16M96 18v16"/>'
      : cat==="Van"
      ? '<path d="M14 52V28a8 8 0 0 1 8-8h52l20 16a8 8 0 0 1 3 6v10"/><path d="M14 52h88M74 20v16h22"/>'
      : cat==="SUV"
      ? '<path d="M12 52l6-18a8 8 0 0 1 8-6h52a8 8 0 0 1 7 4l9 12a8 8 0 0 1 2 5v3"/><path d="M12 52h88M34 28l-3 12h34V28M65 28v12h24"/>'
      : '<path d="M10 52l8-10 14-12a8 8 0 0 1 5-2h30a8 8 0 0 1 6 3l13 11 14 4a6 6 0 0 1 4 6"/><path d="M10 52h94M38 30l-4 10h28V30M62 30v10h20"/>';
    return '<svg width="120" height="72" viewBox="0 0 120 72" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'<circle cx="32" cy="56" r="7" fill="#fff"/><circle cx="88" cy="56" r="7" fill="#fff"/></svg>';
  }
  $("fleetGrid").innerHTML=FLEET.map(function(v){
    return '<article class="vehicle" data-cat="'+esc(v.cat)+'">'
      +'<span class="cat">'+esc(v.cat)+"</span>"
      +'<div class="art">'+vehicleArt(v.cat)+"</div>"
      +"<h3>"+esc(v.name)+'</h3><p class="use">'+esc(v.use)+"</p>"
      +'<div class="spec-row"><span class="spec">Up to '+v.seats+' seats</span><span class="spec">'+esc(v.bags)+'</span><span class="spec">Air conditioning</span></div>'
      +'<p class="price-guide">'+esc(v.guide)+"</p>"
      +'<button type="button" class="btn btn-ghost" data-vehicle="'+esc(v.name)+'">Choose this vehicle</button>'
      +"</article>";
  }).join("");
  function updateFleetCount(){
    var visible=0;
    document.querySelectorAll(".vehicle").forEach(function(card){if(!card.hidden)visible++;});
    $("fleetCount").textContent="Showing "+visible+" of "+FLEET.length+" vehicles. Every vehicle comes with a professional driver.";
  }
  document.querySelectorAll("[data-filter]").forEach(function(btn){
    btn.addEventListener("click",function(){
      document.querySelectorAll("[data-filter]").forEach(function(b){b.setAttribute("aria-pressed","false");});
      btn.setAttribute("aria-pressed","true");
      var f=btn.getAttribute("data-filter");
      document.querySelectorAll(".vehicle").forEach(function(card){
        card.hidden=!(f==="all"||card.getAttribute("data-cat")===f);
      });
      updateFleetCount();
    });
  });
  updateFleetCount();
  $("fleetGrid").addEventListener("click",function(e){
    var btn=e.target.closest("[data-vehicle]");
    if(!btn)return;
    var name=btn.getAttribute("data-vehicle");
    var vehicle=FLEET.filter(function(v){return v.name===name;})[0];
    if(vehicle&&passengers>vehicle.seats){passengers=vehicle.seats;}
    setQuote({vehicle:name,ride:"private"});
    toast(name+" added to your quote.");
  });

  /* Services */
  $("servicesGrid").innerHTML=SERVICES.map(function(s){
    return '<article class="service reveal"><span class="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s.icon+"</svg></span>"
      +"<h3>"+esc(s.title)+"</h3><p>"+esc(s.text)+"</p>"
      +'<a href="https://wa.me/'+PHONE+"?text="+encodeURIComponent("Hello, I am interested in your "+s.title+" service. Please share details.")+'" target="_blank" rel="noopener">Ask on WhatsApp <span aria-hidden="true">→</span></a></article>';
  }).join("");

  /* Areas */
  function renderChips(city,areas){
    var box=document.querySelector('[data-area-city="'+city+'"]');
    box.innerHTML=areas.map(function(a){
      return '<button type="button" class="chip" data-area="'+esc(a)+'" data-city="'+city+'">'+esc(a)+"</button>";
    }).join("");
  }
  renderChips("dubai",DUBAI_AREAS);
  renderChips("abudhabi",ABU_AREAS);
  document.querySelectorAll(".chip").forEach(function(chip){
    chip.addEventListener("click",function(){
      var area=chip.getAttribute("data-area"), city=chip.getAttribute("data-city");
      var dir=direction();
      var pickupCity=dir==="dubai-abu"?"dubai":"abudhabi";
      if(city===pickupCity){
        $("pickup").value=area; updateQuote(); goToQuote();
        toast("Pickup set to "+area+".");
      }else{
        $("dropoff").value=area; updateQuote(); goToQuote();
        toast("Drop-off set to "+area+".");
      }
    });
  });
  $("areaSearch").addEventListener("input",function(){
    var q=this.value.trim().toLowerCase(), visible=0;
    document.querySelectorAll(".chip").forEach(function(chip){
      var match=chip.getAttribute("data-area").toLowerCase().indexOf(q)>-1;
      chip.hidden=!match; if(match)visible++;
    });
    $("areaEmpty").classList.toggle("show",visible===0);
  });

  /* FAQ */
  $("faqList").innerHTML=FAQS.map(function(item,i){
    return '<div class="faq'+(i===0?" open":"")+'">'
      +'<button type="button" aria-expanded="'+(i===0?"true":"false")+'" data-faq="'+i+'"><span>'+esc(item[0])+'</span><span class="chev" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>'
      +'<div class="answer"><p>'+esc(item[1])+"</p></div></div>";
  }).join("");
  $("faqList").addEventListener("click",function(e){
    var btn=e.target.closest("[data-faq]");
    if(!btn)return;
    var item=btn.parentElement, wasOpen=item.classList.contains("open");
    document.querySelectorAll(".faq").forEach(function(f){
      f.classList.remove("open");
      f.querySelector("button").setAttribute("aria-expanded","false");
    });
    if(!wasOpen){item.classList.add("open");btn.setAttribute("aria-expanded","true");}
  });

  /* Dialog: guides + policies */
  var dialog=$("infoDialog");
  function openDialog(title,bodyHtml){
    $("dialogTitle").textContent=title;
    $("dialogBody").innerHTML=bodyHtml;
    if(typeof dialog.showModal==="function")dialog.showModal();
    else dialog.setAttribute("open","");
  }
  $("dialogClose").addEventListener("click",function(){dialog.close();});
  $("dialogCta").addEventListener("click",function(){dialog.close();});
  dialog.addEventListener("click",function(e){
    var rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
  });
  document.querySelectorAll("[data-guide]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var g=GUIDES[btn.getAttribute("data-guide")];
      openDialog(g.title,g.body);
    });
  });
  document.querySelectorAll("[data-policy]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var p=POLICIES[btn.getAttribute("data-policy")];
      openDialog(p.title,p.body);
    });
  });

  /* Reveal on scroll + active nav */
  var revealEls=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){entry.target.classList.add("in");io.unobserve(entry.target);}
      });
    },{threshold:.08});
    revealEls.forEach(function(el){io.observe(el);});
  }else{
    revealEls.forEach(function(el){el.classList.add("in");});
  }
  $("year").textContent=new Date().getFullYear();
    }
    {
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
/* scroll progress + header shadow */
var bar=document.createElement("div");bar.id="scrollProgress";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);
var header=document.querySelector("header");
function onScroll(){
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  bar.style.width=(max>0?(h.scrollTop/max)*100:0)+"%";
  if(header)header.classList.toggle("scrolled",h.scrollTop>10);
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
/* reveal stagger (existing observer adds .in) */
if(!reduced){
  document.querySelectorAll(".reveal").forEach(function(el,i){
    if(!el.classList.contains("in"))el.style.transitionDelay=Math.min((i%4)*70,210)+"ms";
  });
  document.documentElement.classList.add("anim");
  if("IntersectionObserver" in window){
    var rio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){var el=e.target;el.classList.add("in");setTimeout(function(){el.style.transitionDelay="0ms";},950);rio.unobserve(el);}
    });},{threshold:0,rootMargin:"0px 0px 140px 0px"});
    document.querySelectorAll(".reveal").forEach(function(el){rio.observe(el);});
  }
  /* safety: reveal only what is already near the viewport, so lower
     sections still animate when the visitor scrolls to them */
  setTimeout(function(){document.querySelectorAll(".reveal").forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top<window.innerHeight+160)el.classList.add("in");
  });},1500);
}
/* anchor jumps reveal their section immediately */
document.addEventListener("click",function(ev){
  var a=ev.target.closest('a[href^="#"]');if(!a)return;
  var t=document.querySelector(a.getAttribute("href"));if(!t)return;
  t.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in");});
  if(t.classList.contains("reveal"))t.classList.add("in");
});
/* animated counters */
function countUp(el){
  var target=Number(el.getAttribute("data-count"));if(!target||reduced)return;
  var start=null,dur=550;
  function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/dur,1);var e=1-Math.pow(1-p,3);
    el.textContent=Math.round(target*e);if(p<1)requestAnimationFrame(step);else el.textContent=target;}
  el.textContent="0";requestAnimationFrame(step);
}
if("IntersectionObserver" in window&&!reduced){
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target);}});},{threshold:.5});
  document.querySelectorAll("[data-count]").forEach(function(el){cio.observe(el);});
}
/* 3D tilt + shine tracking */
if(fine&&!reduced){
  document.querySelectorAll(".route-card2,.plan,.vehicle,.service,.guide,.rate,.promise,.review").forEach(function(card){
    card.classList.add("tilt");
    card.addEventListener("pointermove",function(ev){
      var r=card.getBoundingClientRect();
      var x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
      card.style.setProperty("--mx",(x*100)+"%");card.style.setProperty("--my",(y*100)+"%");
      card.style.transform="perspective(900px) rotateX("+((.5-y)*6)+"deg) rotateY("+((x-.5)*7)+"deg) translateY(-5px)";
    });
    card.addEventListener("pointerleave",function(){card.style.transform="";});
  });
  /* hero parallax */
  var hv=document.querySelector(".hero-visual"),img=document.querySelector(".hero-photo img");
  if(hv&&img){
    hv.addEventListener("pointermove",function(ev){
      var r=hv.getBoundingClientRect();
      var x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;
      img.style.transform="scale(1.1) translate("+(-x*14)+"px,"+(-y*10)+"px)";
    });
    hv.addEventListener("pointerleave",function(){img.style.transform="scale(1.06)";});
  }
}
/* button ripple */
document.addEventListener("click",function(ev){
  var btn=ev.target.closest(".btn,.chip,.plan-tabs button,.fleet-filters button");
  if(!btn||reduced)return;
  var r=btn.getBoundingClientRect(),d=Math.max(r.width,r.height);
  var rip=document.createElement("span");rip.className="ripple";
  rip.style.width=rip.style.height=d+"px";
  rip.style.left=(ev.clientX-r.left-d/2)+"px";rip.style.top=(ev.clientY-r.top-d/2)+"px";
  if(getComputedStyle(btn).position==="static")btn.style.position="relative";
  btn.style.overflow="hidden";btn.appendChild(rip);
  setTimeout(function(){rip.remove();},600);
});
/* estimate price pop on change */
var priceEl=document.getElementById("estPrice");
if(priceEl&&!reduced&&"MutationObserver" in window){
  var wrap=priceEl.parentElement;
  new MutationObserver(function(){wrap.classList.remove("pop");void wrap.offsetWidth;wrap.classList.add("pop");})
    .observe(priceEl,{childList:true,characterData:true,subtree:true});
}
/* plan panel re-animate on tab change */
var grid=document.getElementById("planGrid");
if(grid&&!reduced&&"MutationObserver" in window){
  new MutationObserver(function(){grid.style.animation="none";void grid.offsetWidth;grid.style.animation="";})
    .observe(grid,{childList:true});
}
    }
    {
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
/* wrap hero visual contents in 3D scene */
var hv=document.querySelector(".hero-visual");
if(hv){
  var scene=document.createElement("div");scene.className="hero-scene";
  while(hv.firstChild)scene.appendChild(hv.firstChild);
  hv.appendChild(scene);
  if(fine&&!reduced){
    var hero=document.querySelector(".hero"),glow=document.querySelector(".hero-glow"),raf=null;
    hero.addEventListener("pointermove",function(ev){
      var r=hv.getBoundingClientRect();
      var x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;
      x=Math.max(-.7,Math.min(.7,x));y=Math.max(-.7,Math.min(.7,y));
      if(raf)cancelAnimationFrame(raf);
      raf=requestAnimationFrame(function(){
        scene.style.transition="transform .18s ease-out";
        scene.style.transform="rotateY("+(x*11)+"deg) rotateX("+(-y*8)+"deg)";
      });
      if(glow){var hr=hero.getBoundingClientRect();glow.style.left=(ev.clientX-hr.left)+"px";glow.style.top=(ev.clientY-hr.top)+"px";}
    });
    hero.addEventListener("pointerleave",function(){
      scene.style.transition="transform .7s cubic-bezier(.22,.9,.3,1)";scene.style.transform="";
    });
  }
}
/* sliding indicators for plan tabs + fleet filters */
function enhanceTabs(container,attr){
  if(!container)return;
  var ind=document.createElement("span");ind.className="tab-indicator";ind.setAttribute("aria-hidden","true");
  container.insertBefore(ind,container.firstChild);
  container.classList.add("tabs-enhanced");
  function move(){
    var btn=container.querySelector('button['+attr+'="true"]');if(!btn)return;
    ind.style.left=btn.offsetLeft+"px";ind.style.top=btn.offsetTop+"px";
    ind.style.width=btn.offsetWidth+"px";ind.style.height=btn.offsetHeight+"px";
  }
  container.addEventListener("click",function(){requestAnimationFrame(move);setTimeout(move,60);});
  window.addEventListener("resize",move);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(move);
  requestAnimationFrame(move);setTimeout(move,350);
}
enhanceTabs(document.querySelector(".plan-tabs"),"aria-selected");
enhanceTabs(document.querySelector(".fleet-filters"),"aria-pressed");
/* fleet filter staggered pop */
var fleetGrid=document.getElementById("fleetGrid");
if(fleetGrid&&!reduced&&"MutationObserver" in window){
  var pending=false;
  new MutationObserver(function(){
    if(pending)return;pending=true;
    requestAnimationFrame(function(){
      pending=false;var i=0;
      fleetGrid.querySelectorAll(".vehicle:not([hidden])").forEach(function(v){
        v.classList.remove("pop-in");void v.offsetWidth;
        v.style.animationDelay=Math.min(i*45,360)+"ms";i++;
        v.classList.add("pop-in");
        setTimeout(function(){v.classList.remove("pop-in");v.style.animationDelay="";},950);
      });
    });
  }).observe(fleetGrid,{attributes:true,subtree:true,attributeFilter:["hidden"]});
}
/* swap + direction flip animations */
var swap=document.getElementById("swapBtn"),swapRow=document.querySelector(".grid-2-swap"),estRoute=document.getElementById("estRoute");
function flip(el,cls){if(!el||reduced)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(function(){el.classList.remove(cls);},620);}
if(swap)swap.addEventListener("click",function(){flip(swapRow,"swap-anim");flip(estRoute,"flip");});
document.querySelectorAll('input[name="direction"]').forEach(function(r){
  r.addEventListener("change",function(){flip(estRoute,"flip");});
});
    }
    {
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
/* area chips: stagger index for the pop-in */
document.querySelectorAll(".area-group").forEach(function(group){
  group.querySelectorAll(".chip").forEach(function(chip,i){chip.style.setProperty("--i",i);});
});
/* steps progress line fills when the steps scroll into view */
var steps=document.querySelector(".steps");
if(steps){
  if("IntersectionObserver" in window&&!reduced){
    var sio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){steps.classList.add("steps-live");sio.disconnect();}
    });},{threshold:.35});
    sio.observe(steps);
  }else{steps.classList.add("steps-live");}
}
/* plan cards are re-rendered on tab change: delegated 3D tilt keeps
   every fresh card interactive (desktop fine pointer only) */
if(fine&&!reduced){
  var planGrid=document.getElementById("planGrid");
  if(planGrid){
    planGrid.addEventListener("pointermove",function(ev){
      var card=ev.target.closest(".plan");if(!card)return;
      var r=card.getBoundingClientRect();
      var x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
      card.style.setProperty("--mx",(x*100)+"%");card.style.setProperty("--my",(y*100)+"%");
      var lift=card.classList.contains("featured")&&window.innerWidth>1080?-18:-5;
      card.style.transform="perspective(900px) rotateX("+((.5-y)*6)+"deg) rotateY("+((x-.5)*7)+"deg) translateY("+lift+"px)";
    });
    planGrid.addEventListener("pointerout",function(ev){
      var card=ev.target.closest(".plan");
      if(card&&!card.contains(ev.relatedTarget))card.style.transform="";
    });
  }
}
    }
  }, []);
}
