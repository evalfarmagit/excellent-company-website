const feather = [{"name": "الفئة الأولى", "price": "550 جنيه", "specs": ["قماش ميكروفايبر", "ساري حديد عادي 0.5 مللي", "زور بلاستيك متين", "قاعدة دائرية — مقاس 45×45 سم", "ريشة سلك مرنة", "طول العلم 4 متر"], "next": "الفئة الثانية", "next_price": "650 جنيه"}, {"name": "الفئة الثانية", "price": "600 جنيه", "specs": ["قماش ترجال تقيل", "ساري حديد عادي 0.5 مللي", "زور بلاستيك متين", "قاعدة مربعة — مقاس 50×50 سم", "ريشة سلك مرنة", "طول العلم 4 متر"], "next": "الفئة الثالثة", "next_price": "725 جنيه"}, {"name": "الفئة الثالثة", "price": "725 جنيه", "specs": ["قماش ترجال تقيل", "ساري حديد عادي 0.5 مللي", "زور حديد صغير", "قاعدة دائرية", "ريشة سلك مرنة", "طول العلم 4 متر"], "next": "الفئة الرابعة", "next_price": "850 جنيه"}, {"name": "الفئة الرابعة", "price": "850 جنيه", "specs": ["قماش ترجال تقيل", "ساري حديد عمولة مخصوص سمك 1.5 مللي ضمان ضد الكسر", "زور بلاستيك متين", "قاعدة مربعة — خامات مستوردة", "ضمان سنة ضد الكسر", "ريشة سلك مرنة", "طول العلم 4 متر"], "next": "الفئة الخامسة", "next_price": "1050 جنيه"}, {"name": "الفئة الخامسة", "price": "1050 جنيه", "specs": ["قماش ترجال تقيل", "ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر", "زور حديد عمولة مخصوص", "قاعدة مربعة — خامات مستوردة", "ضمان سنة ضد الكسر", "ريشة سلك مرنة", "طول العلم 4 متر"], "next": "الفئة السادسة", "next_price": "1300 جنيه"}, {"name": "الفئة السادسة", "price": "1300 جنيه", "specs": ["قماش جبردين", "ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر", "زور حديد عمولة مخصوص", "قاعدة مربعة — خامات مستوردة", "ضمان سنتين ضد الكسر", "ريشة نيكل قوية", "طول العلم 4 متر"], "next": "الفئة السابعة", "next_price": "1500 جنيه"}, {"name": "الفئة السابعة", "price": "1500 جنيه", "specs": ["قماش جبردين", "ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر", "زور حديد عمولة مخصوص", "قاعدة سبيشيال محملة", "ريشة نيكل قوية", "طول العلم 4 متر"], "next": null, "next_price": null}];
const productData = {
  pres: {
    label:"PRESIDENTIAL FLAGS", name:"علم رئاسي كبير", price:"يبدأ من 1400 جنيه",
    image:"assets/image-128.webp",
    text:"علم رئاسي كبير بقاعدة وعمود، مناسب للاستخدام الرسمي والمؤسسي. السعر والتجهيز النهائي حسب المقاس والخامة المطلوبة."
  },
  office1: {label:"OFFICE FLAGS",name:"علم مكتبي — مصر",price:"يبدأ من 1400 جنيه",image:"assets/image-129.webp",text:"علم مكتبي مناسب للمكاتب والاستقبال وقاعات الاجتماعات."},
  office2: {label:"OFFICE FLAGS",name:"اعلام مكتبية مزدوجة",price:"السعر حسب الطلب",image:"assets/image-130.webp",text:"اعلام مكتبية مخصصة للشركات والمكاتب والمناسبات."},
  office3: {label:"OFFICE FLAGS",name:"علم مكتبي ارضي",price:"السعر حسب المقاس",image:"assets/image-131.webp",text:"علم داخلي بقاعدة وعمود، مناسب لمقرات الشركات."},
  office4: {label:"OFFICE FLAGS",name:"علم مكتبي دعائي",price:"يبدأ من 1400 جنيه",image:"assets/image-132.webp",text:"علم مكتبي بطباعة اللوجو والهوية البصرية."},
  spare1: {label:"SPARE PART",name:"قاعدة معدنية دائرية",price:"السعر حسب القطعة",image:"assets/image-133.webp",text:"قاعدة معدنية من مكونات الاعلام."},
  spare2: {label:"SPARE PART",name:"ريشة / ذراع Feather",price:"السعر حسب القطعة",image:"assets/image-134.webp",text:"ذراع معدني من مكونات علم الريشة."},
  spare3: {label:"SPARE PART",name:"قاعدة مربعة",price:"السعر حسب القطعة",image:"assets/image-135.webp",text:"قاعدة بلاستيك مربعة لتثبيت العلم."},
  spare4: {label:"SPARE PART",name:"ريشة معدنية",price:"السعر حسب القطعة",image:"assets/image-136.webp",text:"قطعة معدنية من مكونات نظام علم الريشة."},
  spare5: {label:"SPARE PART",name:"ذراع / ريشة اضافية",price:"السعر حسب القطعة",image:"assets/image-137.webp",text:"قطعة غيار اضافية حسب نوع العلم."}
};

function toggleWhy400() {
  const box=document.getElementById("why400");
  const btn=document.querySelector(".why-toggle");
  box.classList.toggle("open");
  btn.setAttribute("aria-expanded", box.classList.contains("open") ? "true" : "false");
}
/* Back-navigation support for embedded browsers (Facebook/Instagram etc.) */
(function(){
  const excellentViewStack=[];
  let excellentBackSync=false;
  function closeTopExcellentView(){
    const id=excellentViewStack.pop();
    if(!id)return false;
    const el=document.getElementById(id);
    if(el)el.classList.remove('active');
    document.body.style.overflow=excellentViewStack.length?'hidden':'';
    return true;
  }
  window.openView=function(id){
    const el=document.getElementById(id);
    if(!el)return;
    if(el.classList.contains('active'))return;
    el.classList.add('active');
    document.body.style.overflow='hidden';
    excellentViewStack.push(id);
  };
  window.closeView=function(id){
    const idx=excellentViewStack.lastIndexOf(id);
    if(idx<0){const el=document.getElementById(id);if(el)el.classList.remove('active');document.body.style.overflow=excellentViewStack.length?'hidden':'';return;}
    // Remove the requested view and any stacked views above it.
    while(excellentViewStack.length>idx)closeTopExcellentView();
  };
})();
function openFeatherModal(i) {
  const x=feather[i];
  const parts = [["القماش","قماش ميكروفايبر",null],["الساري الحديد","ساري حديد عادي",'assets/image-138.webp'],["القاعدة المربعة","قاعدة مربعة — خامات مستوردة",'assets/image-139.webp'],["الزور البلاستيك","زور بلاستيك",'assets/image-140.webp'],["ريشة السلك","ريشة سلك",'assets/image-141.webp']];
  if (i===2) parts[3] = ["الزور الحديد","زور حديد صغير",'assets/image-142.webp'];
  if (i===3) parts[1] = ["الساري الحديد","ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر",'assets/image-143.webp'];
  if (i===4) parts[1][2] = 'assets/image-143.webp';
  if (i===4) parts[3] = ["زور حديد","زور حديد عمولة مخصوص",'assets/image-145.webp'];
  if (i === 5 || i === 6) { parts[1] = ["الساري الحديد", "ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر", "assets/image-143.webp"]; parts[3] = ["الزور الحديد", "زور حديد عمولة", "assets/image-147.webp"]; }
  if (i === 5 || i === 6) { parts[4] = ["ريشة نيكل قوية", "ريشة نيكل قوية", "assets/image-148.webp"]; }
  if (i === 5 || i === 6) { parts[1] = ["الساري الحديد", "ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر", "assets/image-143.webp"]; parts[3] = ["زور حديد", "زور حديد عمولة مخصوص", "assets/image-150.webp"]; }
  // الفئة السادسة: صورة ووصف الزور الحديد المخصوص داخل التفاصيل الكاملة
  if (i === 5 || i === 6) parts[3] = ["زور حديد", "زور حديد عمولة", "assets/image-147.webp"];
  if (i === 0) parts[2] = ["القاعدة", "قاعدة دائرية — مقاس 45×45 سم", 'assets/image-152.webp'];
  if (i === 2) parts[2] = ["القاعدة", "قاعدة دائرية", 'assets/image-152.webp'];
  if (i === 6) parts[2] = ["القاعدة", "قاعدة سبيشيال محملة", parts[2] && parts[2][2]];
  document.getElementById("modalContent").innerHTML =
    '<small>EXCELLENT · FEATHER FLAG</small><h2>'+x.name+'</h2><div class="modal-price">'+(i===0?'<span class="old-price">600 جنيه</span> <strong>550 جنيه</strong>':((i===1||i===2)?'<span class="old-price">650 جنيه</span> <strong>600 جنيه</strong>':x.price))+'</div>'+
    '<p>طول العلم 4 متر، ومتاح تنفيذ جميع المقاسات حسب الطلب.</p>'+
    '<div class="component-grid">'+parts.map(p=>'<div class="component-item">'+(p[2]?'<img decoding="async" loading="lazy" src="'+p[2]+'" alt="'+p[1]+'">'+((i===6&&p[0]==='القاعدة')?'<small class="base-caption">قاعدة سبيشيال تقيل</small>':''):'<div class="fabric-label">قماش<br>'+((i===5||i===6)?'جبردين':(i===1||i===2||i===3||i===4?'ترجال تقيل':'ميكروفايبر'))+'</div>')+'<b>'+p[0]+'</b>'+((i===4&&p[1]==="زور حديد عمولة مخصوص")||(i===5&&p[1]==="زور حديد عمولة")?'<small>عمولة مخصوص</small>':'')+(p[0]==="القماش"?'<small>'+((i===5||i===6)?'قماش جبردين':(i===1||i===2||i===3||i===4?'قماش ترجال تقيل':'قماش ميكروفايبر'))+'</small>':(p[0]==="الساري الحديد"?'<small>'+((i===3||i===4||i===5||i===6)?'ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر':'ساري حديد عادي — سمك 0.5 مللي')+'</small>':''))+'</div>').join("")+'</div>'+
    '<h3 class="modal-spec-heading">مواصفات الفئة</h3><ul>'+x.specs.map(s=>'<li>'+(((i===3&&s==='ساري حديد عمولة مخصوص سمك 1.5 مللي ضمان ضد الكسر')||(i===4&&(s==='ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر'||s==='زور حديد عمولة مخصوص')))?'<span class="modal-special-shaft-highlight">'+s+'</span>':(((i===5||i===6)&&(s==='ريشة نيكل قوية'||s==='قماش جبردين'))?'<span class="modal-tier-difference special-shaft-highlight">'+s+'</span>':((i===1||i===2)&&(s==='قماش ترجال تقيل'||s==='قاعدة مربعة — خامات مستوردة'||(i===2&&s==='زور حديد صغير'))?'<span class="modal-tier-difference">'+s+'</span>':s)))+'</li>').join("")+'</ul>'+
    '<button type="button" class="modal-back-categories" onclick="document.getElementById(\'productModal\').classList.remove(\'active\');document.getElementById(\'featherView\').classList.add(\'active\');document.body.style.overflow=\'hidden\';window.scrollTo({top:0,behavior:\'smooth\'})">← رجوع لباقي الفئات</button>'+
    '<a class="modal-whatsapp" href="https://wa.me/201102829065?text='+encodeURIComponent("محتاج تفاصيل اكتر عن "+x.name+" من شركة Excellent — "+x.price)+'" target="_blank">اسأل عن هذه الفئة على واتساب</a>';
  document.getElementById("productModal").classList.add("active");
}
const categoryDifferences = [
  [{label:"القماش", left:"قماش ميكروفايبر", right:"قماش ترجال تقيل"},
   {label:"القاعدة", left:"قاعدة دائرية مقاس 45×45 سم", right:"قاعدة مربعة مقاس 50×50 سم"}],
  [{label:"الزور", left:"زور بلاستيك متين", right:"زور حديد صغير"},
   {label:"القاعدة", left:"قاعدة مربعة مقاس 50×50 سم", right:"قاعدة دائرية"}],
  [{label:"الساري", left:"ساري حديد عادي — سمك 0.5 مللي", right:"ساري حديد عمولة مخصوص — سمك 1.5 مللي ضمان ضد الكسر"},
   {label:"الزور", left:"زور حديد صغير", right:"زور بلاستيك متين"},
   {label:"القاعدة", left:"قاعدة دائرية", right:"قاعدة مربعة"},
   {label:"الضمان", left:"—", right:"سنة ضد الكسر"}],
  [{label:"الزور", left:"زور بلاستيك متين", right:"زور حديد عمولة مخصوص"},
   {label:"الضمان", left:"سنة ضد الكسر", right:"سنة ضد الكسر"}],
  [{label:"القماش", left:"قماش ترجال تقيل", right:"قماش جبردين"},
   {label:"الريشة", left:"ريشة سلك مرنة", right:"ريشة نيكل قوية"},
   {label:"الضمان", left:"سنة ضد الكسر", right:"سنتين ضد الكسر"}],
  [{label:"القاعدة", left:"قاعدة مربعة من خامات مستوردة", right:"قاعدة سبيشيال محملة"}]
];
function toggleCompare(i) {
  const box=document.getElementById("compare"+i);
  const button=document.querySelector('.compare[onclick="toggleCompare('+i+')"]');
  const wasOpen=box.classList.contains("open");
  document.querySelectorAll('.compare-box.open').forEach(el=>el.classList.remove('open'));
  document.querySelectorAll('.compare[aria-expanded="true"]').forEach(el=>el.setAttribute('aria-expanded','false'));
  if(wasOpen){ box.innerHTML=''; return; }
  const differences=categoryDifferences[i]||[];
  box.innerHTML='<div class="difference-heading">الفرق الفعلي بين '+feather[i].name+' و'+feather[i+1].name+'</div>'+differences.map(d=>'<div class="difference-row"><span class="difference-label">'+d.label+'</span><div class="difference-values"><div><small>'+feather[i].name+'</small><b>'+d.left+'</b></div><span class="difference-arrow" aria-hidden="true">←</span><div><small>'+feather[i+1].name+'</small><b>'+d.right+'</b></div></div></div>').join('');
  box.classList.add('open');
  if(button) button.setAttribute('aria-expanded','true');
}
function openProductModal(id) {
  const x=productData[id];
  document.getElementById("modalContent").innerHTML =
    '<small>'+x.label+'</small><h2>'+x.name+'</h2><img decoding="async" loading="lazy" src="'+x.image+'"><div class="modal-price">'+x.price+'</div><p>'+x.text+'</p>'+
    '<a class="modal-whatsapp" href="https://wa.me/201102829065?text='+encodeURIComponent("اريد تفاصيل "+x.name)+'" target="_blank">اسال عن المنتج على واتساب</a>';
  document.getElementById("productModal").classList.add("active");
}
const rectFlag = 'assets/image-154.webp';
const rectBase = 'assets/image-155.webp';
const rectPole = 'assets/image-156.webp';
const rectNeck = 'assets/image-157.webp';
const rectFeather = 'assets/image-158.webp';

function openRectProduct(name, price, description) {
  if (name !== 'علم مستطيل') {
    const premiumSpecs = [
      'قماش جبردين',
      'ريشة نيكل مستطيل',
      'ساري حديد عمولة مخصوص 1.5 مللي',
      'زور حديد عمولة',
      'قاعدة مربعة — مقاس 50×50 سم'
    ];
    document.getElementById("modalContent").innerHTML =
      '<div class="rect-modal-heading"><small>EXCELLENT · RECTANGULAR FLAGS</small><h2>علم مستطيل — خامات مستوردة</h2><div class="modal-price">'+price+'</div><p>قماش جبردين ومكونات عمولة مخصوص للاستخدام المكثف</p></div>'+
      '<h3 class="rect-components-title">تفاصيل المكونات</h3>'+
      '<div class="component-grid rect-component-grid premium-rect-components">'+
        '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-159.webp" alt="ريشة نيكل مستطيل" width="1448" height="1086"><b>الريشة</b><small>ريشة نيكل مستطيل</small></div>'+
        '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-160.webp" alt="ساري حديد عمولة مخصوص" width="1086" height="1448"><b>الساري</b><small>ساري حديد عمولة مخصوص 1.5 مللي</small></div>'+
        '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-119.webp" alt="زور حديد عمولة" width="1448" height="1086"><b>الزور</b><small>زور حديد عمولة</small></div>'+
        '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-122.webp" alt="قاعدة مربعة" width="1448" height="1086"><b>القاعدة</b><small>قاعدة مربعة — مقاس 50×50 سم</small></div>'+ 
      '</div>'+
      '<div class="rect-detail-layout">'+
        '<div class="rect-detail-hero premium-rect-hero"><img decoding="async" loading="lazy" src="assets/image-163.webp" alt="أعلام مستطيلة بخامة جبردين في موقع عرض" width="561" height="733"><div><b>علم مستطيل بخامة جبردين</b><span>تنفيذ حسب المقاس المطلوب</span></div></div>'+
        '<div class="rect-spec-panel"><h3>مواصفات العلم</h3><ul class="rect-spec-list premium-blue-specs">'+premiumSpecs.map(item => '<li>'+item+'</li>').join('')+'</ul></div>'+ 
      '</div>'+
      '<div class="rect-fabric-note"><span>الخامة</span><b>قماش جبردين</b></div>'+
      '<a class="modal-whatsapp" href="https://wa.me/201102829065?text='+encodeURIComponent("محتاج تفاصيل اكتر عن "+name+" من شركة Excellent")+'" target="_blank">اسأل عن المنتج على واتساب</a>';
    document.getElementById("productModal").classList.add("active");
    document.body.style.overflow="hidden";
    return;
  }
  const isStandardRect = name === 'علم مستطيل';
  const specs = isStandardRect
    ? ['قماش ترجال تقيل', 'ريشة نيكل مستطيل', 'ساري حديد عادي 0.5 مللي', 'زور بلاستيك متين', 'قاعدة مربعة — مقاس 50×50 سم']
    : ['قماش جبردين', 'ساري حديد عمولة مخصوص', 'زور جديد', 'قاعدة حسب المواصفات', 'ريشة مستطيلة'];
  document.getElementById("modalContent").innerHTML =
    '<div class="rect-modal-heading"><small>EXCELLENT · RECTANGULAR FLAGS</small><h2>'+name+'</h2><div class="modal-price">'+price+'</div><p>'+description+'</p></div>'+ 
    '<h3 class="rect-components-title">تفاصيل المكونات</h3>'+ 
    '<div class="component-grid rect-component-grid">'+
    '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-164.webp" alt="قاعدة مربعة" width="1100" height="825"><b>القاعدة المربعة</b><small>مقاس 50×50 سم</small></div>'+
    '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-165.webp" alt="ساري حديد عادي" width="825" height="1100"><b>الساري</b><small>ساري حديد عادي 0.5 مللي</small></div>'+
    '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-166.webp" alt="زور بلاستيك" width="1100" height="825"><b>الزور</b><small>زور بلاستيك متين</small></div>'+
    '<div class="rect-component"><img decoding="async" loading="lazy" src="assets/image-167.webp" alt="ريشة العلم المستطيل" width="1100" height="825"><b>ريشة العلم</b><small>ريشة نيكل مستطيل</small></div></div>'+ 
    '<div class="rect-detail-layout">'+
      '<div class="rect-detail-hero"><img decoding="async" loading="lazy" src="assets/image-168.webp" alt="علم مستطيل كامل" width="1100" height="1100"><div><b>علم مستطيل كامل</b><span>تنفيذ حسب المقاس المطلوب</span></div></div>'+ 
      '<div class="rect-spec-panel"><h3>مواصفات العلم</h3><ul class="rect-spec-list">'+specs.map(item => '<li>'+item+'</li>').join('')+'</ul></div>'+ 
    '</div>'+ 
    '<div class="rect-fabric-note"><span>الخامة</span><b>قماش ترجال تقيل</b></div>'+ 
    '<a class="modal-whatsapp" href="https://wa.me/201102829065?text='+encodeURIComponent("محتاج تفاصيل اكتر عن "+name+" من شركة Excellent")+'" target="_blank">اسأل عن المنتج على واتساب</a>';
  document.getElementById("productModal").classList.add("active");
  document.body.style.overflow="hidden";
}
function closeProductModal(e) {
  if(!e || e.target.classList.contains("modal")) {
    document.getElementById("productModal").classList.remove("active");
    document.body.style.overflow="";
  }
}
document.addEventListener("keydown",e=>{
  if(e.key==="Escape") {
    document.querySelectorAll(".view.active").forEach(v=>v.classList.remove("active"));
    document.getElementById("productModal").classList.remove("active");
    document.body.style.overflow="";
  }
});

/* EXCELLENT: layered browser-back handling for views and product modals. */
(function(){
  let previousSignature = '';
  let suppressPop = false;
  let skipNextDecrease = false;
  const modal = () => document.getElementById('productModal');
  const activeViews = () => Array.from(document.querySelectorAll('.view.active'));
  const signature = () => activeViews().map(el=>el.id).join('|') + '::' + (modal()?.classList.contains('active') ? 'modal' : '');
  const layerCount = () => activeViews().length + (modal()?.classList.contains('active') ? 1 : 0);
  function syncOverflow(){ document.body.style.overflow = layerCount() ? 'hidden' : ''; }
  function dismissTopLayer(){
    const m = modal();
    if(m && m.classList.contains('active')){ m.classList.remove('active'); syncOverflow(); return true; }
    const views = activeViews();
    if(!views.length) return false;
    const top = views[views.length - 1];
    if(top.id === 'featherProductPage'){
      top.classList.remove('active');
      const list = document.getElementById('featherView');
      if(list) list.classList.add('active');
    } else { top.classList.remove('active'); }
    syncOverflow();
    return true;
  }
  // Each open layer adds a history entry. Normal in-page close buttons close immediately and
  // consume their matching entry so it won't unexpectedly close the next layer later.
  // Mutation observer tracks both inline and scripted view/modal openings.
  // Catch programmatic openings too, without requiring changes to every existing inline handler.
  const observer = new MutationObserver(function(){
    const now = signature();
    if(!previousSignature) previousSignature = now;
    if(now !== previousSignature){
      const beforeCount = previousSignature.split('::')[0].split('|').filter(Boolean).length + (previousSignature.endsWith('::modal')?1:0);
      const afterCount = layerCount();
      if(afterCount > beforeCount) {
        history.pushState({excellentLayer:true, signature:now}, '', location.href);
      } else if(afterCount < beforeCount) {
        if(skipNextDecrease) skipNextDecrease = false;
        else if(history.state && history.state.excellentLayer) { suppressPop = true; history.back(); }
      }
      previousSignature = now;
      syncOverflow();
    }
  });
  observer.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});
  window.addEventListener('popstate',function(){
    if(suppressPop){suppressPop=false;return;}
    /* a pop that belongs to the gallery / price sheet must not close a view too */
    if(window.__excellentLayerPopping){window.__excellentLayerPopping=false;return;}
    if(document.documentElement.classList.contains('xlb-open'))return;
    if(dismissTopLayer()){
      skipNextDecrease = true;
      previousSignature = signature();
    }
  });
  document.addEventListener('keydown',function(e){
    if(e.key === 'Escape' && layerCount()){
      e.stopImmediatePropagation();
      dismissTopLayer();
      history.replaceState({excellentLayer:false,signature:signature()},'',location.href);
      previousSignature = signature();
    }
  },true);
  previousSignature = signature();
})();
(function(){
  const map = {
    featherView: 'محتاج تفاصيل اكتر عن اعلام الريشة من شركة Excellent.',
    presidentialView: 'محتاج تفاصيل اكتر عن الاعلام الرئاسية من شركة Excellent.',
    officeView: 'محتاج تفاصيل اكتر عن الاعلام المكتبية من شركة Excellent.',
    sparesView: 'محتاج تفاصيل اكتر عن قطع غيار الاعلام من شركة Excellent.',
    fabricView: 'محتاج تفاصيل اكتر عن اقمشة الاعلام والطباعة من شركة Excellent.',
    rectangularView: 'محتاج تفاصيل اكتر عن الاعلام المستطيلة من شركة Excellent.',
    siteFlagsView: 'محتاج تفاصيل اكتر عن اعلام المواقع والمداخل من شركة Excellent.',
    siteFlagsCompleteView: 'محتاج تفاصيل اكتر عن أعلام المواقع الكاملة من شركة Excellent.',
    siteFlagsFabricView: 'محتاج تفاصيل اكتر عن قماش أعلام المواقع من شركة Excellent.',
    bagFlagsView: 'محتاج تفاصيل اكتر عن أعلام الشنطة من شركة Excellent.',
    lightBoxView: 'محتاج تفاصيل اكتر عن اللايت بوكس من شركة Excellent.'
  };
  const wa = msg => 'https://wa.me/201102829065?text=' + encodeURIComponent(msg);
  const originalOpen = window.openView;
  if (typeof originalOpen === 'function') {
    window.openView = function(id){
      originalOpen(id);
      const floating = document.getElementById('floatingWhatsApp');
      if (floating) floating.href = wa(map[id] || 'محتاج تفاصيل اكتر عن منتجات شركة Excellent.');
      document.querySelectorAll('.context-whatsapp').forEach(a => {
        a.href = wa(map[id] || 'محتاج تفاصيل اكتر عن منتجات شركة Excellent.');
      });
    };
  }
  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('.header-icon.whatsapp, .contact-btn.whatsapp').forEach(a=>{
      a.href=wa('اهلاً، محتاج تفاصيل اكتر عن منتجات شركة Excellent.');
    });
  });
})();
(function(){
  const productPage = document.getElementById('featherProductPageContent');
  const page = document.getElementById('featherProductPage');
  const wa = (name) => 'https://wa.me/201102829065?text=' + encodeURIComponent('محتاج تفاصيل اكتر عن '+name+' من شركة Excellent.');
  function showPage(name, price, specs, index){
    if(!productPage || !page) return;
    const items = [
      ['القماش','مكان صورة القماش ومواصفاته'],
      ['الساري / العمود','مكان صورة الساري او العمود'],
      ['القاعدة','مكان صورة القاعدة'],
      ['الزور','مكان صورة الزور'],
      ['الريشة','مكان صورة الريشة']
    ];
    productPage.innerHTML =
      '<div class="product-page-hero"><div class="product-page-art"><img decoding="async" loading="lazy" src="'+
      (document.querySelector('#featherView .product-visual img')?.src || '')+
      '" alt="علم ريشة من Excellent"></div><div class="product-page-copy"><span class="section-eyebrow">EXCELLENT · FEATHER FLAGS</span><h1>'+name+'</h1><div class="page-price">'+price+'</div><p>ارتفاع اساسي 4 متر. تفاصيل هذه الفئة موضحة ادناه، ويمكن اضافة صور ومواصفات كل مكوّن بعد استلام الصور الحقيقية.</p><a class="design-whatsapp" href="'+wa(name)+'" target="_blank">اسال عن الفئة دي على واتساب ↗</a></div></div>'+
      '<h2 class="modal-spec-heading">مكونات الفئة</h2><div class="component-photo-grid">'+items.map(it=>'<div class="component-photo-card"><div class="component-photo-placeholder">＋</div><b>'+it[0]+'</b><small>'+it[1]+'</small></div>').join('')+'</div>'+
      '<div class="product-page-specs"><h3>المواصفات والسعر</h3><ul>'+specs.map(x=>'<li>'+x+'</li>').join('')+'</ul><p><b>السعر:</b> '+price+'</p></div>'+
      '<button type="button" class="back-to-categories" onclick="closeView(\'featherProductPage\');openView(\'featherView\')">رجوع لباقي الفئات</button>';
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    page.classList.add('active');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  window.openFeatherProductPage = showPage;
  document.addEventListener('click',function(e){
    const btn=e.target.closest('.product .details, .details');
    if(!btn) return;
    const card=btn.closest('.product');
    if(!card || !document.getElementById('featherView')?.contains(card)) return;
    e.preventDefault();
    const name=card.querySelector('h3')?.textContent?.trim() || 'الفئة';
    const price=card.querySelector('.price')?.textContent?.trim() || '';
    const specs=[...card.querySelectorAll('li')].map(li=>li.textContent.trim());
    showPage(name,price,specs,0);
  });
  const floating=document.getElementById('floatingWhatsApp');
  function updateFloating(){
    if(!floating) return;
    const nearBottom=(window.innerHeight+window.scrollY) >= (document.documentElement.scrollHeight-220);
    floating.classList.toggle('is-hidden',nearBottom);
    document.body.classList.toggle('has-floating-whatsapp',!nearBottom);
  }
  window.addEventListener('scroll',updateFloating,{passive:true});
  window.addEventListener('resize',updateFloating);
  document.addEventListener('DOMContentLoaded',updateFloating);
  updateFloating();
})();
(function(){
  const cards = document.querySelectorAll('#featherView .feather-card');
  cards.forEach((card, index) => {
    card.setAttribute('tabindex','0');
    card.setAttribute('role','button');
    card.setAttribute('aria-label','عرض تفاصيل '+(card.querySelector('h3')?.textContent || 'فئة العلم'));
    card.addEventListener('click', function(e){
      if(e.target.closest('button.compare')) return;
      if(e.target.closest('button.details')) return;
      if(typeof window.openFeatherModal === 'function') window.openFeatherModal(index);
    });
    card.addEventListener('keydown', function(e){
      if((e.key==='Enter'||e.key===' ') && !e.target.closest('button')){
        e.preventDefault();
        if(typeof window.openFeatherModal === 'function') window.openFeatherModal(index);
      }
    });
  });
  // A concise, genuine comparison: show only differences between the two adjacent tiers.
  const compareDiffs = [
    'الفرق في القماش والقاعدة: الفئة الأولى قماش ميكروفايبر وقاعدة دائرية مقاس 45×45 سم، والفئة الثانية قماش ترجال تقيل وقاعدة مربعة مقاس 50×50 سم.',
    'الفرق في الزور والقاعدة: الفئة الثانية زور بلاستيك وقاعدة مربعة مقاس 50×50 سم، والفئة الثالثة زور حديد وقاعدة دائرية.',
    'الفرق في الساري والزور والقاعدة والضمان: الفئة الثالثة ساري عادي سمك نصف مللي مع زور حديد وقاعدة دائرية، والفئة الرابعة ساري عمولة مخصوص سمك 1.5 مللي مع زور بلاستيك وقاعدة مربعة، بضمان سنة ضد الكسر.',
    'الفرق في الزور والضمان: الفئة الرابعة زور بلاستيك، والفئة الخامسة زور حديد عمولة مخصوص، والاتنين بضمان سنة ضد الكسر.',
    'الفرق في القماش والريشة والضمان: الفئة الخامسة قماش ترجال تقيل وريشة سلك عادية بضمان سنة ضد الكسر، والفئة السادسة قماش جبردين وريشة نيكل متينة بضمان سنتين ضد الكسر.',
    'الفرق في القاعدة فقط: الفئة السادسة بقاعدة مربعة من خامات مستوردة، والفئة السابعة بقاعدة سبيشيال محملة.'
  ];
  window.toggleCompare = function(i){
    const box=document.getElementById('compare'+i);
    const button=document.querySelector('.compare[onclick="toggleCompare('+i+')"]');
    if(!box || !button) return;
    const wasOpen=box.classList.contains('open');
    document.querySelectorAll('#featherView .compare-box.open').forEach(other=>{
      other.classList.remove('open');
      const otherButton=other.previousElementSibling;
      if(otherButton && otherButton.classList.contains('compare')){
        otherButton.setAttribute('aria-expanded','false');
        const icon=otherButton.querySelector('span'); if(icon) icon.textContent='＋';
      }
    });
    if(wasOpen){box.style.maxHeight='0';button.setAttribute('aria-expanded','false');const icon=button.querySelector('span');if(icon)icon.textContent='＋';return;}
    const data=compareDiffs[i] || '';
    box.innerHTML='<div class="compare-diff">الاختلاف الأساسي</div><p>'+data+'</p>';
    box.classList.add('open');box.style.maxHeight='260px';
    button.setAttribute('aria-expanded','true');const icon=button.querySelector('span');if(icon)icon.textContent='−';
  };
  // Keep a compact icon-only floating WhatsApp action, while the header CTA is explicit.
  const floating=document.getElementById('floatingWhatsApp');
  if(floating){
    floating.setAttribute('aria-label','تواصل معنا واتساب');
    floating.setAttribute('title','تواصل معنا واتساب');
    floating.querySelector('span')?.remove();
  }
  // Back-to-categories button is included directly in the rendered product detail content.
  // Add the explicit WhatsApp CTA to every full-screen view header as well as the home header.
  document.querySelectorAll('.view-header').forEach(header=>{
    if(header.querySelector('.header-whatsapp-cta')) return;
    const link=document.createElement('a');
    link.className='header-icon whatsapp header-whatsapp-cta';
    link.href='https://wa.me/201102829065?text='+encodeURIComponent('أهلاً، محتاج أتواصل مع المبيعات للاستفسار وتنفيذ أوردر');
    link.target='_blank'; link.rel='noopener'; link.setAttribute('aria-label','تواصل معنا واتساب');
    link.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="12" fill="#128C7E"/><path fill="#FFFFFF" d="M19.05 4.94A9.91 9.91 0 0 0 3.3 16.88L2 22l5.24-1.37a9.92 9.92 0 0 0 4.75 1.21h.01a9.92 9.92 0 0 0 7.05-16.9ZM12 20.15h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.81.83-3.03-.2-.31A8.18 8.18 0 1 1 12 20.15Zm4.49-6.13c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.55.13-.16.25-.63.81-.77.98-.14.17-.28.19-.53.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.28.37-.42.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.55-1.33-.75-1.82-.2-.48-.4-.42-.55-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.03 2.59c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.52.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z"/></svg>';
    header.appendChild(link);
  });
  // Global WhatsApp button remains visible in all views and uses the current section context.
  document.querySelectorAll('.header-whatsapp-cta').forEach(a=>{
    a.href='https://wa.me/201102829065?text='+encodeURIComponent('أهلاً، محتاج أتواصل مع المبيعات للاستفسار وتنفيذ أوردر');
  });
})();
(function(){
 const byId=id=>document.getElementById(id);
 const lengthInput=byId('regularFabricLength'), widthInput=byId('regularFabricWidth'), modeInput=byId('regularFabricMode'), error=byId('regularFabricError'), results=byId('regularFabricResults');
 function round5(n){return Math.round(n/5)*5;}
 function calculate(){
  const l=Number(lengthInput.value),w=Number(widthInput.value),mode=modeInput.value;
  if(!Number.isFinite(l)||!Number.isFinite(w)||l<=0||w<=0){error.hidden=!(lengthInput.value||widthInput.value);results.hidden=true;return;}
  error.hidden=true;let strips,meters;
  if(mode==='double'){strips=Math.ceil(Math.min(l,w)/70);meters=Math.max(l,w)/100*strips;}
  else {strips=Math.ceil(w/145);meters=l/100*strips;}
  byId('regularFabricMicrofiber').textContent=round5(meters*135).toLocaleString('en-US')+' جنيه';
  byId('regularFabricTrigal').textContent=round5(meters*145).toLocaleString('en-US')+' جنيه';
  byId('regularFabricGabardine').textContent=round5(meters*185).toLocaleString('en-US')+' جنيه';
  byId('regularFabricCalculationNote').textContent=l+' × '+w+' سم · '+(mode==='double'?'وش وظهر':'وش واحد');results.hidden=false;
 }
 [lengthInput,widthInput].forEach(i=>i.addEventListener('input',calculate));modeInput.addEventListener('change',calculate);
})();
(function(){
 const l= document.getElementById('siteFabricLength'),w=document.getElementById('siteFabricWidth'),mode=document.getElementById('siteFabricMode'),err=document.getElementById('siteFabricError'),res=document.getElementById('siteFabricResults');
 function round5(n){return Math.round(n/5)*5;}
 function calculate(){const a=Number(l.value),b=Number(w.value),m=mode.value;if(!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<=0){err.hidden=!(l.value||w.value);res.hidden=true;return;}err.hidden=true;let strips,meters;if(m==='double'){strips=Math.ceil(Math.min(a,b)/70);meters=Math.max(a,b)/100*strips;}else{strips=Math.ceil(b/145);meters=a/100*strips;}document.getElementById('siteFabricPrice').textContent=round5(meters*215).toLocaleString('en-US')+' جنيه';document.getElementById('siteFabricNote').textContent=a+' × '+b+' سم · '+(m==='double'?'وش وظهر':'وش واحد');res.hidden=false;}
 [l,w].forEach(i=>i.addEventListener('input',calculate));mode.addEventListener('change',calculate);
})();
(()=>{
 const wrap=document.getElementById('excellentWelcomeVideoWrap'); if(!wrap)return;
 const video=wrap.querySelector('video'), indicator=wrap.querySelector('.hero-video-toggle-indicator');
 const soundBtn=document.getElementById('excellentVideoSoundToggle'), progress=document.getElementById('excellentVideoProgress'), progressFill=document.getElementById('excellentVideoProgressFill'); if(!soundBtn||!progress)return;
 const updateSound=()=>{soundBtn.classList.toggle('is-hidden',!video.muted);soundBtn.setAttribute('aria-label',video.muted?'تشغيل الصوت':'');soundBtn.title=video.muted?'تشغيل الصوت':'';};
 const updateProgress=()=>{if(video.duration&&isFinite(video.duration)){let pct=video.currentTime/video.duration*100;progressFill.style.width=pct+'%';progress.setAttribute('aria-valuenow',Math.round(pct));}};
 const seekAt=e=>{if(!video.duration||!isFinite(video.duration))return;const r=progress.getBoundingClientRect();const target=Math.max(0,Math.min(1,((e.clientX-r.left)/r.width))*video.duration);try{if(typeof video.fastSeek==='function')video.fastSeek(target);else video.currentTime=target;}catch(_){video.currentTime=target;}updateProgress();};
 const setPaused=()=>{wrap.classList.add('is-paused');indicator.textContent='▶'};
 const setPlaying=()=>{wrap.classList.remove('is-paused');indicator.textContent='Ⅱ'};
 const togglePlayback=()=>{if(video.paused){if(video.ended||(isFinite(video.duration)&&video.currentTime>=video.duration-0.15)){try{video.currentTime=0;}catch(_){}}video.play().then(setPlaying).catch(setPaused);}else{video.pause();setPaused();}};
 wrap.addEventListener('click',e=>{if(e.target.closest('#excellentVideoSoundToggle')||e.target.closest('#excellentVideoProgress'))return;togglePlayback();});
 wrap.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();togglePlayback();}});
 soundBtn.addEventListener('click',e=>{e.stopPropagation();video.muted=false;updateSound();if(video.paused){video.play().then(setPlaying).catch(setPaused);}});
 progress.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();seekAt(e);progress.setPointerCapture?.(e.pointerId);});
 progress.addEventListener('pointermove',e=>{if(progress.hasPointerCapture?.(e.pointerId)||e.buttons===1)seekAt(e);});
 progress.addEventListener('keydown',e=>{if(!video.duration)return;if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();video.currentTime=Math.min(video.duration,video.currentTime+5);}else if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();video.currentTime=Math.max(0,video.currentTime-5);}});
 video.addEventListener('timeupdate',updateProgress);video.addEventListener('durationchange',updateProgress);video.addEventListener('loadedmetadata',updateProgress);
 video.addEventListener('play',setPlaying); video.addEventListener('pause',setPaused); video.addEventListener('ended',setPaused); video.addEventListener('volumechange',updateSound);
 document.addEventListener('click',e=>{const t=e.target.closest('[onclick*="openView"], [onclick*="closeView"], [onclick*="showView"]');if(t && !wrap.contains(t)){video.pause();setPaused();}});
 video.loop=false; video.muted=true; updateSound(); video.play().catch(setPaused);
 /* no loop: hold the last frame when it finishes */
 video.addEventListener('ended',()=>{try{video.pause();}catch(_){}setPaused();});
 /* pause when the video leaves the viewport */
 if('IntersectionObserver' in window){try{new IntersectionObserver(es=>{es.forEach(en=>{if(!en.isIntersecting&&!video.paused){video.pause();setPaused();}});},{threshold:0.2}).observe(wrap);}catch(_){}}
 /* pause on the first real scroll */
 let __scrolled=false;
 window.addEventListener('scroll',()=>{const y=window.scrollY||document.documentElement.scrollTop||0;if(!__scrolled&&y>40){__scrolled=true;if(!video.paused){video.pause();setPaused();}}},{passive:true});
})();
document.addEventListener('click', async function(e){
 const btn=e.target.closest('[data-copy-phone]');
 if(!btn)return;
 const number=btn.getAttribute('data-copy-phone');
 try{
   if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(number);}
   else{
     const temp=document.createElement('textarea');temp.value=number;temp.style.position='fixed';temp.style.opacity='0';document.body.appendChild(temp);temp.select();document.execCommand('copy');temp.remove();
   }
   btn.classList.add('copied');btn.textContent='✓';
   setTimeout(()=>{btn.classList.remove('copied');btn.textContent='⧉';},1300);
 }catch(err){alert('تعذر نسخ الرقم. يرجى نسخه يدويًا: '+number);}
});
(function(){
  var WA='https://wa.me/201102829065';
  function wa(msg){return WA+'?text='+encodeURIComponent(msg);}
  function track(){try{if(window.clarity)window.clarity('event','whatsapp_click');}catch(e){}}
  /* every WhatsApp tap is a conversion event in Clarity */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"],a[href*="whatsapp.com/send"],[data-wa-cta]');
    if(a) track();
  },true);

  /* Funnel steps before the WhatsApp tap: category opened, product opened.
     Without these Clarity only sees the WhatsApp click, so the drop-off above it is invisible. */
  function funnelEvent(name,label){
    try{ if(!window.clarity) return; if(label) window.clarity('set',name,label); window.clarity('event',name); }catch(e){}
  }
  document.addEventListener('click',function(e){
    var cat=e.target.closest('.category,[onclick*="openView"]');
    if(cat){
      var h=cat.querySelector('h3,b,strong');
      funnelEvent('category_click',(h||cat).textContent.replace(/\s+/g,' ').trim().slice(0,40));
      return;
    }
    var prod=e.target.closest('.product,.feather-card,.site-flags-tier');
    if(prod && e.target.closest('button,img,.product-info,.unified-product-info')){
      var ph=prod.querySelector('h3');
      funnelEvent('product_open',ph?ph.textContent.replace(/\s+/g,' ').trim().slice(0,40):'');
    }
  },true);

  /* ---------- product image gallery ---------- */
  var ov=document.getElementById('xlbOverlay');
  if(ov){
    var imgEl=document.getElementById('xlbImg'),
        stage=document.getElementById('xlbStage'),
        countEl=document.getElementById('xlbCount'),
        nameEl=document.getElementById('xlbName'),
        waEl=document.getElementById('xlbWa'),
        prevBtn=document.getElementById('xlbPrev'),
        nextBtn=document.getElementById('xlbNext'),
        closeBtn=document.getElementById('xlbClose'),
        zoomBtn=document.getElementById('xlbZoom');
    var items=[],idx=0,opener=null,scale=1,tx=0,ty=0,pointers={},pinchStart=0,pinchScale=1,dragStart=null,moved=false;
    var xlbPushed=false;
    [prevBtn,nextBtn,countEl].forEach(function(el){if(el){el.style.setProperty('display','none','important');}});

    function nameFor(im){
      var card=im.closest('.product,article,.unified-product-card,.added-product-visual,.product-visual');
      var h3=card&&card.querySelector('h3');
      var t=h3?h3.textContent.trim():'';
      if(!t){var p=im.closest('.view');var h=p&&p.querySelector('h2');t=h?h.textContent.trim():'';}
      return t||(im.getAttribute('alt')||'');
    }
    function collect(im){
      var scope=im.closest('.product-grid,.feather-grid,.presidential-extra-grid,.site-flags-grid,.product-page-content')||
                im.closest('.view')||document;
      var pool=[],seenCard=[],seenSrc={};
      /* one entry per product card so the arrows walk the catalog */
      Array.prototype.forEach.call(scope.querySelectorAll('.product,.unified-product-card,article'),function(card){
        if(seenCard.indexOf(card)>-1)return; seenCard.push(card);
        var i=card.querySelector('img'); if(!i)return;
        var s=i.getAttribute('src'); if(!s)return;
        if(seenSrc[s])return; seenSrc[s]=1;
        pool.push({src:s,alt:i.getAttribute('alt')||'',name:nameFor(i)});
      });
      if(pool.length<2){
        pool=[];seenSrc={};
        Array.prototype.forEach.call(scope.querySelectorAll('img'),function(i){
          var s=i.getAttribute('src'); if(!s||seenSrc[s])return;
          if(i.closest('#xlbOverlay,#productModal'))return;
          seenSrc[s]=1; pool.push({src:s,alt:i.getAttribute('alt')||'',name:nameFor(i)});
        });
      }
      if(!pool.length){pool=[{src:im.getAttribute('src'),alt:im.getAttribute('alt')||'',name:nameFor(im)}];}
      return pool;
    }
    function apply(){
      imgEl.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')';
      stage.classList.toggle('zoomed',scale>1.01);
    }
    function reset(){scale=1;tx=0;ty=0;apply();}
    function render(){
      var it=items[idx]||{};
      imgEl.src=it.src||'';imgEl.alt=it.alt||'';
      countEl.textContent='';
      nameEl.textContent=it.name||'';
      waEl.href=wa('محتاج تفاصيل عن '+(it.name||'المنتج')+' من شركة Excellent');
      reset();
      var single=items.length<2;
      prevBtn.disabled=single;nextBtn.disabled=single;
    }
    function open(im){
      /* one image only: no arrows, no swipe, no counter */
      try{if(window.clarity)window.clarity('event','product_click');}catch(e){}
      items=[{src:im.getAttribute('src'),alt:im.getAttribute('alt')||'',name:nameFor(im)}];
      idx=0;
      opener=im;
      ov.hidden=false;document.documentElement.classList.add('xlb-open');
      document.body.style.overflow='hidden';
      if(!xlbPushed){xlbPushed=true;try{history.pushState({excellentXlb:true},'',location.href);}catch(e){}}
      render();
      try{closeBtn.focus({preventScroll:true});}catch(e){}
    }
    function close(skipHistory){
      ov.hidden=true;document.documentElement.classList.remove('xlb-open');
      document.body.style.overflow='';
      imgEl.removeAttribute('src');reset();
      if(opener&&opener.focus){try{opener.focus({preventScroll:true});}catch(e){}}
      if(!skipHistory&&xlbPushed){xlbPushed=false;window.__excellentLayerPopping=true;try{history.back();}catch(e){}}
    }
    window.addEventListener('popstate',function(){
      if(xlbPushed&&!ov.hidden){xlbPushed=false;close(true);}
    });
    function step(d){
      if(items.length<2)return;
      idx=(idx+d+items.length)%items.length;render();
    }
    function zoomAt(cx,cy){
      var r=stage.getBoundingClientRect();
      if(scale>1.01){scale=1;tx=0;ty=0;}
      else{
        scale=2.4;
        var ox=((cx-r.left)/r.width)*100,oy=((cy-r.top)/r.height)*100;
        imgEl.style.transformOrigin=ox+'% '+oy+'%';
        tx=0;ty=0;
      }
      apply();
    }
    document.addEventListener('click',function(e){
      var im=e.target;
      if(!im||im.tagName!=='IMG')return;
      if(im.closest('#xlbOverlay'))return;
      if(im.closest('#productModal'))return;
      if(im.closest('a'))return;
      if(!im.closest('.view,.product-grid,.product,.unified-product-card,.added-product-visual,.product-visual,.feather-grid,.site-flags-grid'))return;
      e.preventDefault();
      e.stopPropagation();
      open(im);
    },true);
    /* tapping a product card body does what the card's own button does */
    document.addEventListener('click',function(e){
      var card=e.target.closest('.product,.unified-product-card,.site-flags-tier');
      if(!card)return;
      if(e.target.tagName==='IMG')return;
      if(e.target.closest('a,button,.pres-option-row,.fabric-price-row,.site-flags-price-options>div'))return;
      var det=card.querySelector('button.details,.details');
      if(det){e.preventDefault();det.click();}
    },false);
    closeBtn.addEventListener('click',close);
    prevBtn.addEventListener('click',function(){step(-1);});
    nextBtn.addEventListener('click',function(){step(1);});
    zoomBtn.addEventListener('click',function(){var r=stage.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2);});
    stage.addEventListener('dblclick',function(e){zoomAt(e.clientX,e.clientY);});
    stage.addEventListener('pointerdown',function(e){
      pointers[e.pointerId]={x:e.clientX,y:e.clientY};
      var n=Object.keys(pointers).length;
      if(n===1){dragStart={x:e.clientX,y:e.clientY,tx:tx,ty:ty};moved=false;}
      if(n===2){var k=Object.keys(pointers);var a=pointers[k[0]],b=pointers[k[1]];pinchStart=Math.hypot(a.x-b.x,a.y-b.y);pinchScale=scale;}
      try{stage.setPointerCapture(e.pointerId);}catch(err){}
    });
    stage.addEventListener('pointermove',function(e){
      if(!pointers[e.pointerId])return;
      pointers[e.pointerId]={x:e.clientX,y:e.clientY};
      var n=Object.keys(pointers).length;
      if(n===2&&pinchStart){
        var k=Object.keys(pointers),a=pointers[k[0]],b=pointers[k[1]];
        var d=Math.hypot(a.x-b.x,a.y-b.y);
        scale=Math.max(1,Math.min(4,pinchScale*(d/pinchStart)));
        apply();moved=true;return;
      }
      if(n===1&&dragStart){
        var dx=e.clientX-dragStart.x,dy=e.clientY-dragStart.y;
        if(Math.abs(dx)>6||Math.abs(dy)>6)moved=true;
        if(scale>1.01){tx=dragStart.tx+dx;ty=dragStart.ty+dy;apply();}
      }
    });
    function endPointer(e){
      var wasSingle=Object.keys(pointers).length===1;
      delete pointers[e.pointerId];
      if(Object.keys(pointers).length===0){
        if(pinchStart){pinchStart=0;if(scale<1.05)reset();}
        if(dragStart){
          var dx=e.clientX-dragStart.x,dy=e.clientY-dragStart.y;
          if(scale<=1.01&&wasSingle&&Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)){
            step(dx<0?1:-1);
          }else if(!moved&&scale<=1.01){
            zoomAt(e.clientX,e.clientY);
          }
        }
        dragStart=null;
      }
    }
    stage.addEventListener('pointerup',endPointer);
    stage.addEventListener('pointercancel',endPointer);
    document.addEventListener('keydown',function(e){
      if(ov.hidden)return;
      if(e.key==='Escape'){e.preventDefault();close();}
      else if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}
      else if(e.key==='ArrowRight'){e.preventDefault();step(1);}
      else if(e.key==='+'||e.key==='='){var r=stage.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2);}
    });
  }

  /* ---------- WhatsApp option sheet ---------- */
  var sheet=document.getElementById('xwaSheet');
  if(sheet){
    var sub=document.getElementById('xwaSub'),go=document.getElementById('xwaGo'),lastFocus=null;
    var sheetPushed=false;
    function ctx(el){
      var card=el.closest('.product,article,.site-flags-tier,.fabric-standard-prices,.regular-fabric-standard-prices,.pres-option-row')||el.closest('section');
      var name='';
      var h3=el.closest('.product,article,.site-flags-tier')&&el.closest('.product,article,.site-flags-tier').querySelector('h3');
      if(h3)name=h3.textContent.trim();
      var row=el.closest('.pres-option-row,.fabric-price-row');
      var opt='';
      if(row){var s=row.querySelector('span,small');if(s)opt=s.textContent.trim();}
      var head=el.closest('.fabric-standard-prices,.regular-fabric-standard-prices');
      if(head){var hd=head.querySelector('.fabric-price-heading,div');if(hd)opt=(opt?opt+' · ':'')+hd.textContent.trim();}
      return {name:name,opt:opt};
    }
    function openSheet(el){
      var c=ctx(el);
      var detail=[c.name,c.opt].filter(Boolean).join(' — ');
      sub.textContent=detail||'ابعتلنا على واتساب وفريقنا يحددلك السعر.';
      go.href=wa('محتاج تفاصيل عن '+(detail||'منتجات شركة Excellent'));
      lastFocus=document.activeElement;
      sheet.hidden=false;document.documentElement.classList.add('xlb-open');
      try{go.focus({preventScroll:true});}catch(e){}
      if(!sheetPushed){sheetPushed=true;try{history.pushState({excellentSheet:true},'',location.href);}catch(e){}}
    }
    function closeSheet(skipHistory){
      sheet.hidden=true;
      if(!ov||ov.hidden)document.documentElement.classList.remove('xlb-open');
      if(lastFocus&&lastFocus.focus){try{lastFocus.focus({preventScroll:true});}catch(e){}}
      if(!skipHistory&&sheetPushed){sheetPushed=false;window.__excellentLayerPopping=true;try{history.back();}catch(e){}}
    }
    document.addEventListener('click',function(e){
      if(e.target.closest('[data-xwa-close]')){closeSheet();return;}
      if(e.target.closest('#xwaSheet'))return;
      var t=e.target.closest('[data-wa-price],.pres-option-row,.fabric-price-row,.site-flags-price-options>div');
      if(!t)return;
      e.preventDefault();
      openSheet(t);
    },false);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden)closeSheet();});
    window.addEventListener('popstate',function(){
      if(sheetPushed&&!sheet.hidden){sheetPushed=false;closeSheet(true);}
    });
  }

  /* ---------- sticky header: logo returns home ---------- */
  var logo=document.querySelector('.brand-logo');
  if(logo){
    logo.setAttribute('aria-label','EXCELLENT - الصفحة الرئيسية');
    logo.addEventListener('click',function(e){
      e.preventDefault();
      try{
        document.querySelectorAll('.view.active').forEach(function(v){v.classList.remove('active');});
        var pm=document.getElementById('productModal');if(pm)pm.classList.remove('active');
        document.body.style.overflow='';
        if(history.state&&history.state.excellentViewLayer){history.replaceState(null,'',location.pathname);}
      }catch(err){}
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
  /* ---------- keep the old lowercase handler name working ---------- */
  try{if(window.openView&&!window.openview)window.openview=window.openView;}catch(e){}
})();

/* ---------- compact sticky header on scroll (2026-12-16) ---------- */
(function(){
  var header=document.querySelector('.header');
  if(!header||header.dataset.compactHooked) return;
  header.dataset.compactHooked='1';
  var compact=false;
  function updateHeader(){
    var y=window.pageYOffset||document.documentElement.scrollTop||0;
    var next=y>60;
    if(next!==compact){compact=next;header.classList.toggle('is-compact',next);}
  }
  window.addEventListener('scroll',updateHeader,{passive:true});
  updateHeader();
})();

/* Keep the new button styling scoped to the added WhatsApp shortcuts. */
(function addExcellentQuickWhatsAppStyles() {
  const style = document.createElement("style");
  style.textContent = `
.excellent-quick-actions{display:flex;align-items:center;gap:8px;width:100%;margin-top:8px;box-sizing:border-box}
.excellent-quick-actions>.details,.excellent-quick-actions>.price-wa-link{flex:1 1 auto;min-width:0;width:auto;margin-top:0;margin-bottom:0;box-sizing:border-box;white-space:normal}
.excellent-quick-wa{display:inline-flex;align-items:center;justify-content:center;flex:0 0 38px;width:38px;height:38px;min-width:38px;min-height:38px;box-sizing:border-box;padding:0;border:1px solid #1da851;border-radius:10px;background:#128C7E;color:#fff;text-decoration:none;line-height:1;-webkit-tap-highlight-color:transparent}
.excellent-quick-wa svg{display:block;width:20px;height:20px}
.excellent-quick-wa:hover{filter:brightness(.96)}
.excellent-quick-wa:active{transform:scale(.97)}
.excellent-quick-wa:focus-visible{outline:3px solid #2868b2;outline-offset:2px}
.feather-card-quick-actions{gap:8px;margin-top:0}
.feather-card-quick-actions>.details{flex:0 0 calc(75% - 6px);width:auto;min-width:0;margin:0;box-sizing:border-box;white-space:normal}
.feather-card-quick-actions>.excellent-quick-wa{flex:0 0 calc(25% - 2px);width:auto;min-width:44px;height:44px;min-height:44px;border-radius:10px}
.pres-option-row>.excellent-quick-wa,.fabric-price-row>.excellent-quick-wa{flex:0 0 34px;width:34px;height:34px;min-width:34px;min-height:34px;border-radius:9px}
#presidentialView .pres-option-row>span:first-of-type{flex:1 1 auto;min-width:0}
#presidentialView .pres-option-row>.price-wa-link{flex:1 1 auto;min-width:0;white-space:normal;text-align:center;justify-content:center}
.fabric-price-row>span{flex:1 1 auto;min-width:0}
.fabric-price-row>b{flex:0 0 auto}
.site-flags-price-options>div{position:relative;padding-left:50px}
.site-flags-price-options>div>.excellent-quick-wa{position:absolute;left:8px;top:50%;transform:translateY(-50%);flex:0 0 34px;width:34px;height:34px;min-width:34px;min-height:34px;border-radius:9px}
.site-flags-quick-actions{margin-top:12px}
@media(max-width:340px){.feather-card-quick-actions{gap:8px}.feather-card-quick-actions>.excellent-quick-wa{min-width:42px}}
@media(max-width:560px){#rectangularView .excellent-quick-actions{flex-direction:column;align-items:flex-start;gap:6px}#rectangularView .excellent-quick-actions>.details{flex:0 0 auto;width:100%}}
`;
  document.head.appendChild(style);
})();
/* Small, product-specific WhatsApp shortcuts for the product cards. */
(function addExcellentProductWhatsAppShortcuts() {
  const phone = "201102829065";
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5a9.5 9.5 0 0 0-8 14.6L3 21l4.1-1.1A9.5 9.5 0 1 0 12 2.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.1 7.4c-.5 0-.9.7-.9 1.2 0 2.5 3.6 6.2 6.1 7 .7.2 1.1-.3 1.4-.9l.3-.9-2.3-1.1-1.1 1c-1.1-.6-1.9-1.4-2.5-2.5l.8-1.2-1.1-2.1-.7-.5Z" fill="currentColor"/></svg>';
  const waUrl = message => "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  const clean = value => (value || "").replace(/\s+/g, " ").trim();

  function itemName(element) {
    const card = element.closest(".product, article, .site-flags-tier, .feather-card");
    const heading = card && card.querySelector("h3");
    return clean(heading && heading.textContent) || "المنتج";
  }

  function makeLink(name, message, extraClass) {
    const link = document.createElement("a");
    link.className = "excellent-quick-wa" + (extraClass ? " " + extraClass : "");
    link.href = waUrl(message);
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", "اسأل عن " + name + " على واتساب");
    link.title = "واتساب: " + name;
    link.innerHTML = icon;
    return link;
  }

  function directPriceMessage(element) {
    const card = element.closest(".product, article, .site-flags-tier, .fabric-standard-prices, .regular-fabric-standard-prices, .pres-option-row") || element.closest("section");
    const headingScope = element.closest(".product, article, .site-flags-tier");
    const heading = headingScope && headingScope.querySelector("h3");
    const name = clean(heading && heading.textContent);
    const row = element.closest(".pres-option-row, .fabric-price-row");
    let option = "";
    if (row) {
      const label = row.querySelector("span, small");
      if (label) option = clean(label.textContent);
    }
    const priceGroup = element.closest(".fabric-standard-prices, .regular-fabric-standard-prices");
    if (priceGroup) {
      const groupHeading = priceGroup.querySelector(".fabric-price-heading, div");
      if (groupHeading) option = (option ? option + " · " : "") + clean(groupHeading.textContent);
    }
    const detail = [name, option].filter(Boolean).join(" — ");
    return "محتاج تفاصيل عن " + (detail || "منتجات شركة Excellent");
  }

  function addRowLink(row, name, message) {
    if (Array.from(row.children).some(child => child.classList && child.classList.contains("excellent-quick-wa"))) return;
    row.appendChild(makeLink(name, message));
  }

  function addButtonBeside(button, name, message, rowClass) {
    if (!button || button.dataset.excellentQuickWaAdded === "1") return;
    const parent = button.parentNode;
    if (!parent) return;
    const actions = document.createElement("div");
    actions.className = rowClass || "excellent-quick-actions";
    parent.insertBefore(actions, button);
    actions.appendChild(button);
    actions.appendChild(makeLink(name, message));
    button.dataset.excellentQuickWaAdded = "1";
  }

  function addCardLink(card, name, message) {
    if (card.dataset.excellentQuickWaReady === "1") return;
    const host = card.querySelector(".product-info, .product-body") || card;
    const actions = document.createElement("div");
    actions.className = "excellent-quick-actions";
    actions.appendChild(makeLink(name, message));
    host.appendChild(actions);
    card.dataset.excellentQuickWaReady = "1";
  }

  /* Keep the seven feather-tier buttons in the requested 75/25 row. */
  document.querySelectorAll("#featherView .feather-card").forEach((card, index) => {
    const detailButton = card.querySelector("button.details");
    const tier = feather[index];
    if (!detailButton || !tier) return;
    const name = tier.name;
    addButtonBeside(
      detailButton,
      name,
      "محتاج تفاصيل اكتر عن " + name + " من شركة Excellent — " + tier.price,
      "excellent-quick-actions feather-card-quick-actions"
    );
  });

  /* Reuse the existing price-sheet wording for each selectable option. */
  document.querySelectorAll(".pres-option-row, .fabric-price-row").forEach(row => {
    const name = itemName(row);
    addRowLink(row, name, directPriceMessage(row));
  });
  document.querySelectorAll(".site-flags-price-options > div").forEach(option => {
    const name = itemName(option);
    addRowLink(option, name, directPriceMessage(option));
  });

  /* Standalone price triggers use the same message as the current price sheet. */
  document.querySelectorAll("[data-wa-price]").forEach(trigger => {
    if (trigger.closest(".pres-option-row, .fabric-price-row")) return;
    const name = itemName(trigger);
    addButtonBeside(trigger, name, directPriceMessage(trigger));
  });

  /* Product cards with an existing details flow keep that flow's exact wording. */
  document.querySelectorAll(".product").forEach(card => {
    const name = itemName(card);
    const detailButton = card.querySelector("button.details");
    if (detailButton && detailButton.dataset.excellentQuickWaAdded !== "1") {
      const existingAction = detailButton.getAttribute("onclick") || "";
      const message = existingAction.indexOf("openRectProduct") >= 0
        ? "محتاج تفاصيل اكتر عن " + name + " من شركة Excellent"
        : "اريد تفاصيل " + name;
      addButtonBeside(detailButton, name, message);
      return;
    }
    const hasOptionLinks = card.querySelector(".pres-option-row .excellent-quick-wa, .fabric-price-row .excellent-quick-wa");
    const hasPriceTrigger = card.querySelector("[data-wa-price]");
    if (hasOptionLinks || hasPriceTrigger) return;
    addCardLink(card, name, "اريد تفاصيل " + name);
  });

  /* Flag-site tiers without size options still get their own WhatsApp shortcut. */
  document.querySelectorAll(".site-flags-tier").forEach(tier => {
    if (tier.querySelector(".site-flags-price-options > div")) return;
    const name = itemName(tier);
    if (tier.querySelector(".excellent-quick-wa")) return;
    const actions = document.createElement("div");
    actions.className = "excellent-quick-actions site-flags-quick-actions";
    actions.appendChild(makeLink(name, "محتاج تفاصيل عن " + name));
    tier.appendChild(actions);
  });

  /* Card action styles ship with the script so a single file carries the whole system. */
  (function addCardActionStyles() {
    if (document.getElementById("ex-card-actions-css")) return;
    const style = document.createElement("style");
    style.id = "ex-card-actions-css";
    style.textContent = "\n/* one primary WhatsApp action per card \u2014 approved 2026-12-28 */\n.ex-primary{display:flex!important;align-items:center;justify-content:center;gap:8px;width:100%!important;min-height:46px!important;height:46px!important;border-radius:12px!important;background:#128C7E!important;color:#fff!important;font-weight:800!important;font-size:13px!important;line-height:1.1!important;text-align:center;text-decoration:none!important;border:1px solid #0e6f64!important;box-shadow:0 6px 14px rgba(18,140,126,.20),inset 0 1px 0 rgba(255,255,255,.22)!important;letter-spacing:0!important;padding:0 12px!important;box-sizing:border-box!important;white-space:nowrap;margin:0!important;cursor:pointer}\n.ex-primary svg{width:16px;height:16px;flex:0 0 16px;opacity:.95}\n.ex-primary:hover{filter:brightness(1.05)}\n.ex-primary:active{transform:scale(.99)}\n.ex-secondary{display:flex!important;align-items:center;justify-content:center;gap:8px;width:100%!important;min-height:46px!important;height:46px!important;border-radius:12px!important;background:linear-gradient(180deg,#6d4c2c,#4e3520)!important;color:#fff!important;font-weight:800!important;font-size:13px!important;line-height:1.1!important;text-align:center;text-decoration:none!important;border:1px solid #432d1b!important;box-shadow:0 6px 14px rgba(74,48,29,.16),inset 0 1px 0 rgba(255,255,255,.16)!important;letter-spacing:0!important;padding:0 12px!important;box-sizing:border-box!important;margin:0!important;cursor:pointer}\n.ex-secondary:before,.ex-secondary:after{display:none!important}\n.ex-card-actions{display:flex!important;flex-direction:column!important;gap:8px!important;width:100%!important;margin-top:14px!important;box-sizing:border-box}\n.ex-card-actions>*{margin:0!important;width:100%!important;max-width:100%!important;flex:0 0 auto!important;box-sizing:border-box!important}\n/* option rows: plain text rows with a hairline divider, not grey boxes */\n.pres-option-row{display:flex!important;align-items:center;justify-content:space-between;gap:10px;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:9px 0!important;margin:0!important;min-height:0!important;border-bottom:1px solid rgba(107,84,56,.16)!important}\n.pres-option-row:first-child{border-top:1px solid rgba(107,84,56,.16)!important}\n.pres-option-row:last-child{border-bottom:0!important}\n.pres-option-row>span{flex:1 1 auto;min-width:0;font-weight:600;opacity:.9}\n.pres-option-row>b,.pres-option-row>strong{flex:0 0 auto;white-space:nowrap;font-weight:800}\n/* retired shortcuts: never render */\n.excellent-quick-wa,.price-wa-link{display:none!important}\n.site-flags-price-options>div{padding-left:0!important}\n\n/* floating WhatsApp clearance \u2014 derived from the button's own size + safe-area inset */\n:root{--ex-fab-h:54px;--ex-fab-inset:18px;--ex-fab-clear:calc(var(--ex-fab-h) + var(--ex-fab-inset) + 30px + env(safe-area-inset-bottom,0px))}\n.view-content{padding-bottom:var(--ex-fab-clear)!important}\nbody.has-floating-whatsapp{padding-bottom:var(--ex-fab-clear)!important}\n.modal-card{padding-bottom:calc(var(--ex-fab-h) + 30px + env(safe-area-inset-bottom,0px))!important}\nfooter{padding-bottom:calc(22px + var(--ex-fab-h) + env(safe-area-inset-bottom,0px))!important}\n@media(max-width:700px){.header-icon{width:34px!important;height:34px!important;flex:0 0 34px!important}.header-icon svg{width:15px!important;height:15px!important}}\n/* section intro reads as text, not as a pressable card */\n.site-flags-choice-intro{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0 0 4px!important;max-width:none!important;overflow:visible!important;cursor:auto!important}\n.site-flags-choice-intro:before,.site-flags-choice-intro:after{display:none!important}\n.site-flags-choice-intro .site-flags-eyebrow{display:block;padding:0!important;border:0!important;background:none!important;border-radius:0!important;color:#8b6744!important;font-size:12px!important;font-weight:800;letter-spacing:.06em}\n/* the two real choices look pressable */\n.site-flags-choice-grid{align-items:stretch}\n.site-flags-choice-card{height:100%!important;border:1px solid rgba(107,84,56,.32)!important;background:#fffdf8!important;border-radius:18px!important;box-shadow:0 10px 24px rgba(74,48,29,.07)!important;transition:transform .12s ease,box-shadow .18s ease,border-color .18s ease!important}\n.site-flags-choice-card:hover{border-color:rgba(107,84,56,.55)!important;box-shadow:0 14px 28px rgba(74,48,29,.12)!important;transform:translateY(-2px)}\n.site-flags-choice-card:active{transform:scale(.985)!important;transition-duration:120ms!important}\n.site-flags-choice-link{display:inline-flex!important;align-items:center!important;gap:8px!important;color:#6d4c2c!important;font-weight:800!important}\n.ex-chev{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#6d4c2c;color:#fff;font-size:13px;line-height:1;flex:0 0 26px;animation:exChevNudge 4s ease-in-out infinite}\n@keyframes exChevNudge{0%,82%,100%{transform:translateX(0)}90%{transform:translateX(-4px)}}\n@media(prefers-reduced-motion:reduce){.ex-chev{animation:none!important}.site-flags-choice-card{transition:none!important}}\n\n@media(max-width:700px){.view-header .header-icon{width:32px!important;height:32px!important;flex:0 0 32px!important}.view-header .header-icon svg{width:15px!important;height:15px!important}}\n";
    document.head.appendChild(style);
  })();

  /* One primary WhatsApp action per card. Replaces the retired per-row shortcuts. */
  (function buildCardActions() {
    const fillIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.1-1.1l-.3-.2-2.6.7.7-2.5-.2-.3A8 8 0 0 1 12 4Zm-2.6 4.2c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2s.8 2.3 1 2.5c.1.2 1.6 2.6 4 3.5 1.9.7 2.3.6 2.7.5.5 0 1.4-.5 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.2-.7-.6-1.1-1.3-1.2-1.5-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3.2-.5 0-.1 0-.3-.1-.4l-.7-1.7c-.2-.4-.3-.4-.5-.4h-.4Z"/></svg>';
    const priceNote = /يحدد السعر|السعر عبر الواتساب|السعر يحدد/;
    const cardName = card => {
      const heading = card.querySelector("h3");
      return clean(heading && heading.textContent) || "منتجات شركة Excellent";
    };
    /* Single source of truth for the WhatsApp button label: a visible price means "talk to us",
       no price means "ask for the price". Every renderer must call this. */
    const priceRe = /\d[\d,\.]*\s*ج/;
    const priceLabel = card => (priceRe.test(card.textContent || "") ? "تواصل واتساب" : "السعر عبر الواتساب");

    document.querySelectorAll(".excellent-quick-wa, .price-wa-link").forEach(el => el.remove());

    document.querySelectorAll(".product, .feather-card, .site-flags-tier").forEach(card => {
      try {
        card.querySelectorAll(".ex-card-actions").forEach(el => el.remove());
        const name = cardName(card);
        const label = priceLabel(card);
        const priced = label === "تواصل واتساب";
        if (!priced) {
          card.querySelectorAll("strong, b").forEach(el => {
            if (priceNote.test(clean(el.textContent))) el.remove();
          });
        }
        /* a row that only repeats the card title adds nothing — drop it */
        card.querySelectorAll(".pres-option-row, .fabric-price-row, .site-flags-price-options > div").forEach(row => {
          const label2 = row.querySelector("span, small");
          if (!label2) return;
          const labelText = clean(label2.textContent);
          if (labelText !== name) return;
          const rest = clean(clean(row.textContent).split(labelText).join(" "));
          if (/\d/.test(rest)) return;
          row.remove();
        });
        const details = card.querySelector("button.details, a.details, .details");
        const wrap = document.createElement("div");
        wrap.className = "ex-card-actions";
        const primary = document.createElement("a");
        primary.className = "ex-primary";
        primary.href = waUrl("محتاج تفاصيل عن " + name);
        primary.target = "_blank";
        primary.rel = "noopener";
        primary.setAttribute("aria-label", (priced ? "تواصل واتساب بخصوص " : "اسأل عن سعر ") + name);
        primary.innerHTML = fillIcon + "<span>" + label + "</span>";
        wrap.appendChild(primary);
        if (details) {
          details.classList.add("ex-secondary");
          wrap.appendChild(details);
        }
        const host = card.querySelector(".product-info, .unified-product-info, .product-body") || card;
        host.appendChild(wrap);
      } catch (error) {
        /* a single card must never break the page */
      }
    });

    /* Drop the empty wrappers the retired shortcuts left behind. */
    document.querySelectorAll(".excellent-quick-actions, .feather-card-quick-actions, .site-flags-quick-actions").forEach(el => {
      if (el.querySelector("a, button, .details")) return;
      while (el.firstChild) el.parentNode.insertBefore(el.firstChild, el);
      el.remove();
    });

    /* The price sheet's send button follows the same rule as the card it was opened from. */
    document.addEventListener("click", event => {
      const target = event.target;
      if (!target || !target.closest) return;
      const trigger = target.closest("[data-wa-price],.pres-option-row,.fabric-price-row,.site-flags-price-options>div");
      if (!trigger) return;
      const go = document.getElementById("xwaGo");
      const card = trigger.closest(".product, article, .site-flags-tier, .feather-card");
      if (!go || !card) return;
      const text = " " + priceLabel(card) + " ";
      const last = go.lastChild;
      if (last && last.nodeType === 3) last.nodeValue = text;
      else go.appendChild(document.createTextNode(text));
    });

    /* The new primary is a real link: keep it out of the card and price-sheet handlers. */
    document.addEventListener("click", event => {
      const target = event.target;
      if (target && target.closest && target.closest(".ex-primary")) event.stopPropagation();
    }, true);

    /* Section choice cards: put the arrow inside a circle so it reads as a control. */
    document.querySelectorAll(".site-flags-choice-link").forEach(link => {
      if (link.querySelector(".ex-chev")) return;
      const raw = clean(link.textContent);
      const arrows = raw.match(/[←→‹›»«]/g);
      const text = raw.replace(/[←→‹›»«]/g, "").trim();
      const chev = document.createElement("span");
      chev.className = "ex-chev";
      chev.setAttribute("aria-hidden", "true");
      chev.textContent = (arrows && arrows[arrows.length - 1]) || "←";
      link.textContent = text + " ";
      link.appendChild(chev);
    });
  })();

  /* Direct shortcut clicks must not be intercepted by the existing card/price-sheet handlers. */
  document.addEventListener("click", event => {
    const target = event.target;
    if (target && target.closest && target.closest(".excellent-quick-wa")) event.stopPropagation();
  }, true);
})();
