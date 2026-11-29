(function(root,factory){
  'use strict';
  const api=factory(root);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.CarrowmontPlanReport=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(root){
  'use strict';
  const VERSION='carrowmont-plan-report-v1.0';
  const P=()=>root.CarrowmontPdfExport;
  const COLORS={navy:'#123657',blue:'#31536d',green:'#08766f',muted:'#60758a',line:'#dce7ea',soft:'#f5faf9',warn:'#8b5a09',bad:'#983529',good:'#0b7066'};
  const toneColor=t=>t==='good'?COLORS.good:t==='bad'?COLORS.bad:t==='warn'?COLORS.warn:COLORS.muted;
  function header(ctx,title,subtitle){const p=P();p.text(ctx,'CARROWMONT',56,62,{size:14,weight:800,color:COLORS.navy});p.text(ctx,'MY FINANCIAL PLAN',738,62,{size:10,weight:800,color:COLORS.green,align:'right'});p.line(ctx,56,78,738,78,COLORS.line,1);p.text(ctx,title,56,122,{size:27,weight:800,color:COLORS.navy});p.wrappedText(ctx,subtitle,56,150,682,{size:11,lineHeight:16,color:COLORS.muted});}
  function footer(ctx,pageNo,generated){const p=P();p.line(ctx,56,1062,738,1062,COLORS.line,1);p.text(ctx,`Generated ${generated}`,56,1087,{size:8.5,color:COLORS.muted});p.text(ctx,`Carrowmont · Page ${pageNo}`,738,1087,{size:8.5,color:COLORS.muted,align:'right'});}
  function pill(ctx,text,x,y,color){const p=P();const w=Math.max(72,ctx.measureText?110:110);p.roundRect(ctx,x,y,118,28,14,'#ffffff',color,1);p.text(ctx,text,x+59,y+18,{size:9,weight:800,color,align:'center'});}
  function page1(model){const p=P(),{canvas,ctx}=p.createPage();const generated=new Date(model.generatedAt).toLocaleString();header(ctx,'Your Financial Plan','One coherent view of the planning details and saved plans you chose to keep.');p.roundRect(ctx,56,192,682,88,16,COLORS.soft,COLORS.line,1);p.text(ctx,model.headline,76,224,{size:17,weight:800,color:COLORS.navy});p.text(ctx,`${model.coverage.withData} of ${model.coverage.total} planning areas have saved information`,76,250,{size:10,color:COLORS.muted});p.text(ctx,`${model.coverage.onTrack} on track / ahead · ${model.coverage.attention} need attention · ${model.coverage.review} need review`,76,270,{size:9.5,color:COLORS.blue});let y=310;model.areas.forEach((area,index)=>{const col=index%2,row=Math.floor(index/2),x=56+col*346,top=y+row*190;p.roundRect(ctx,x,top,330,166,14,'#ffffff',COLORS.line,1);p.text(ctx,area.label,x+16,top+27,{size:13,weight:800,color:COLORS.navy});pill(ctx,area.status,x+194,top+12,toneColor(area.tone));p.wrappedText(ctx,area.summary,x+16,top+55,298,{size:10.5,lineHeight:14.5,weight:700,color:COLORS.blue,maxLines:4});p.wrappedText(ctx,area.detail,x+16,top+113,298,{size:8.8,lineHeight:12,color:COLORS.muted,maxLines:3});});footer(ctx,1,generated);return canvas;}
  function page2(model){
    const p=P(),{canvas,ctx}=p.createPage();
    const generated=new Date(model.generatedAt).toLocaleString();
    header(ctx,'Next moves & assumptions','The same actions and assumptions shown in My Carrowmont, without adding a second recommendation system.');
    p.text(ctx,'YOUR NEXT THREE MOVES',56,210,{size:10,weight:800,color:COLORS.green});
    let y=236;
    if(model.moves.length){
      model.moves.slice(0,3).forEach((move,index)=>{
        p.roundRect(ctx,56,y,682,126,14,index===0?COLORS.soft:'#ffffff',COLORS.line,1);
        p.roundRect(ctx,72,y+17,34,34,17,COLORS.navy,null,0);
        p.text(ctx,String(index+1),89,y+39,{size:12,weight:800,color:'#ffffff',align:'center'});
        p.wrappedText(ctx,move.title,122,y+32,590,{size:12.5,lineHeight:15,weight:800,color:COLORS.navy,maxLines:2});
        p.wrappedText(ctx,move.action,122,y+57,590,{size:10.3,lineHeight:14,color:COLORS.blue,maxLines:2});
        p.wrappedText(ctx,`${move.reason} · Source: ${move.source}`,122,y+98,590,{size:8.4,lineHeight:11,color:COLORS.muted,maxLines:2});
        y+=140;
      });
    }else{
      p.wrappedText(ctx,'No clear next move is being generated from the saved information currently available.',56,y,682,{size:11,color:COLORS.muted});
      y+=50;
    }
    p.text(ctx,'IMPORTANT ASSUMPTIONS',56,y+12,{size:10,weight:800,color:COLORS.green});
    y+=38;
    if(model.assumptions.length){
      // Values are right-aligned at x=478; sources are right-aligned at x=724.
      // The source's left boundary is x=518 (width 206), never near the value.
      p.text(ctx,'ASSUMPTION',70,y+4,{size:8.4,weight:800,color:COLORS.muted});
      p.text(ctx,'VALUE',478,y+4,{size:8.4,weight:800,color:COLORS.muted,align:'right'});
      p.text(ctx,'SAVED SOURCE',724,y+4,{size:8.4,weight:800,color:COLORS.muted,align:'right'});
      y+=20;
      model.assumptions.slice(0,8).forEach(item=>{
        p.wrappedText(ctx,item.label,70,y+15,240,{size:9.5,lineHeight:13,weight:700,color:COLORS.navy,maxLines:2});
        p.wrappedText(ctx,item.value,478,y+15,135,{size:9.6,lineHeight:13,weight:800,color:COLORS.blue,align:'right',maxLines:2});
        p.wrappedText(ctx,item.source,724,y+15,206,{size:8.3,lineHeight:12,color:COLORS.muted,align:'right',maxLines:2});
        p.line(ctx,70,y+34,724,y+34,COLORS.line,.7);
        y+=39;
      });
    }else p.text(ctx,'No important forecast assumptions are saved yet.',70,y+16,{size:10,color:COLORS.muted});
    footer(ctx,2,generated);
    return canvas;
  }
  function page3(model){const p=P(),{canvas,ctx}=p.createPage();const generated=new Date(model.generatedAt).toLocaleString();header(ctx,'Source trace','Every summary below can be traced back to the saved details or saved plan that produced it.');let y=202;for(const area of model.areas){p.text(ctx,area.label,56,y,{size:12.5,weight:800,color:COLORS.navy});p.text(ctx,area.status,738,y,{size:9.5,weight:800,color:toneColor(area.tone),align:'right'});y+=20;if(area.sources?.length){for(const src of area.sources.slice(0,4)){const date=src.updatedAt?new Date(src.updatedAt).toLocaleDateString():'date unavailable';p.wrappedText(ctx,`${src.label} — ${src.source||'Saved source'} — ${date}`,70,y,650,{size:9.2,lineHeight:12.5,color:COLORS.blue,maxLines:2});y+=28;}}else{p.text(ctx,'No saved source is available for this area yet.',70,y,{size:9.2,color:COLORS.muted});y+=24;}p.line(ctx,56,y,738,y,COLORS.line,.8);y+=22;if(y>940)break;}p.roundRect(ctx,56,932,682,96,14,COLORS.soft,COLORS.line,1);p.text(ctx,'Planning boundary',72,958,{size:10.5,weight:800,color:COLORS.green});p.wrappedText(ctx,'This report uses saved My Carrowmont details and saved plans only. Unsaved what-if calculations are not included. It is a planning summary, not a transaction ledger, bank feed, or individualized financial advice.',72,980,646,{size:9.3,lineHeight:13,color:COLORS.muted,maxLines:4});footer(ctx,3,generated);return canvas;}
  async function generate(model){if(!model||!P()?.downloadCanvases)throw new Error('My Carrowmont report helpers are unavailable.');const date=new Date(model.generatedAt||Date.now()).toISOString().slice(0,10);return P().downloadCanvases([page1(model),page2(model),page3(model)],{filename:`my-carrowmont-plan-report-${date}.pdf`,quality:.94});}
  return Object.freeze({VERSION,generate,page1,page2,page3});
});
