(function(){
 const officeAddress="Opposite 360 Degree Building, beside Indira Gandhi Maidan, NH 10, Ward 43, Prakash Nagar, Siliguri, West Bengal 734001, India";
 const places=[
  {id:"office",name:"Siliguri Office",region:"West Bengal, India",kind:"office",lat:26.7240,lng:88.4200,detail:officeAddress,query:officeAddress},
  {id:"siliguri",name:"Siliguri",region:"West Bengal, India",lat:26.7100,lng:88.4285,detail:"North Bengal — regional presence."},
  {id:"fulbari",name:"Rangapani – Fulbari",region:"North Bengal, West Bengal",lat:26.664263,lng:88.374386,detail:"North Bengal — regional presence."},
  {id:"gangtok",name:"Gangtok",region:"Sikkim, India",lat:27.3389,lng:88.6065,detail:"Sikkim — regional presence."},
  {id:"jaigaon",name:"Jaigaon",region:"West Bengal, India",lat:26.8300,lng:89.3800,detail:"North Bengal and Bhutan corridor — regional presence."},
  {id:"thimphu",name:"Thimphu",region:"Bhutan",lat:27.4777146,lng:89.5435792,detail:"Bhutan — regional presence."},
  {id:"guwahati",name:"Guwahati",region:"Assam, India",lat:26.1806,lng:91.7539,detail:"Assam and the North East — regional presence."},
  {id:"kolkata",name:"Kolkata",region:"West Bengal, India",lat:22.5726,lng:88.3639,detail:"Eastern India — regional presence."},
  {id:"odisha",name:"Odisha",region:"India",lat:20.10,lng:84.30,detail:"Odisha — regional presence."},
  {id:"bhubaneswar",name:"Bhubaneswar",region:"Odisha, India",lat:20.2961,lng:85.8245,detail:"Odisha — regional presence."},
  {id:"patna",name:"Patna",region:"Bihar, India",lat:25.5941,lng:85.1376,detail:"Bihar — regional presence."},
  {id:"delhi",name:"Sanjay Gandhi Transport Nagar",region:"Delhi, India",lat:28.7377,lng:77.1487,detail:"Delhi and the northern region — regional presence."}
 ];
 const list=document.getElementById("enford-presence-list");
 const mapNode=document.getElementById("enford-presence-map");
 places.forEach(p=>{
  const b=document.createElement("button");b.type="button";b.className="presence-location";b.dataset.id=p.id;
  const strong=document.createElement("strong");strong.textContent=p.name;
  const small=document.createElement("small");small.textContent=p.region;
  b.append(strong,small);list.append(b);
 });
 if(!window.L){
  mapNode.innerHTML='<div class="presence-fallback">The interactive map is temporarily unavailable. <a href="https://www.google.com/maps/search/?api=1&query=Siliguri+West+Bengal">Open Siliguri in Google Maps ↗</a>. The location list remains available.</div>';
  return;
 }
 const map=L.map("enford-presence-map",{scrollWheelZoom:false,zoomControl:true});
 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
 const markers={},bounds=[];
 places.forEach(p=>{
  const office=p.kind==="office";
  const icon=L.divIcon({className:"",html:'<div class="presence-marker '+(office?"office":"")+'"></div>',iconSize:office?[22,22]:[16,16],iconAnchor:office?[11,11]:[8,8]});
  const marker=L.marker([p.lat,p.lng],{icon}).addTo(map);
  const query=p.query||p.name+", "+p.region;
  const link="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query);
  marker.bindPopup('<strong>'+p.name+'</strong>'+p.region+'<br>'+p.detail+'<br><a href="'+link+'" target="_blank" rel="noopener">Open in Google Maps ↗</a>');
  markers[p.id]=marker;bounds.push([p.lat,p.lng]);
 });
 map.fitBounds(bounds,{padding:[32,32],maxZoom:6});
 requestAnimationFrame(()=>map.invalidateSize());
 setTimeout(()=>map.invalidateSize(),450);
 document.querySelectorAll(".presence-location").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".presence-location").forEach(x=>x.classList.remove("active"));
  button.classList.add("active");
  const p=places.find(x=>x.id===button.dataset.id);if(!p)return;
  map.flyTo([p.lat,p.lng],p.kind==="office"?14:10,{duration:.65});
  markers[p.id].openPopup();
 }));
 markers.office.openPopup();
})();
