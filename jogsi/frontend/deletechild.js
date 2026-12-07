function deleteAllChild(elem){
    while(elem.firstChild){
        elem.removeChild(elem.firstChild);
    }
}