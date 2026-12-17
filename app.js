// Screen states and behaviour. Open index.html?state=<name> to jump to any state.
class DCLogic { constructor(props){this.props=props;this.state={};}
  setState(s){Object.assign(this.state,s);render();this.componentDidUpdate&&this.componentDidUpdate();} }
class Component extends DCLogic {
constructor(p){super(p);this.state={v:null};this.bodyRef={current:null};}
go(v,extra){this.setState(Object.assign({v},extra));}
componentDidMount(){this.scroll();}
componentDidUpdate(){const v=this.cur();if(v!==this.last)this.scroll();}
componentWillUnmount(){clearTimeout(this.t);}
scroll(){const e=this.bodyRef.current;const v=this.cur();this.last=v;if(e)e.scrollTop=['ended','escalated','typing','askfb','answered','lastfix'].indexOf(v)>-1?e.scrollHeight:0;}
cur(){return this.state.v||this.props.start||'default';}
idState(id){return id==='STU-20481'?'picked':id==='STU-20483'?'notests':id.length>=9?'badid':'sheet';}
send(text){const q=(text||'').trim();if(!q)return;clearTimeout(this.t);this.go('typing',{sent:q,q:''});this.t=setTimeout(()=>this.go('askfb'),1400);}
renderVals(){
const S={"default": {}, "nudge": {"tip1": 1}, "hover": {"tip2": 1}, "indicator": {"dot": 1}, "welcome": {"welcome": 1}, "tstip": {"welcome": 1, "tsTip": 1}, "typing": {"hasQ": 1, "typing": 1}, "answered": {"hasQ": 1, "hasA": 1}, "sheet": {"welcome": 1, "shEmpty": 1}, "picked": {"welcome": 1, "shOk": 1}, "badid": {"welcome": 1, "shBad": 1}, "notests": {"welcome": 1, "shNone": 1}, "result": {"tres": 1, "rcard": 1, "ask2": 1}, "lastfix": {"tres": 1, "rcard": 1, "ask2": 1}, "fixed": {"tres": 1, "rcard": 1, "ask2": 1}, "escalated": {"tres": 1, "rcard": 1, "ask2": 1}, "nologs": {"tres": 1, "rnolog": 1, "ask2": 1}, "askfb": {"hasQ": 1, "hasA": 1, "ask1": 1}, "liked": {"hasQ": 1, "hasA": 1, "fLike": 1}, "disliked": {"hasQ": 1, "hasA": 1, "fDis": 1}, "thanks": {"hasQ": 1, "hasA": 1, "fThanks": 1}, "fberror": {"hasQ": 1, "hasA": 1, "fErr": 1}, "failed": {"hasQ": 1, "failed": 1}, "ended": {"hasQ": 1, "hasA": 1, "ended": 1, "endFoot": 1}, "offline": {"offline": 1}, "expired": {"expired": 1}, "server": {"server": 1}};const v=this.cur();const f=Object.assign({},S[v]);const closed=["default", "nudge", "hover", "indicator"].indexOf(v)>-1;const st=this.state;
const pg=st.page||this.props.page||'dash';f.pgDash=pg==='dash';f.showTs=pg!=='dash';f.pgDetail=pg==='detail';f.pgExit=pg==='exit';f.toDetail=()=>this.setState({page:'detail'});f.toDash=()=>this.setState({page:'dash'});f.toExit=()=>this.setState({page:'exit'});f.open_=!closed;f.closed=closed;f.sheet=!!(f.shEmpty||f.shOk||f.shBad||f.shNone);f.foot=!closed&&!f.tres&&!f.ended&&!f.sheet;
const chips=['How to create custom sections?','How to Add Questions?','What if a student cannot start the exam?','How can a student resume after a power cut?'];
const answers=['To create a custom section:\n1. Open your assessment.\n2. Click Add Section.\n3. Name it and save.','To add questions:\n1. Open your assessment.\n2. Choose a section.\n3. Click Add Questions.','If a student cannot start the exam:\n1. Check the internet connection.\n2. Ask the student to reopen the exam link.\n3. Still stuck? Use Troubleshoot.','To resume after a power cut:\n1. Ask the student to log in again.\n2. Open the same exam link.\n3. The exam continues from the last saved answer.'];
const qText=st.sent||"I\u2019m using the dashboard and unable to get my plan upgraded. Check and resolve the issue.";const ci=chips.indexOf(qText);
f.qText=qText;f.aText=ci>-1?answers[ci]:"Here are the steps to upgrade:\n1. Navigate to Settings dashboard.\n2. Click on the 'Billing' tab.\n3. Choose your preferred plan & checkout.";
f.q=st.q||'';f.sendCls=f.q.trim()?'send on':'send';
f.onType=(e)=>this.setState({q:e.target.value});
f.send=()=>this.send(this.state.q);
f.onKey=(e)=>{if(e.key==='Enter'){e.preventDefault();this.send(e.target.value);}};
chips.forEach((c,i)=>{f['chip'+i]=()=>this.send(c);});
const preset={picked:'STU-20481',badid:'STU-99999',notests:'STU-20483'};
f.uid=st.uid!=null?st.uid:(preset[v]||'');
f.idCls=f.shBad?'field bad':'field';
f.onId=(e)=>{const id=e.target.value.toUpperCase().trim();this.go(this.idState(id),{uid:id,pick:null});};
f.onIdKey=(e)=>{if(e.key==='Enter'&&f.canRun)this.go('result',{fx:null});};
const tests=[['Python Coding Test','9:30 AM','ASM-24016'],['Aptitude Assessment','11:00 AM','ASM-24017'],['Aptitude Assessment','2:00 PM','ASM-24018']];
const p=st.pick===undefined?(v==='picked'?1:null):st.pick;const pi=p==null?1:p;f.aName=tests[pi][0];f.aTime=tests[pi][1];
tests.forEach((t,i)=>{f['rc'+i]=i===p?'opt sel':'opt';f['rck'+i]=i===p?'true':'false';f['pick'+i]=()=>this.setState({pick:i});});
f.canRun=!!f.shOk&&p!=null;f.noGo=!f.canRun;
const pre={result:{o:0,s:[0,0,0,0,0]},lastfix:{o:4,s:[2,2,2,2,0]},fixed:{o:1,s:[2,1,0,0,0]},escalated:{o:null,s:[2,2,2,2,2]}};
const fx=st.fx||pre[v]||pre.result;const setFx=(o,sArr)=>this.setState({fx:{o,s:sArr}});
const solved=fx.s.indexOf(1)>-1;f.fxFixed=!!f.rcard&&solved;f.fxEsc=!!f.rcard&&fx.s.every((x)=>x===2);
fx.s.forEach((x,k)=>{const open=fx.o===k;f['fxRow'+k]=open?'fxrow open':'fxrow';f['fxExp'+k]=open?'true':'false';f['fxOpen'+k]=open;
f['fxNum'+k]=x!==1;f['fxOk'+k]=x===1;f['fxNo'+k]=x===2;f['fxYes'+k]=x===1;f['fxLast'+k]=open&&k===4&&x===0&&!solved;f['fxAsk'+k]=open&&x===0&&!solved;
f['fxGo'+k]=()=>setFx(open?null:k,fx.s);
f['fxSay'+k]=()=>{const n=fx.s.slice();n[k]=1;setFx(k,n);};
f['fxNay'+k]=()=>{const n=fx.s.slice();n[k]=2;let nx=null;for(let j=1;j<=5;j++){const c=(k+j)%5;if(n[c]===0){nx=c;break;}}setFx(nx,n);};});
const cats=st.cats||[0];
for(let i=0;i<5;i++){f['c'+i]=cats.indexOf(i)>-1?'cat sel':'cat';f['cat'+i]=()=>this.setState({cats:cats.indexOf(i)>-1?cats.filter((x)=>x!==i):cats.concat(i)});}
f.note=st.note||'';f.onNote=(e)=>this.setState({note:e.target.value});
f.canSend=!!f.note.trim();f.cantSend=!f.canSend;
const g=(n,x)=>()=>{clearTimeout(this.t);this.go(n,x);};
const fresh={q:'',sent:null,uid:null,pick:undefined,note:'',cats:null,fx:null};
return Object.assign(f,{bodyRef:this.bodyRef,open:g('welcome'),close:g('default'),reset:g('welcome',fresh),openSheet:g('sheet',{uid:null,pick:null,fx:null}),run:g('result',{fx:null}),
ask:()=>this.send(qText),
like:g('liked',{note:''}),dislike:g('disliked',{note:''}),submit:g('thanks'),dismiss:g('answered')});
}
}

const app = new Component({ start: new URLSearchParams(location.search).get('state') || 'default', page: new URLSearchParams(location.search).get('page') || 'dash' });
let vals = {};
function render(){
  vals = app.renderVals();
  const all = (a) => document.querySelectorAll('[' + a + ']');
  all('data-if').forEach((e) => { e.hidden = !vals[e.dataset.if]; });
  all('data-text').forEach((e) => { e.textContent = vals[e.dataset.text] ?? ''; });
  all('data-class').forEach((e) => { e.className = vals[e.dataset.class] ?? ''; });
  all('data-bind').forEach((e) => { const [a, k] = e.dataset.bind.split(':'); e.setAttribute(a, vals[k] ?? ''); });
  all('data-value').forEach((e) => { const v = vals[e.dataset.value] ?? ''; if (e.value !== v) e.value = v; });
}
[['click','click'],['input','change'],['keydown','keydown']].forEach(([type,attr]) => {
  document.addEventListener(type, (event) => {
    const el = event.target.closest('[data-' + attr + ']');
    if (el && vals[el.dataset[attr]]) vals[el.dataset[attr]](event);
  });
});
app.bodyRef.current = document.querySelector('[data-body]');
render();
app.componentDidMount();
