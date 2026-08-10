icon=document.getElementById(`icon`);

icon.onclick = function(){
  document.body.classList.toggle(`white-mode`);
  if(document.body.classList.contains(`white-mode`)){
    icon.src = `src/sun.png`;
  }
  else{
    icon.src = `src/moon.png`;
  }
}


function drizzyD(){
let heart = document.getElementById(`heart`);

  if(heart.classList.contains(`far`)){
heart.classList.remove(`far`);
heart.classList.add(`fas`);
   } else{
 heart.classList.remove(`fas`);
heart.classList.add(`far`);
  }
} 

function toggleSave(){
let save = document.getElementById(`save`);

  if(save.classList.contains(`far`)){
save.classList.remove(`far`);
save.classList.add(`faz`);
   } else{
 save.classList.remove(`faz`);
save.classList.add(`far`);
  }
} 