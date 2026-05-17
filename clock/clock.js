const time=document.getElementById("time");
function showtime(){
    let current=new Date();
    let hours=current.getHours();
    const meridiem=hours>=12? "pm":"am";
    hours=hours%12||12;
    hours=hours.toString().padStart(2,"0");
    const minutes=current.getMinutes().toString().padStart(2,"0");
    const seconds=current.getSeconds().toString().padStart(2,"0");
    const ctime=`${hours} : ${minutes} : ${seconds}  ${meridiem}`;
    time.textContent=ctime;
    console.log(ctime)
}
showtime();
const clear=setInterval(showtime,1000);
setTimeout(()=>clearInterval(clear),5000);

