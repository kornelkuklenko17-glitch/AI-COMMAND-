const agentData=[
  ["🧠","Главный координатор"],["💼","Бизнес-агент"],["💰","Финансовый агент"],["🔎","Исследователь"],["📊","Аналитик"]
];
const $=s=>document.querySelector(s);
function renderAgents(){
  $("#agents").innerHTML=agentData.map(([icon,name])=>`<div class="agent"><div class="agent-icon">${icon}</div><div class="agent-info"><div class="agent-name">${name}</div><div class="agent-state">Ожидает подключения ИИ</div></div><span class="pill">Не подключён</span></div>`).join("");
}
function getTasks(){try{return JSON.parse(localStorage.getItem("ai-command-tasks")||"[]")}catch{return []}}
function saveTasks(items){localStorage.setItem("ai-command-tasks",JSON.stringify(items))}
function renderTasks(){
 const items=getTasks();$("#taskCount").textContent=String(items.length).padStart(2,"0");
 $("#tasks").innerHTML=items.length?items.slice().reverse().map(t=>`<div class="task"><div class="task-text">${escapeHtml(t.text)}</div><div class="task-meta">${t.date} · Сохранено локально · Ожидает выполнения</div></div>`).join(""):'<p class="empty">Заданий пока нет.</p>';
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#taskForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#taskInput");const text=input.value.trim();if(!text)return;const items=getTasks();items.push({text,date:new Date().toLocaleString("ru-RU")});saveTasks(items);input.value="";renderTasks();});
$("#clearTasks").addEventListener("click",()=>{if(confirm("Удалить всю историю заданий на этом устройстве?")){saveTasks([]);renderTasks()}});
document.querySelectorAll(".nav-item").forEach(a=>a.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));a.classList.add("active")}));
renderAgents();renderTasks();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error))}
