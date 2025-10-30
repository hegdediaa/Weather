:root{
  --size: 300px;
  --gap: 48px;
  --border-color: rgba(10,10,10,0.6);
}

/* reset */
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  background: #fff8b3; /* default outside for red card */
  transition: background 500ms ease;
  color:#111;
}

/* header */
header{padding-top:18px;text-align:center}
header h1{font-weight:500;margin-bottom:12px}

/* center helpers */
.center{
  min-height: calc(100vh - 60px);
  display:flex;
  align-items:center;
  justify-content:center;
}
.center-col{
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  flex-direction:column;
}

/* 2x2 grid */
.grid2{
  display:grid;
  grid-template-columns: repeat(2, var(--size));
  grid-template-rows: repeat(2, calc(var(--size) * 0.75));
  gap: var(--gap);
  justify-content:center;
  align-items:center;
}

/* outer square with visible thin dark border like your image */
.square{
  width: var(--size);
  height: calc(var(--size) * 0.75);
  border-radius: 36px;
  border: 3px solid var(--border-color);  /* visible border */
  display:flex;
  align-items:center;
  justify-content:center;
  background: linear-gradient(0deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  cursor:pointer;
  transition: transform 300ms ease, box-shadow 300ms ease;
  position:relative;
}

/* inner area (this will get different inside colors and active style) */
.square-inner{
  width: 92%;
  height: 92%;
  border-radius: 28px;
  padding: 14px;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:flex-start;
  gap:10px;
  text-align:center;
  transition: background 350ms ease, transform 300ms ease, box-shadow 300ms ease;
  color: #fff;
}

/* active inner (when clicked) */
.square-inner.active{
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 18px 40px rgba(0,0,0,0.25);
}

/* hover */
.square:hover{ transform: translateY(-6px); box-shadow: 0 12px 30px rgba(0,0,0,0.15) }

/* initial inside colors for each card (as you requested) */
#card-search .square-inner { background: #ff4d4d; }   /* red inside */
#card-random .square-inner { background: #4caf50; }   /* green inside */
#card-all .square-inner { background: #5dade2; }      /* sky blue inside */
#card-forecast .square-inner { background: #ff80ab; } /* pink inside */

/* buttons & inputs */
.square-inner input{
  padding:8px 10px;border:none;border-radius:8px;width:82%;outline:none;text-align:center;
}
.square-inner button{
  padding:8px 12px;border-radius:8px;border:none;background:rgba(255,255,255,0.18);color:#fff;cursor:pointer;
}

/* result text */
.result{margin-top:6px;font-weight:600}

/* full-screen view styles */
.hidden{display:none}
.full-card{
  width:min(980px,94%);
  max-height:86vh;
  overflow:auto;
  padding:18px;border-radius:12px;
  background:#ffffffd9;
  box-shadow: 0 18px 60px rgba(0,0,0,0.25);
}
.full-header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
#back-btn{padding:8px 12px;border-radius:8px;border:none;background:#111827;color:#fff;cursor:pointer}
.full-content{display:flex;flex-direction:column;gap:8px}
.city-row{display:flex;justify-content:space-between;padding:10px;border-radius:8px;background: #f1f1f1}
.city-row:nth-child(odd){background:#fff}

/* responsive adjustments */
@media (max-width:880px){
  :root{--size: 240px; --gap: 26px}
}
@media (max-width:600px){
  .grid2{grid-template-columns: 1fr; grid-template-rows: repeat(4, 170
