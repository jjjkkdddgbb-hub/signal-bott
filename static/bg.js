

<script>
// MATRIX ANIMATION
const canvas=document.getElementById("matrix");
const ctx=canvas.getContext("2d");
let width,height,columns,drops;
const size=15;
const symbols="01アイウエオカキクケコABCDEF";

function resize(){
 width=canvas.width=window.innerWidth;
 height=canvas.height=window.innerHeight;
 columns=Math.ceil(width/size);
 drops=Array(columns).fill(1);
}
window.addEventListener("resize",resize);
resize();

function matrix(){
 ctx.fillStyle="rgba(3,9,6,0.10)";
 ctx.fillRect(0,0,width,height);
 ctx.font=size+"px monospace";
 ctx.fillStyle="#24ff75";

 for(let i=0;i<drops.length;i++){
  let char=symbols[Math.floor(Math.random()*symbols.length)];
  ctx.fillText(char,i*size,drops[i]*size);
  if(drops[i]*size>height && Math.random()>.975)
   drops[i]=0;
  drops[i]++;
 }
 requestAnimationFrame(matrix);
}
matrix();

// LIVE DEMO VALUES
function update(){
 let cpu=Math.floor(55+Math.random()*35);
 let memory=Math.floor(40+Math.random()*35);
 document.getElementById("cpu").textContent=cpu+"%";
 document.getElementById("memory").textContent=memory+"%";
 document.getElementById("cpuBar").style.width=cpu+"%";
 document.getElementById("memBar").style.width=memory+"%";
 document.getElementById("speed").textContent=
  Math.floor(80+Math.random()*19)+"%";
}
setInterval(update,2500);
</script>

</body>
</html>
