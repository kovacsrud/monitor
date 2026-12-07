
let nev;
let szuletesidatum;
let kategoriak;
let ervenyesseg;


const maiDatum = new Date().toISOString().split('T')[0];
szuletesidatum=document.getElementById('szuletesidatum');
szuletesidatum.value=maiDatum;

ervenyesseg=document.getElementById('ervenyesseg');
ervenyesseg.value=maiDatum;


console.log(maiDatum);

function getFormData(){
    nev=document.getElementById('nev');
    
    szuletesidatum=document.getElementById('szuletesidatum');
        
    kategoriak=document.getElementById('kategoriak');
    
    ervenyesseg=document.getElementById('ervenyesseg');
    
    
    alert(`${nev.value},${szuletesidatum.value},${kategoriak.value},${ervenyesseg.value}`);
}

function sendData(){
    getFormData();

    console.log(szuletesidatum.value);

    const kat = Array.from(kategoriak.selectedOptions).map((option) => option.text);

    
    let sendobj={
        "nev":nev.value,
        "szuletesiDatum":szuletesidatum.value,
        "kategoriak":kat,
        "ervenyesseg":ervenyesseg.value
    }

    //alert(sendobj);
    fetch('http://localhost:3000/jogositvanyok',{
        method:"POST",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify(sendobj)
    })
    .then(res=>res.text())
    .then(valasz=>alert(valasz))
    .catch(err=>alert(err));

}