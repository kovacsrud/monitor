

let darab=5;

let root=document.getElementById('root');

let valaszto=document.getElementById('valaszto');

let kontener=document.createElement('div');
kontener.setAttribute('class','flex flex-row flex-wrap items-center justify-center');



function getData(){
    
    console.log(valaszto.value);

    while(kontener.firstChild){
        kontener.removeChild(kontener.firstChild);
    }
    fetch(`https://randomuser.me/api/?results=${valaszto.value}`)
    .then(res=>res.json())
    .then(adatok=>{
        
        adatok.results.forEach(user => {
            let card=document.createElement('div');
            card.setAttribute('class',"flex flex-col items-center justify-center bg-green-200 m-2 p-2 rounded-xl w-48");
            let nev=document.createElement('p');
            nev.textContent=user.name.title+" "+user.name.first+" "+user.name.last;
            let image=document.createElement('img');
            image.setAttribute('class','rounded-xl');
            image.src=user.picture.large

            card.appendChild(image);
            card.appendChild(nev);

            kontener.appendChild(card);            
        });
    })
    .catch(err=>alert(err));
}

root.appendChild(kontener);

getData();