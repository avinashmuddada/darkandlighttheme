function darkMode(){
    let d=document.getElementsByTagName('body')
    d[0].id="dark"
    document.getElementById('heading').innerHTML="This is dark theme"
}
function ligthMode(){
    let l=document.getElementsByTagName('body')
    l[0].id="light"
document.getElementById('heading').innerHTML="This is light theme"
}