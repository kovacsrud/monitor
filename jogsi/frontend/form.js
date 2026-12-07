function form(data,id="alap"){

    console.log("Form");

    if(data!==undefined){
        console.log(data);
    } else {
        console.log("Nincs adat");
    }

    let formElem=document.createElement('form');
    formElem.setAttribute('id',id);
    formElem.setAttribute('class','flex flex-col items-center justify-center')
    let nev=document.createElement('input');

    nev.setAttribute('placeholder','Név');
    nev.setAttribute('class','w-64 bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow')

     if (data) {
        nev.value = data.nev;
    }

    let szuletesiDatum=document.createElement('input');
    szuletesiDatum.setAttribute('placeholder','Születési dátum');
    szuletesiDatum.setAttribute('class','w-64 bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow')

    if(data){
        szuletesiDatum.value=data.szuletesiDatum;
    }

    let kategoriak=document.createElement('input');
    kategoriak.setAttribute('placeholder','Kategóriák');
    kategoriak.setAttribute('class','w-64 bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow')

    if(data){
        kategoriak.value=data.kategoriak;
    }

    let ervenyesseg=document.createElement('input');
    ervenyesseg.setAttribute('placeholder','Érvényesség');
    ervenyesseg.setAttribute('class','w-64 bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow')

    if(data){
        ervenyesseg.value=data.ervenyesseg;
    }


    let button=document.createElement('button');

    button.textContent="Küldés"
    button.setAttribute('class','m-2 rounded bg-slate-800 py-1 px-2.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none');

    button.addEventListener('click',(e)=>{
        e.preventDefault();
        adatkuldes({
        "id":data?.id,
        "nev":nev.value,
        "szuletesiDatum":szuletesiDatum.value,
        "kategoriak":kategoriak.value,
        "ervenyesseg":ervenyesseg.value
    },"PUT")});

    formElem.appendChild(nev);
    formElem.appendChild(szuletesiDatum);
    formElem.appendChild(kategoriak);
    formElem.appendChild(ervenyesseg);
    formElem.appendChild(button);


    return(formElem);

}

function adatkuldes(data,method){
        
    
    console.log("Adatküldés");
    console.log(data.id);
    console.log(method);

    fetch(`http://localhost:3000/jogositvanyok/${data.id}`,{
        method:method,
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify(data)
    })
    .then(res=>res.text())
    .then(valasz=>{alert(valasz);getData();})
    .catch(err=>alert(err));

    
}