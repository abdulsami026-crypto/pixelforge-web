(function(){
"use strict";
const host=document.getElementById('daily-challenge'); if(!host)return;
const q=(type,prompt,options,answer,explanation)=>({type:'choice',label:type,prompt,options,answer,explanation});
const word=(letters,answer,clue)=>({type:'text',label:'Word scramble',prompt:'Unscramble: '+letters,answer,clue});
const pattern=(prompt,answer,clue)=>({type:'text',label:'Number pattern',prompt,answer:String(answer),clue,numeric:true});
const search=(word,clue)=>({type:'hunt',label:'Word hunt',prompt:'Find the hidden word: '+word,word,clue});
const memory=(label,items)=>({type:'memory',label:'Memory match',prompt:'Match all four pairs: '+label,items});
const activities=[
q('Nature quiz','Which part of a plant usually absorbs water?', ['Flower','Roots','Fruit','Leaf'],'Roots','Roots absorb water and minerals from the soil.'),
q('Geography quiz','Which is the largest ocean on Earth?', ['Atlantic','Indian','Pacific','Arctic'],'Pacific','The Pacific Ocean is the largest.'),
q('Animal quiz','Which animal is known for building dams?', ['Otter','Beaver','Fox','Deer'],'Beaver','Beavers use branches and mud to build dams.'),
q('Science quiz','What gives the moon its visible light?', ['Its own fire','Reflected sunlight','Electricity','Starlight alone'],'Reflected sunlight','The Moon reflects light from the Sun.'),
q('Language quiz','Which word is a synonym for “joyful”?', ['Silent','Happy','Heavy','Careful'],'Happy','Joyful and happy have similar meanings.'),
q('Logic puzzle','All roses are flowers. Some flowers are yellow. Must every rose be yellow?', ['Yes','No'],'No','The statements do not tell us the color of every rose.'),
q('Logic puzzle','If yesterday was Monday, what day is tomorrow?', ['Tuesday','Wednesday','Thursday','Sunday'],'Wednesday','Today is Tuesday, so tomorrow is Wednesday.'),
q('Odd one out','Which item does not belong with the others?', ['Apple','Banana','Carrot','Orange'],'Carrot','Carrot is a vegetable; the other items are fruits.'),
q('Logic puzzle','A basket has 3 red balls and 2 blue balls. How many balls are in it?', ['3','4','5','6'],'5','Add the two quantities: 3 + 2 = 5.'),
q('Logic puzzle','Which is the only number that is both even and prime?', ['1','2','4','9'],'2','Every other even integer greater than 2 is divisible by 2.'),
q('Riddle','I have a face and hands, but no arms or legs. What am I?', ['A clock','A chair','A book','A shoe'],'A clock','An analog clock has a face and hands.'),
q('Riddle','What has a neck but no head?', ['A bottle','A tree','A cloud','A carpet'],'A bottle','A bottle has a neck below its opening.'),
q('Riddle','What gets wetter the more it dries?', ['A towel','A candle','A pencil','A mirror'],'A towel','A towel absorbs water as it dries something.'),
q('Riddle','What has many keys but cannot open a door?', ['A piano','A ladder','A basket','A ruler'],'A piano','Piano keys are used to play notes.'),
q('Riddle','Which word becomes shorter when you add two letters to it?', ['Short','Tall','Long','Wide'],'Short','Add “er” to “short” to make “shorter.”'),
q('Math quiz','A dozen eggs means how many eggs?', ['6','10','12','15'],'12','A dozen is a group of twelve.'),
q('Math quiz','What is one quarter of 20?', ['4','5','10','15'],'5','20 divided by 4 equals 5.'),
q('Math quiz','What is 7 × 8?', ['48','54','56','64'],'56','Seven groups of eight make 56.'),
q('Math quiz','How many minutes are in 2 hours?', ['60','90','100','120'],'120','There are 60 minutes in each hour.'),
q('Math quiz','Which fraction is equal to one half?', ['2/3','2/4','3/4','1/3'],'2/4','Divide the numerator and denominator by 2.'),
word('EIRDFN','FRIEND','Someone you enjoy spending time with.'),
word('TNERAG','GARNET','A red gemstone.'),
word('KBOO','BOOK','Something you read.'),
word('LPAEN','PLANE','It flies through the sky.'),
word('NDEAGR','GARDEN','A place to grow plants.'),
word('WREOLF','FLOWER','A colorful bloom.'),
word('CPILNE','PENCIL','Something used to write or draw.'),
word('RTORAC','CARROT','An orange vegetable.'),
word('NHTOR','THORN','A sharp point on some plants.'),
word('BRAEZ','ZEBRA','A striped animal.'),
pattern('2, 4, 6, 8, ?',10,'Add 2 each time.'),
pattern('5, 10, 15, 20, ?',25,'Add 5 each time.'),
pattern('1, 4, 9, 16, ?',25,'These are square numbers.'),
pattern('3, 6, 12, 24, ?',48,'Double each number.'),
pattern('50, 45, 40, 35, ?',30,'Subtract 5 each time.'),
pattern('1, 1, 2, 3, 5, 8, ?',13,'Add the previous two numbers.'),
pattern('10, 20, 40, 80, ?',160,'Multiply by 2 each time.'),
pattern('100, 90, 80, 70, ?',60,'Subtract 10 each time.'),
pattern('7, 14, 21, 28, ?',35,'Count by sevens.'),
pattern('2, 5, 8, 11, ?',14,'Add 3 each time.'),
search('ROSE','A beautiful garden flower.'),
search('OCEAN','A huge body of salt water.'),
search('PIANO','An instrument with black and white keys.'),
search('HAPPY','A cheerful feeling.'),
search('CLOUD','A floating mass of tiny water droplets.'),
memory('Garden',['🌻','🌷','🍃','🌱']),
memory('Ocean',['🐠','🐚','🐙','🐬']),
memory('Fruit',['🍎','🍐','🍇','🍓']),
memory('Animals',['🐶','🐱','🐰','🦋']),
memory('Travel',['🚲','🚗','🚆','✈️'])
];
function random(seed){let a=(seed|0)||1;return ()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return (a>>>0)/4294967296}}
function shuffle(items,seed){const a=items.slice(),r=random(seed);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function day(){const now=new Date();return {number:Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000),label:new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric'}).format(now)}}
function dailyIndex(n){const cycle=Math.floor(n/activities.length),offset=((n%activities.length)+activities.length)%activities.length;return shuffle(activities.map((_,i)=>i),cycle+7919)[offset]}
let today=day(),index=dailyIndex(today.number),practice=false,done=false,held=[],matched=new Set(),memoryLocked=false,memoryTimer=null,version=0,selection=null;
const board=host.querySelector('#challenge-board'),type=host.querySelector('#challenge-type'),prompt=host.querySelector('#challenge-prompt'),clue=host.querySelector('#challenge-hint'),feedback=host.querySelector('#challenge-feedback'),date=host.querySelector('#challenge-date'),status=host.querySelector('#challenge-status'),todayButton=host.querySelector('#challenge-today'),practiceButton=host.querySelector('#challenge-practice'),resetButton=host.querySelector('#challenge-reset');
function stored(){try{return localStorage.getItem('sami-bright-daily-'+today.number)==='done'}catch{return false}}
function say(message,kind=''){feedback.textContent=message;feedback.dataset.kind=kind}
function finish(message){done=true;say(message,'correct');if(!practice){try{localStorage.setItem('sami-bright-daily-'+today.number,'done')}catch{};status.textContent='Today’s challenge completed!'}else status.textContent='Practice completed!'}
function button(label,fn,cls='challenge-option'){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.addEventListener('click',fn);return b}
function check(a,entry){if(done)return;const value=String(entry).trim().toUpperCase().replace(/\s+/g,'');const expected=String(a.answer).toUpperCase().replace(/\s+/g,'');if(value===expected){finish('Correct! '+(a.explanation||'Well done.'));return true}say('Not quite. Try again!','retry');return false}
function choices(a){const opts=document.createElement('div');opts.className='challenge-options';a.options.forEach(o=>{const b=button(o,()=>{if(done)return;opts.querySelectorAll('button').forEach(x=>x.classList.remove('wrong'));if(check(a,o)){b.classList.add('right');opts.querySelectorAll('button').forEach(x=>x.disabled=true)}else b.classList.add('wrong')});opts.append(b)});board.append(opts)}
function input(a){const form=document.createElement('form');form.className='challenge-form';const field=document.createElement('input');field.type='text';field.placeholder=a.numeric?'Enter a number':'Type your answer';field.setAttribute('aria-label','Your answer');field.autocomplete='off';field.maxLength=40;if(a.numeric)field.inputMode='numeric';const submit=document.createElement('button');submit.type='submit';submit.className='button';submit.textContent='Check answer';form.append(field,submit);form.addEventListener('submit',e=>{e.preventDefault();if(!field.value.trim()){say('Enter your answer first.','retry');return}if(check(a,field.value)){submit.disabled=true;field.disabled=true}else{field.focus();field.select()}});board.append(form)}
function hunt(a){const n=6,r=random(index*431+2981),cells=Array.from({length:n*n},()=>String.fromCharCode(65+Math.floor(r()*26)));const vertical=index%2===0,len=a.word.length,rr=vertical?Math.floor(r()*(n-len+1)):Math.floor(r()*n),cc=vertical?Math.floor(r()*n):Math.floor(r()*(n-len+1));for(let k=0;k<len;k++)cells[(rr+(vertical?k:0))*n+cc+(vertical?0:k)]=a.word[k];const grid=document.createElement('div');grid.className='challenge-hunt';grid.setAttribute('aria-label','Six by six letter grid');cells.forEach((letter,pos)=>{let b=button(letter,()=>{if(done)return;if(selection===null){selection=pos;grid.querySelectorAll('button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');say('Now select the last letter.');return}const row1=Math.floor(selection/n),col1=selection%n,row2=Math.floor(pos/n),col2=pos%n,steps=Math.max(Math.abs(row2-row1),Math.abs(col2-col1));let path=[];if(row1===row2||col1===col2){for(let j=0;j<=steps;j++)path.push((row1+Math.sign(row2-row1)*j)*n+col1+Math.sign(col2-col1)*j)}const found=path.map(x=>cells[x]).join('');selection=null;grid.querySelectorAll('button').forEach(x=>x.classList.remove('selected'));if(found===a.word||found.split('').reverse().join('')===a.word){path.forEach(x=>grid.children[x].classList.add('right'));grid.querySelectorAll('button').forEach(x=>x.disabled=true);finish('You found '+a.word+'!')}else say('Not that path. Select the first and last letters of the word.','retry')},'challenge-cell');b.setAttribute('aria-label',letter+', row '+(Math.floor(pos/n)+1)+', column '+(pos%n+1));grid.append(b)});board.append(grid);say('Select the first letter, then the last letter (across or down).')}
function match(a){const icons=shuffle([...a.items,...a.items],index*199+today.number);const grid=document.createElement('div');grid.className='challenge-memory';const captured=version;icons.forEach((symbol,i)=>{let b=button('?',()=>{if(done||memoryLocked||matched.has(i)||held.includes(i))return;b.textContent=symbol;b.setAttribute('aria-label','Tile '+(i+1)+': '+symbol);b.classList.add('selected');held.push(i);if(held.length!==2)return;let [first,second]=held;if(icons[first]===icons[second]){matched.add(first);matched.add(second);for(let k of held){grid.children[k].classList.add('right');grid.children[k].disabled=true}held=[];if(matched.size===icons.length)finish('You matched all four pairs!');else say((matched.size/2)+' of 4 pairs found.','correct')}else{memoryLocked=true;say('Try another pair.','retry');memoryTimer=setTimeout(()=>{if(captured!==version)return;for(let k of held){let tile=grid.children[k];tile.textContent='?';tile.classList.remove('selected');tile.setAttribute('aria-label','Hidden tile '+(k+1))}held=[];memoryLocked=false},850)}},'challenge-tile');b.setAttribute('aria-label','Hidden tile '+(i+1));grid.append(b)});board.append(grid);say('Reveal any two tiles by tapping them.')}
function render(){clearTimeout(memoryTimer);version++;done=false;held=[];matched=new Set();memoryLocked=false;selection=null;const a=activities[index];date.textContent=practice?'Practice mode':today.label;status.textContent=practice?'Try another activity at any time.':stored()?'You finished today’s challenge. Play again if you like.':'A different activity every day.';type.textContent=a.label;prompt.textContent=a.prompt;clue.textContent=a.clue|| (a.type==='choice'?'Choose one answer.':a.type==='memory'?'Tap two tiles to reveal them.':a.type==='hunt'?'The word is hidden across or down.':'Find the missing number.');board.replaceChildren();say('');todayButton.hidden=!practice;if(a.type==='choice')choices(a);else if(a.type==='text')input(a);else if(a.type==='hunt')hunt(a);else match(a)}
practiceButton.addEventListener('click',()=>{let previous=index;index=Math.floor(Math.random()*activities.length);if(index===previous)index=(index+1)%activities.length;practice=true;render()});
todayButton.addEventListener('click',()=>{practice=false;index=dailyIndex(today.number);render()});
resetButton.addEventListener('click',render);
setInterval(()=>{let newDay=day();if(newDay.number!==today.number){today=newDay;index=dailyIndex(today.number);practice=false;render()}},30000);
render();
})();
