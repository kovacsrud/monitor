
let nev;
let szuletesidatum;
let kategoriak;
let ervenyesseg;

function getFormData(){
    nev=document.getElementById('nev');
    
    szuletesidatum=document.getElementById('szuletesidatum');
    
    kategoriak=document.getElementById('kategoriak');
    
    ervenyesseg=document.getElementById('ervenyesseg');
    alert(`${nev.value},${szuletesidatum.value},${kategoriak.value},${ervenyesseg.value}`);
}

function sendData(){
    getFormData();
    
    let sendobj={
        "nev":nev.value,
        "szuletesidatum":szuletesidatum.value,
        "kategoriak":kategoriak.value.split(','),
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