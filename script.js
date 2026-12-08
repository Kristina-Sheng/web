const $=id=>document.getElementById(id);const screens=[...document.querySelectorAll('.screen')];let currentScreen='cover';function go(id){if(id!=='memoryDetail'&&typeof stopTyping==='function')stopTyping();screens.forEach(s=>{s.classList.remove('active');if(s.id===id){s.classList.add('active');s.classList.remove('screen-enter');void s.offsetWidth;s.classList.add('screen-enter')}});currentScreen=id;document.body.classList.toggle('special-route',!['cover','identity','password','guest','guestbook'].includes(id));window.scrollTo(0,0);if(id==='guestbook')renderMessages();}document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));$('checkPassword').addEventListener('click',()=>{const p=$('secret').value.trim();if(p==='20251116'){go('welcome')}else{go('wrong')}});$('secret').addEventListener('keydown',e=>{if(e.key==='Enter')$('checkPassword').click()});const memories={
 battle:{title:'一起战斗',lines:[
 '我们已经并肩作战 <em class="ten">10</em> 个赛季啦！',
 '我们都始终坚守牵丝家族的本心。毕竟，优雅是一辈子的事。',
 '在这期间，我们说过最多的话是：',
 '“没事的宝宝。”“已经很好了。”',
 '“托老师 / 雨老师 / 周叔 / 何业业（此人似乎不应当出现在此）打死他们！”',
 '——时间证明，他们都靠不住。',
 '我们第二频繁的话是：“死跑狗。气死我了！”',
 '当然，我也不吝承认我们的双标：“宝宝跑ta！”'],image:'battle.webp'},
 tea:{title:'茶话会',lines:[
 '在这个场景下，我们见证了许多谎言、欺骗、玩不起、勾心斗角、尔虞我诈……',
 '（也不至于啦，但是玩谁是卧底的时候可能确实这样，目移。）',
 '茶话会简直是一切虚伪与丑陋的集合体！',
 '但是，事情总是一体两面的。',
 '对我们而言，这里也有坦白、真实和共情。',
 '所以——茶话会摩多摩多！'],image:'tea.webp'},
 chess:{title:'马棋大杀四方',lines:[
 '在这个情境下，恭喜这对妻妻荣获——',
 '<strong class="award">「虾仁犯夫妻」</strong> 称号！让我们掌声有请！',
 '试问，谁不会在自己干掉一人后，妻子又以迅雷不及掩耳之势解决掉第二人时露出微笑呢？',
 '没办法呀，我们就是杀心很重、睚眦必报的妻妻呀 ^^'],image:'chess.webp'},
 photo:{title:'一起拍照',lines:[
 'Oh，其实这是一个很让人难过的话题。为什么呢？',
 '因为我们上次拍照……已经是上次了。',
 '为什么呢？因为我们的设备太垃圾了呀！（哭）',
 '拍个戏乐都不同步，这能有什么办法！',
 '要不随便在留言区抽一个观众，送我们两台 5090 好了（笑）。',
 '好在我的妻子是个很聪明的人：我们还可以去 Alt + A 别人的场景！'],image:'photo.webp'}
};
let typingTimer=null,typingLines=[],typingIndex=0;
function stopTyping(){if(typingTimer!==null){clearTimeout(typingTimer);typingTimer=null}}
function showAllStory(){stopTyping();const box=$('memoryText');box.innerHTML='';for(const line of typingLines){const p=document.createElement('p');p.innerHTML=line;box.append(p)}$('skipTyping').hidden=true}
function playStory(lines){stopTyping();typingLines=lines;typingIndex=0;const box=$('memoryText');box.replaceChildren();$('skipTyping').hidden=false;let lineNo=0;function nextLine(){if(lineNo>=lines.length){$('skipTyping').hidden=true;typingTimer=null;return}const p=document.createElement('p');p.className='story-line';box.append(p);const template=document.createElement('template');template.innerHTML=lines[lineNo];const chars=[];function flatten(node,parents=[]){for(const child of node.childNodes){if(child.nodeType===3){for(const ch of child.textContent)chars.push({ch,parents})}else if(child.nodeType===1)flatten(child,[...parents,{tag:child.tagName.toLowerCase(),className:child.className}])}}flatten(template.content);let i=0;function tick(){if(i>=chars.length){lineNo++;typingTimer=setTimeout(nextLine,330);return}const item=chars[i++];let parent=p;for(const tag of item.parents){let el=[...parent.children].find(x=>x.dataset.depth===String(item.parents.indexOf(tag))&&x.tagName.toLowerCase()===tag.tag);if(!el){el=document.createElement(tag.tag);el.className=tag.className;el.dataset.depth=String(item.parents.indexOf(tag));parent.append(el)}parent=el}parent.append(document.createTextNode(item.ch));typingTimer=setTimeout(tick,24)}tick()}nextLine()}
document.querySelectorAll('[data-memory]').forEach(b=>b.addEventListener('click',()=>{const m=memories[b.dataset.memory];$('memoryTitle').textContent=m.title;$('memoryBackground').style.backgroundImage=`url('images/${m.image}')`;document.getElementById('memoryDetail').dataset.theme=b.dataset.memory;go('memoryDetail');playStory(m.lines)}));$('skipTyping').addEventListener('click',showAllStory);
const guestMemories={
 battle:{title:'一起战斗',text:'我们已经并肩作战 10 个赛季啦！欢迎各路高手加入我们的群策晚间车队，一起闯荡江湖！'},
 tea:{title:'茶话会',text:'活动包括但不限于真心话大冒险、谁是卧底、转盘刀房。有意参加者，请找我的侠缘报名！'},
 chess:{title:'马棋大杀四方',text:'由于夫妻二人杀人开心、开心杀人，遇到请绕道慢行 ^^'},
 photo:{title:'一起拍照',text:'我们一致通过了关于在留言区抽取一人，赠送这对眷侣两台 5090 表示祝贺的决议！都看到这里了，快去留言吧！（开玩笑的，有祝福就好。）'}
};
document.querySelectorAll('[data-guest-memory]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.guestMemory;const m=guestMemories[key];$('guestDetailTitle').textContent=m.title;$('guestDetailText').textContent=m.text;$('guestDetailBackground').style.backgroundImage=`url('images/${memories[key].image}')`;$('guestDetail').dataset.theme=key;go('guestDetail')}));
$('saveAddition').addEventListener('click',()=>{const t=$('additionText').value.trim();if(t)localStorage.setItem('jianghu_addition_draft',t);go('letter')});$('additionText').value=localStorage.getItem('jianghu_addition_draft')||'';const MESSAGE_API = 'https://jbwsweycodynvpjnlopq.supabase.co/functions/v1/submit-message';
async function renderMessages(){
 const box=$('messageList');box.replaceChildren();
 const notice=document.createElement('p');notice.textContent='正在加载江湖来信……';box.append(notice);
 try{
  const response=await fetch(MESSAGE_API,{method:'GET',headers:{'Accept':'application/json'},cache:'no-store'});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'读取失败');
  const messages=Array.isArray(data.messages)?data.messages:[];box.replaceChildren();
  if(!messages.length){const p=document.createElement('p');p.textContent='还没有留言，来写下第一句祝福吧。';box.append(p);return}
  for(const m of messages){const div=document.createElement('div');div.className='message';const strong=document.createElement('strong');strong.textContent=m.name;const p=document.createElement('p');p.textContent=m.message;const small=document.createElement('small');small.textContent=new Date(m.created_at).toLocaleString('zh-CN');div.append(strong,p,small);box.append(div)}
 }catch(err){box.replaceChildren();const p=document.createElement('p');p.textContent='留言暂时无法加载，请稍后再试。';box.append(p);console.error(err)}
}
$('submitMessage').addEventListener('click',async()=>{
 const name=$('visitorName').value.trim(),message=$('visitorMessage').value.trim(),button=$('submitMessage');
 if(!name||!message){alert('请填写名字和祝福哦～');return}
 if(name.length>30||message.length>1000){alert('名字或留言太长啦～');return}
 button.disabled=true;button.textContent='正在送出祝福……';
 try{
  const response=await fetch(MESSAGE_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,message})});
  const result=await response.json();if(!response.ok||!result.success)throw new Error(result.error||'提交失败');
  $('visitorMessage').value='';await renderMessages();alert('祝福已经送达江湖留言簿！');
 }catch(err){console.error(err);alert('留言未能送达，请稍后再试。')}
 finally{button.disabled=false;button.textContent='留下祝福'}
});
go('cover');

const weddingDialog=document.getElementById('weddingDialog');document.getElementById('openWedding').addEventListener('click',()=>weddingDialog.showModal());document.getElementById('closeWedding').addEventListener('click',()=>weddingDialog.close());weddingDialog.addEventListener('click',e=>{if(e.target===weddingDialog)weddingDialog.close()});
