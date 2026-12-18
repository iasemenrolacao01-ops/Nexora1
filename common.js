const $=id=>document.getElementById(id); const el=(tag,text,parent)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(parent)parent.append(n);return n};
const cfg=window.NEXORA_CONFIG;let db;function init(){if(!cfg?.url||!cfg?.key)throw Error('Configure config.js com URL e chave pública do Supabase.');db=supabase.createClient(cfg.url,cfg.key,{auth:{persistSession:!location.pathname.endsWith('participar.html'),autoRefreshToken:!location.pathname.endsWith('participar.html'),detectSessionInUrl:!location.pathname.endsWith('participar.html')}})}
async function rpc(name,args={}){const {data,error}=await db.rpc('nexora_rpc_'+name,args);if(error)throw Error(error.message);if(data?.sucesso===false)throw Error(data.motivo||JSON.stringify(data.validacao||data));return data}
function err(e){$('msg').textContent=e?.message||String(e)}function act(fn){return async ev=>{ev?.preventDefault();const b=ev?.currentTarget;if(b)b.disabled=true;try{$('msg').textContent='';await fn()}catch(e){err(e)}finally{if(b)b.disabled=false}}}function theme(v){if(!v)return;for(const [k,p] of [['cor_fundo','--base'],['cor_texto','--fg'],['cor_primaria','--accent'],['cor_destaque','--highlight']])if(/^#[0-9a-f]{6}$/i.test(v[k]))document.body.style.setProperty(p,v[k]);if(v.cor_fundo){const c=v.cor_fundo.slice(1);document.body.classList.toggle('light',parseInt(c.slice(0,2),16)*.299+parseInt(c.slice(2,4),16)*.587+parseInt(c.slice(4,6),16)*.114>170)}}function btn(parent,text,fn){const b=el('button',text,parent);b.onclick=act(fn);return b}function option(s,v,t){const o=el('option',t,s);o.value=v;return o}

function podium(parent,items,unit){const top=items.slice(0,3);if(!top.length)return;const wrap=el('div',null,parent);wrap.className='podium22';for(const i of [1,0,2]){const x=top[i];const tile=el('div',null,wrap);tile.className='podium22tile place'+(i+1);el('h2',(i+1)+'º',tile);el('strong',x?.nome||'—',tile);el('p',x?x.valor+' '+unit:'Sem classificado',tile)}}

// Instruções de cada formato, compartilhadas entre criador e participante.
const waitingGuides={
 quiz:{title:'Quiz',steps:['Aguarde o apresentador liberar a pergunta.','Leia o enunciado e selecione uma alternativa.','Se houver cronômetro, responda antes de o tempo acabar.','Depois de responder, aguarde a próxima pergunta.']},
 enquete:{title:'Enquete',steps:['Aguarde a liberação da votação.','Escolha a alternativa que melhor representa sua opinião.','Não há resposta certa ou errada nem pontuação individual.','Aguarde a divulgação dos resultados e a próxima pergunta.']},
 nuvem_palavras:{title:'Nuvem de palavras',steps:['Aguarde a liberação da pergunta.','Envie palavras ou expressões curtas, uma por vez, respeitando o limite da pergunta.','Palavras repetidas ganham destaque na nuvem.','Depois de enviar, aguarde a próxima pergunta.']},
 pergunta_aberta:{title:'Pergunta aberta',steps:['Aguarde a liberação da pergunta.','Escreva sua resposta no campo de texto e pressione Enviar.','Respeite o limite de caracteres. Não há pontuação individual.','Depois de enviar, aguarde a próxima pergunta.']}
};
function renderWaitingGuide(parent,type,extra,score,ranking){
 const g=waitingGuides[type];parent.replaceChildren();if(!g){parent.hidden=true;return}parent.hidden=false;
 el('h3','Como participar — '+g.title,parent);const list=el('ol',null,parent);g.steps.forEach(x=>el('li',x,list));
 if(type==='quiz'&&score&&score!=='nenhuma')el('p',score==='acerto_velocidade'?'A pontuação considera o acerto e, quando houver cronômetro, a velocidade.':'A pontuação considera os acertos.',parent);
 if(type==='quiz'&&ranking&&score!=='nenhuma')el('p','Acompanhe o ranking após as perguntas e no encerramento.',parent);
 if(extra?.trim()){el('strong','Orientações do apresentador',parent);const p=el('p',extra,parent);p.className='custom-guide'}
}
