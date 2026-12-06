// const obs=new IntersectionObserver(entries =>{
//     entries.forEach(e=>{if (e.isIntersecting)e.target.classList.add('visible');});
// });
// document.querySelectorAll('section').forEach(s =>{s.classList.add('reveal'); obs.observe(s);});
const obs = new IntersectionObserver(entries =>{
    entries.forEach(e =>{
        if (e.isIntersecting) {
            e.target.classList.add('visible');
        }else {
            e.target.classList.remove('visible');
        }
    });
}, {threshold:0.2});

document.querySelectorAll('section').forEach(s => {
    s.classList.add('reveal');
    obs.observe(s);
});