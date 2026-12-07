(function(){
  var projects=window.PORTFOLIO_PROJECTS||[];
  function techIcons(items){
    return (items||[]).map(function(tech){
      return '<span class="project-tech-icon" title="'+tech.name+'"><img src="https://cdn.simpleicons.org/'+tech.icon+'" alt="'+tech.name+'" loading="lazy" onerror="this.parentNode.classList.add(\'icon-fallback\');this.hidden=true"><b>'+tech.name.slice(0,2).toUpperCase()+'</b></span>';
    }).join("");
  }
  function projectCard(project){
    return '<a class="project-card" href="project-detail.html?slug='+project.slug+'"><div class="project-image"><img src="'+project.image+'" alt="'+project.title+' project preview" loading="lazy"></div><div class="project-card-content"><div class="project-heading"><h3>'+project.title+'</h3><span class="project-labels"><span class="project-domain">'+project.domain+'</span><span class="project-year">'+(project.year||"Year")+'</span></span></div><p>'+project.summary+'</p><div class="project-tech-icons">'+techIcons(project.technologies)+'</div></div></a>';
  }
  function actionLink(href,label){
    return href?'<a class="project-action" href="'+href+'" target="_blank" rel="noopener">'+label+' <span aria-hidden="true">↗</span></a>':"";
  }
  var featured=document.getElementById("featured-projects");
  if(featured){
    featured.innerHTML=projects.filter(function(p){return p.type==="featured"}).map(projectCard).join("");
    document.getElementById("mini-projects").innerHTML=projects.filter(function(p){return p.type==="side"}).map(function(p){
      return '<details class="mini-project"><summary><span class="mini-project-title">'+p.title+'</span><span class="project-domain">'+p.domain+'</span><span class="project-year">'+(p.year||"Year")+'</span><span class="mini-chevron" aria-hidden="true">⌄</span></summary><div class="mini-project-detail"><p>'+p.summary+'</p><div class="project-tech-icons">'+techIcons(p.technologies)+'</div><div class="mini-project-actions"><a class="project-action" href="project-detail.html?slug='+p.slug+'">Project details <span aria-hidden="true">↗</span></a>'+actionLink(p.source,"Source code")+'</div></div></details>';
    }).join("");
  }
  var caseHost=document.getElementById("case-content");
  if(caseHost){
    var slug=new URLSearchParams(location.search).get("slug");
    var project=projects.find(function(p){return p.slug===slug});
    if(!project){
      document.title="Project not found · Bhavesh Thadhani";
      caseHost.innerHTML='<a class="back-projects" href="projects.html">← Back to projects</a><h1>Project not found</h1><p class="case-intro">Choose a project from the full list.</p>';
      return;
    }
    var study=project.study||{intro:project.summary,sections:[]};
    document.title=project.title+" · Case study · Bhavesh Thadhani";
    var gallery=(project.gallery||[]).map(function(src){return '<img src="'+src+'" alt="'+project.title+' project screenshot" loading="lazy">'}).join("");
    var video=project.video?'<div class="case-video"><video controls preload="none" playsinline poster="'+project.image+'"><source src="'+project.video+'" type="video/mp4">Your browser does not support embedded video.</video><p>Project recording</p></div>':"";
    var sections=(study.sections||[]).map(function(section){
      return '<section class="case-section"><h2>'+section.title+'</h2>'+(section.body?'<p>'+section.body+'</p>':"")+(section.items?'<ul>'+section.items.map(function(item){return '<li>'+item+'</li>'}).join("")+'</ul>':"")+'</section>';
    }).join("");
    var order=projects.filter(function(p){return p.type==="featured"});
    var position=order.findIndex(function(p){return p.slug===project.slug});
    var previous=position>0?order[position-1]:null;
    var next=position>=0&&position<order.length-1?order[position+1]:null;
    var more=(previous||next)?'<nav class="case-pagination">'+(previous?'<a href="project-detail.html?slug='+previous.slug+'"><small>← Previous</small><b>'+previous.title+'</b></a>':'<span></span>')+(next?'<a class="next" href="project-detail.html?slug='+next.slug+'"><small>Next →</small><b>'+next.title+'</b></a>':'<span></span>')+'</nav>':"";
    caseHost.innerHTML='<a class="back-projects" href="projects.html">← Back to projects</a><header class="case-header"><div class="case-labels"><span class="project-domain">'+project.domain+'</span><span class="project-year">'+(project.year||"Year")+'</span></div><h1>'+project.title+'</h1><p class="case-intro">'+study.intro+'</p><div class="case-meta"><div class="project-tech-icons">'+techIcons(project.technologies)+'</div><div class="case-actions">'+actionLink(project.demo,"Live project")+actionLink(project.source,"Source code")+'</div></div></header><figure class="case-cover"><img src="'+project.image+'" alt="'+project.title+' project preview"></figure>'+sections+(gallery?'<div class="case-gallery">'+gallery+'</div>':"")+video+more;
  }
})();
