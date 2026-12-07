let root=document.getElementById('root');
let dataform=document.getElementById('form');
root.setAttribute('class','bg-red-300')
let valaszto=document.getElementById('valaszto');

let kontener=document.createElement('div');
kontener.setAttribute('class','flex flex-row flex-wrap items-center justify-center bg-red-300');
//kontener.setAttribute('class','grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 justify-items-center');


function modosit(user,id){

    deleteAllChild(dataform);
    console.log("Módosítás",id);
    console.log(user);
    dataform.appendChild(form(user));

}

function torol(user,id){

    console.log("Törlés");
    console.log(user);

}


function getData(){

    deleteAllChild(kontener);

    fetch(`http://localhost:3000/jogositvanyok`)
    .then(res=>res.json())
    .then(adatok=>{
        adatok.forEach(user => {
            let card=document.createElement('div');
            card.setAttribute('class','flex flex-col items-center justify-center bg-red-400 m-2 p-2 h-48 w-64 rounded-xl')
            
            let nev=document.createElement('p');
            nev.setAttribute('class','text-red-800 font-bold m-2')
            nev.textContent=user.nev;

            let modbutton=document.createElement('button');
            modbutton.textContent="Módosítás";
            modbutton.addEventListener('click',()=>modosit(user,"modositas"));
            let delbutton=document.createElement('button');
            delbutton.addEventListener('click',()=>torol(user,"torles"));

            delbutton.textContent="Törlés";
            card.appendChild(nev);
            card.appendChild(modbutton);
            card.appendChild(delbutton);
           
            kontener.appendChild(card);

        });

    })
    .catch(err=>alert(err));

    root.appendChild(kontener);
    


}


getData();