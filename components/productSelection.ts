export function mountProductExplorer(root:HTMLElement){
  const controller=new AbortController();
  const tabs=Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels=Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const choose=(index:number)=>{
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;});
  };
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>choose(i),{signal:controller.signal});
    tab.addEventListener('keydown',event=>{
      let next=i;
      if(event.key==='ArrowRight')next=(i+1)%tabs.length;
      else if(event.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=tabs.length-1;
      else return;
      event.preventDefault();choose(next);tabs[next].focus();
    },{signal:controller.signal});
  });
  return()=>controller.abort();
}
