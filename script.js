// Personalize these values before publishing. Leave unavailable links empty.
const profile = {name:'Elvira Agoua', email:'aagou030@uottawa.ca', github:'https://github.com/ChatChat04', linkedin:'https://www.linkedin.com/in/elvira-agoua-962550452', cvEn:'cv/Elvira-Agoua-CV-EN.pdf', cvFr:'cv/Elvira-Agoua-CV-FR.pdf'};
const projects = [
  {
    "name": "uJay",
    "type": "Featured project · Software Engineering",
    "group": "code",
    "description": "A collaborative mobile messaging application built by a team of four students at the University of Ottawa.",
    "tools": "Java · Android · Spring Boot · PostgreSQL · REST API · Git · UML",
    "status": "Completed",
    "results": "My contributions included Writer registration, discussion thread features across the backend and Android app, conditional deletion, moderation, UML diagrams, testing and documentation.",
    "images": [
      {
        "src": "images/welcome.png",
        "alt": "Welcome screen"
      },
      {
        "src": "images/registration.png",
        "alt": "Registration"
      },
      {
        "src": "images/threads.png",
        "alt": "Discussion threads"
      },
      {
        "src": "images/account.png",
        "alt": "Writer account"
      },
      {
        "src": "images/messages.png",
        "alt": "Messages and reactions"
      }
    ]
  },
  {
    "name": "Tic-Tac-Toe",
    "type": "Academic project · Game development",
    "group": "code",
    "description": "A console-based Java game with two modes: play against a friend or against the computer.",
    "tools": "Java · OOP",
    "status": "Completed",
    "results": "Implemented game states, player classes and win conditions.",
    "groups": [
      {
        "title": "Player vs Player",
        "images": [
          {
            "src": "images/game-165419.png",
            "alt": "Alternating turns"
          },
          {
            "src": "images/game-165426.png",
            "alt": "Player X wins"
          }
        ]
      },
      {
        "title": "Player vs Computer",
        "images": [
          {
            "src": "images/game-165659.png",
            "alt": "Computer opponent — draw"
          }
        ]
      }
    ]
  },
  {
    "name": "Old Maid (Le Pouilleux)",
    "type": "Academic project · Game development",
    "group": "code",
    "description": "A Python card game developed in procedural and object-oriented versions.",
    "tools": "Python · OOP · Lists",
    "status": "Completed",
    "results": "Explored card handling, pair removal and turn-based game logic.",
    "groups": [
      {
        "title": "Procedural version — Assignment 3",
        "images": [
          {
            "src": "images/game-163722.png",
            "alt": "Dealing and drawing cards"
          },
          {
            "src": "images/game-163807.png",
            "alt": "Alternating turns"
          },
          {
            "src": "images/game-164205.png",
            "alt": "Pair removal and shuffling"
          }
        ]
      },
      {
        "title": "Object-oriented version — Assignment 5",
        "images": [
          {
            "src": "images/game-165009.png",
            "alt": "Card objects and initial hand"
          },
          {
            "src": "images/game-165030.png",
            "alt": "Drawing and removing pairs"
          },
          {
            "src": "images/game-165046.png",
            "alt": "End of game — human wins"
          }
        ]
      }
    ]
  },
  {
    "name": "Sudoku",
    "type": "Academic project · Algorithms",
    "group": "code",
    "description": "A Python Sudoku game using a 9 × 9 grid and move validation.",
    "tools": "Python · Matrices · Algorithms",
    "status": "Completed",
    "results": "Practiced grid manipulation and validation of rows, columns and subgrids.",
    "groups": [
      {
        "title": "Gameplay",
        "images": [
          {
            "src": "images/game-164725.png",
            "alt": "New game and valid move"
          },
          {
            "src": "images/game-164746.png",
            "alt": "Continue game and victory"
          }
        ]
      }
    ]
  },
  {
    "name": "Blackjack",
    "type": "Academic project · Game development",
    "group": "code",
    "description": "A console-based simulation of Blackjack against a computer dealer, using a fictional balance.",
    "tools": "Java · Game logic · Score calculation · State management",
    "status": "Completed",
    "results": "The game demonstrates hit and stand choices, score calculation, win and loss conditions, and a simulated balance across rounds.",
    "groups": [
      {
        "title": "Gameplay",
        "images": [
          {
            "src": "images/game-170017.png",
            "alt": "Drawing a card — bust"
          },
          {
            "src": "images/game-170024.png",
            "alt": "Standing — player wins"
          },
          {
            "src": "images/game-170034.png",
            "alt": "Computer wins"
          },
          {
            "src": "images/game-170045.png",
            "alt": "End of simulation"
          }
        ]
      }
    ]
  },
  {
    "name": "Netflix Through Data",
    "type": "Data Analytics",
    "group": "data",
    "description": "A future exploratory analysis of the historical Netflix catalogue.",
    "tools": "Python · Pandas · Matplotlib",
    "status": "Planned",
    "results": "This project is planned and has not yet been completed."
  }
];
const showDataLab = false; // Set true when the data project is ready.
document.querySelectorAll('[data-filter="data"]').forEach(el=>el.hidden=!showDataLab);
const list=document.querySelector('#project-list'), dialog=document.querySelector('#detail');
function node(tag,text,cls){const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;}
const coverNames=['ujay','tic-tac-toe','old-maid','sudoku','blackjack'];
let photos=[], current=0;
const viewer=document.querySelector('#viewer');
function updateViewer(){const item=photos[current];const img=viewer.querySelector('img');img.src=item.src;img.alt=item.alt;viewer.querySelector('.photo-caption').textContent=item.section+' · '+item.alt+' — '+(current+1)+' / '+photos.length;viewer.querySelectorAll('.thumb').forEach((b,i)=>b.setAttribute('aria-current',String(i===current)));}
function step(n){current=(current+n+photos.length)%photos.length;updateViewer();}
function openViewer(items,i){photos=items;current=i;const strip=viewer.querySelector('.thumbs');strip.replaceChildren();items.forEach((item,j)=>{const b=node('button','','thumb');b.setAttribute('aria-label',item.alt);const im=document.createElement('img');im.src=item.src;im.alt='';b.append(im);b.onclick=()=>{current=j;updateViewer();};strip.append(b);});updateViewer();viewer.showModal();}
viewer.querySelector('.prev').onclick=()=>step(-1);viewer.querySelector('.next').onclick=()=>step(1);viewer.querySelector('.exit').onclick=()=>viewer.close();viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}});viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
function render(filter='all'){list.replaceChildren();projects.filter(p=>(showDataLab||p.group!=='data')&&(filter==='all'||p.group===filter)).forEach(p=>{const card=node('article','','project');const idx=projects.indexOf(p);const cover=node('button','','cover-button');cover.setAttribute('aria-label','Explore '+p.name);const img=document.createElement('img');img.className='cover';img.src='covers/'+(coverNames[idx] ? coverNames[idx]+'.jpg' : 'data.svg');img.alt='Illustration for '+p.name;cover.append(img);card.append(cover,node('small',p.type),node('h3',p.name),node('span',p.status,'tag'),node('p',p.description),node('small',(p.status==='Planned'?'Planned tools: ':'Tools: ')+p.tools));const b=node('button','View project ↗');const open=()=>{const content=document.querySelector('#detail-content');content.replaceChildren(node('small',p.status),node('h2',p.name),node('p',p.description),node('p','Tools: '+p.tools),node('p',p.results));const sections=p.groups||(p.images?[{title:'Application gallery',images:p.images}]:[]);const all=sections.flatMap(s=>s.images.map(i=>({...i,section:s.title})));let offset=0;for(const section of sections){const start=offset;offset+=section.images.length;const album=node('button','','album');const im=document.createElement('img');im.src=section.images[0].src;im.alt=section.images[0].alt;const info=node('div','','album-info');info.append(node('strong',section.title),node('small',section.images.length+' screenshots · Open album ↗'));album.append(im,info);album.onclick=()=>openViewer(all,start);content.append(album);}dialog.showModal();};b.onclick=open;cover.onclick=open;card.append(b);list.append(card);});document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{render(b.dataset.filter);if(b.classList.contains('folder'))document.querySelector('.projecthead').scrollIntoView({block:'start'});}));render();document.querySelector('#close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
const theme=document.querySelector('#theme');theme.onclick=()=>{const dark=document.body.classList.toggle('dark');theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-pressed',String(dark));};let water=0;document.querySelector('#water').onclick=()=>{water=water===4?0:water+1;document.querySelector('#plant-art').textContent=['🌱','🌿','🪴','🌷','🌻'][water];document.querySelector('#plant-status').textContent=water===4?'Look, it bloomed! Thanks for visiting.':`Growth: ${water}/4`;document.querySelector('#water').textContent=water===4?'Start again':'Water me 💧';};

const links=document.querySelector('#links');
const resumeLinks=document.querySelector('#resume-links');
for(const [label,url,target,cls] of [['✉  Email me',profile.email?'mailto:'+profile.email:'',links,'contact-pill'],['in  LinkedIn',profile.linkedin,links,'contact-pill'],['⌘  GitHub',profile.github,links,'contact-pill'],['↓  English',profile.cvEn,resumeLinks,'primary'],['↓  Français',profile.cvFr,resumeLinks,'primary']]){if(url){const a=node('a',label,cls);a.href=url;if(target===resumeLinks)a.setAttribute('download','');target.append(a);}}
