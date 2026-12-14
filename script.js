const $ = i => document.getElementById(i), R = Math.random;
/* ---- EDIT HERE ---- */
const photos = [ // put files in a "photos" folder next to index.html: 1.jpg, 2.jpg ...
    ["photos/1.jpg", "that smile ✨"], ["photos/2.jpg", "bhai aise kapde pheno toh outfit check bhejdiya karo bhai 😭"], ["photos/3.jpg", "saree me toh tum khud he khud ko pasand karlo aisi lagti ho 💗"],
    ["photos/4.jpg", "you justtt slayeddd merii jann baddie se upar yarrrrr"], ["photos/5.jpg", "bhai tumne mere khene pe yeh dp rakh di thi yaar 👌"], ["photos/6.jpg", "tum maa kasam bhot kadak lagti yaarrr💗"]];
const reasons = [
    ["💌", "Mere Baju me Baithna", "jabh tumhare pass tumhare friends hote tabh bhi mere sath baithna (bhai dil aajata aap pe).", "Every story, thought, or little detail you trust me with means everything to me.But voh nishit vali baat me nahi baata paaya yaarrr ssoo ssorryy uske liye  . 💗", 1],
    ["🌸", "Your smile", "yeh internship bhi tumko dekhne ke liye karni thi, bhai tumne jabh aagese bola internship ka kadak yaar ekdum he 😭", "Seeing you smile genuinely makes me happy (Internship bhi worth it lagne lagi 🤣)"],

    ["🌷", "Your Senseless Jokes", "Ekdum dil se bolu na toh aisa lagta baat karna chati tum aagese(jo ki tum jaldi nahi karti ho) 💔", "kya kadak ladki ho yaarr tumm ekdum Aedi se choti tak bhot sahi ho yaar. 🌷"],
    ["✨", "Just being you", "You don't have to do anything extra to be appreciated (aise hi kamaal ki ho tum).", "Never change. You are completely wonderful just as you are (bhai dil aagya hai tumpe kya karu? 😭). ✨"]];
const vouchers = [

    ["💌", "24/7 Safe Space Talk", "ALWAYS", "Zero judgment, zero filters, full attention. Rant, laugh, or overthink — I'm always listening jabh baate share nahi bhi karna chaogi me jabardasti phuchnga."],
    ["☕", "Lunch Break Rescue", "COLLEGE", "Ek Baar tum break me sath baith jaona khel kahtam bhai lec me jaane ka maan he na hove."],
    ["🎁", "Mil sakte toh", "TODAY", "aagar mil paate toh alag he level ka kuch sooch rakha tha maine: yaar 25 page ka letter likhna vala tha jisme 2 toh likh diye the 😭"]];
const quotes = [
    ["Tum haar ke dil apna , Meri jeet amar kardo (pata hai samjh nahi aaya hoga).", "Aur tum wahi ho, Prashanti", "FOR YOU"],
    ["Tumhara sabke liye aacha hona , tumahre khudke liyee he aacha nahi hai anyways abh badi ho rahi ho toh syd yeh sabh samjh aajaye.", "Happy Birthday ✨", "DIL SE"]];
/* ------------------- */
let giftTm;
const hideGift = () => { clearTimeout(giftTm); $("giftOv").classList.remove("on"); $("giftOv").setAttribute("aria-hidden", "true"); $("garden").scrollIntoView({ behavior: "smooth" }) };
$("giftOv").onclick = hideGift;
$("open").onclick = () => { $("garden").classList.remove("hidden"); $("open").textContent = "A little more magic ♡"; $("giftOv").classList.add("on"); $("giftOv").setAttribute("aria-hidden", "false"); confetti(); sp(); clearTimeout(giftTm); giftTm = setTimeout(hideGift, 3000) };
// petals
const pe = () => { const p = document.createElement("span"); p.className = "petal"; p.textContent = ["✿", "♡", "❀", "🎈", "✨"][R() * 5 | 0]; p.style.left = R() * 100 + "vw"; p.style.fontSize = 12 + R() * 17 + "px"; const d = 7 + R() * 8; p.style.animationDuration = d + "s"; document.body.appendChild(p); setTimeout(() => p.remove(), d * 1e3) };
for (let i = 0; i < 10; i++)setTimeout(pe, i * 300); setInterval(pe, 900);
// fx
function burst(el, set, n = 8, up = 80) { const r = el.getBoundingClientRect(); for (let i = 0; i < n; i++) { const s = document.createElement("span"); s.className = "fx"; s.textContent = set[i % set.length]; s.style.cssText += `left:${r.left + r.width / 2 + (R() - .5) * r.width * .8}px;top:${r.top + r.height / 2}px;font-size:${14 + R() * 14}px;transition:all 1s cubic-bezier(.2,.8,.2,1)`; document.body.appendChild(s); requestAnimationFrame(() => { s.style.transform = `translate(${(R() - .5) * 120}px,-${30 + R() * up}px) rotate(${R() * 90}deg)`; s.style.opacity = 0 }); setTimeout(() => s.remove(), 1050) } }
function confetti() { for (let i = 0; i < 60; i++) { const s = document.createElement("span"); s.className = "fx"; s.textContent = ["🎉", "🎊", "💖", "✨", "🌸", "🎈"][i % 6]; s.style.cssText += `left:${R() * 100}vw;top:-20px;font-size:${16 + R() * 18}px;transition:transform ${2 + R() * 2}s ease-in,opacity 3.5s`; document.body.appendChild(s); requestAnimationFrame(() => { s.style.transform = `translate(${(R() - .5) * 160}px,${105}vh) rotate(${R() * 540}deg)`; s.style.opacity = .2 }); setTimeout(() => s.remove(), 4200) } }
function hearts() { for (let i = 0; i < 22; i++) { const h = document.createElement("span"); h.className = "fx"; h.textContent = ["♡", "💗", "✿", "🎂"][i % 4]; h.style.cssText += `left:${R() * 100}vw;top:${50 + R() * 40}vh;font-size:${16 + R() * 22}px;transition:transform 1.4s,opacity 1.4s`; document.body.appendChild(h); requestAnimationFrame(() => { h.style.transform = `translateY(-${110 + R() * 190}px) rotate(${R() * 120 - 60}deg)`; h.style.opacity = 0 }); setTimeout(() => h.remove(), 1500) } }
// reasons (3D flip cards)
const opened = new Set(); let allDone = 0;
$("uprog").textContent = "0 of " + reasons.length + " cards unwrapped 🎀";
reasons.forEach(([ic, t, a, b, f], idx) => {
    const c = document.createElement("button"); c.type = "button"; c.className = "rc" + (f ? " f" : "");
    c.innerHTML = `<div class="rc-inner"><div class="rc-face rc-front"><div class="rc-head"><span class="rc-ic">${ic}</span>${f ? '<span class="badge">WHAT I LOVE MOST ♡</span>' : '<span class="rc-seal">BIRTHDAY CARD #' + (idx + 1) + '</span>'}</div><div><b>${t}</b><small>${a}</small></div><div class="rc-foot"><span>for Prashanti 🌷</span><span>tap to unwrap 🎁</span></div></div><div class="rc-face rc-back"><div class="rc-head"><span class="rc-ic">${ic}</span><span class="rc-seal">UNWRAPPED ✨</span></div><div><b>${t}</b><p>${b}</p></div><div class="rc-foot"><span>— Vivek ♡</span><span>tap to flip back</span></div></div></div>`;
    c.onclick = () => { const o = c.classList.toggle("on"); if (o) { opened.add(idx); burst(c, ["✨", "♡", "🌸", "🎀"], 7); sp(); $("uprog").textContent = opened.size === reasons.length ? "All " + reasons.length + " unwrapped! You're so loved ✨" : opened.size + " of " + reasons.length + " cards unwrapped 🎀"; if (opened.size === reasons.length && !allDone) { allDone = 1; $("uprog").classList.add("done"); hearts(); confetti() } } }; $("reasons").appendChild(c)
});
// birthday vouchers
vouchers.forEach(([ic, t, tag, desc]) => {
    const v = document.createElement("button"); v.type = "button"; v.className = "vc";
    v.innerHTML = `<div class="vtop"><span class="vic">${ic}</span><span class="vtag">${tag}</span></div><b>${t}</b><small>${desc}</small><span class="vstamp">TAP TO CLAIM 🎟️</span>`;
    v.onclick = () => { const on = v.classList.toggle("claimed"); v.querySelector(".vstamp").textContent = on ? "CLAIMED ✓" : "TAP TO CLAIM 🎟️"; if (on) { burst(v, ["🎟️", "✨", "💖", "🎁"], 8); sp() } if (document.querySelectorAll(".vc.claimed").length === vouchers.length) hearts() }; $("vouchers").appendChild(v)
});
// photo wall
photos.forEach(([src, cap]) => {
    const l = document.createElement("label"); l.className = "pol"; l.innerHTML = `<div class="ph"><img src="${src}" alt="${cap}"></div><span class="cp">${cap}</span><input type="file" accept="image/*">`;
    const img = l.querySelector("img"), ph = l.querySelector(".ph"), inp = l.querySelector("input");
    const empty = () => { img.style.display = "none"; ph.insertAdjacentHTML("beforeend", '<span class="e">📷<br>tap to add a photo<br><small>(or save as ' + src + ')</small></span>'); inp.style.display = ""; l.onclick = null };
    img.onerror = empty;
    inp.onchange = () => { const f = inp.files[0]; if (!f) return; img.src = URL.createObjectURL(f); img.style.display = ""; ph.querySelectorAll(".e").forEach(e => e.remove()); img.onerror = null; l.dataset.set = 1 };
    l.addEventListener("click", e => { if (img.style.display !== "none" && img.complete && img.naturalWidth) { e.preventDefault(); $("lbi").src = img.src; $("lb").classList.add("on") } });
    $("wall").appendChild(l)
});
$("lb").onclick = () => $("lb").classList.remove("on");
// special quotes
quotes.forEach(([txt, note, tag]) => {
    const q = document.createElement("button"); q.type = "button"; q.className = "qcard";
    q.innerHTML = `<p>“${txt}”</p><div class="qfoot"><span>${note}</span><span class="qtag">${tag}</span></div>`;
    q.onclick = () => { const on = q.classList.toggle("on"); q.querySelector(".qtag").textContent = on ? "KEPT ♡" : tag; if (on) { burst(q, ["✨", "💗", "✍️", "🌸"], 6); sp() } };
    $("quotes").appendChild(q);
});
// final
const pr = ["Haww! 🥺 Aise kaise accha nahi laga? Birthday pe toh double mehnat karunga! 😤💗", "Jhooth bol rahi ho! Thoda sa toh muskurayi na screen dekh ke? Pakda gaya! 🙈✨", "Chalo koi nahi, kal chocolate khila ke manana padega! 😭🍫", "Moh Maaya se bach ke kahan jaogi Prashanti? Haar maan lo aur 'Of course' daba do! 😂💗", "Ab toh haar nahi maan raha... jab tak 'Of course' na bolo, roz bore karunga! 🌷✨"],
    pb = ["Sach me nahi laga? 🥺", "Jhooth mat bolo 🙈", "Accha ab maan bhi jao 😭💗", "Haaye meri kismat 💔🤣", "Ek baar fir soch lo 🥺"]; let pc = 0;
const bq = (t) => { $("bq").textContent = t; $("bq").classList.remove("b"); void $("bq").offsetWidth; $("bq").classList.add("b") };
$("no").onclick = () => { sad(); $("no").classList.remove("wob"); void $("no").offsetWidth; $("no").classList.add("wob"); bq(pc % 2 ? "🥀" : "🥺"); setTimeout(() => { if (["🥺", "🥀"].includes($("bq").textContent)) $("bq").textContent = "🍫💐" }, 1600); burst($("no"), ["🥺", "💔", "🌧️", "😭", "🙈", "🍫", "🧸"], 9, 60); $("yes").classList.add("pulse"); $("rep").textContent = pr[pc % 5]; $("no").textContent = pb[pc % 5]; pc++ };
$("yes").onclick = () => { $("rep").textContent = pc ? "Dekha! Mujhe pata tha pasand aayega! 🥳💗 Moh Maaya wins! Happy Birthday, Prashanti. 🎂" : "Yay! Here's to more laughs, deep talks, and little moments in our Moh Maaya. Happy Birthday! 💗🎂"; bq("💐✨"); $("yes").classList.remove("pulse"); $("no").textContent = "Nahi mujhe aacha nahi laga 😤"; hearts(); confetti(); sp() };
$("shy").onclick = () => { $("rep").textContent = "I'll take that as a win! Happy Birthday, Prashanti. 🌷🎂"; bq("💐"); $("yes").classList.remove("pulse"); hearts(); sp() };
// audio: warm music-box & soft piano "Happy Birthday" instrumental + sparkle
let ac, on = 0, tm, sg, lid = 0;
const N = { C3: 130.81, E3: 164.81, F3: 174.61, G3: 196, A3: 220, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const mel = [["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2], ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2], ["G4", .75], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2], ["F5", .75], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3]];
const chords = [[1, ["C3", "G3", "E4"], 3], [4, ["G3", "D4", "F4"], 3], [7, ["G3", "D4", "F4"], 3], [10, ["C3", "G3", "E4"], 3], [13, ["C3", "G3", "E4"], 3], [16, ["E3", "B3"], 1], [17, ["F3", "C4", "A4"], 3], [20, ["G3", "C4", "E4"], 2], [22, ["G3", "B3", "F4"], 1], [23, ["C3", "G3", "E4"], 3]];
function note(dest, f, t, dur, v, type = "sine") {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(v, t + .025);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .04);
}
function loop(id) {
    if (!on || id !== lid) return;
    const B = .58, t0 = ac.currentTime + .12;
    let b = 0;
    mel.forEach(([k, len]) => {
        const t = t0 + b * B, d = len * B;
        note(sg, N[k], t, d * 1.35, .085, "sine");
        note(sg, N[k] * 2, t, Math.min(d * .6, .45), .012, "triangle");
        b += len;
    });
    chords.forEach(([sb, ks, len]) => ks.forEach((k, i) => note(sg, N[k], t0 + sb * B + i * .06, len * B * 1.15, .028, "sine")));
    tm = setTimeout(() => loop(id), (b * B + 1.3) * 1e3);
}
$("mt").onclick = () => {
    on = !on; $("mt").textContent = on ? "♪ Soft Sound: on 🎂" : "♪ Soft Sound: off";
    if (on) {
        try {
            ac = ac || new (window.AudioContext || window.webkitAudioContext)();
            ac.resume();
            const id = ++lid;
            sg = ac.createGain(); sg.gain.setValueAtTime(.0001, ac.currentTime); sg.gain.linearRampToValueAtTime(1, ac.currentTime + .08);
            const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1800;
            const dly = ac.createDelay(); dly.delayTime.value = .28;
            const fb = ac.createGain(); fb.gain.value = .22;
            const wet = ac.createGain(); wet.gain.value = .28;
            sg.connect(lp); lp.connect(ac.destination);
            lp.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(ac.destination);
            loop(id);
        } catch (_) { $("mt").textContent = "♪ Music unavailable" }
    } else {
        clearTimeout(tm); lid++;
        if (sg && ac) { const old = sg; old.gain.setTargetAtTime(.0001, ac.currentTime, .05); setTimeout(() => old.disconnect(), 300) }
    }
};
function tone(fs, gap, v = .035, dur = .28) { if (!on || !ac) return; fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * gap; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + .02) }) }
const sp = () => tone([659.25, 783.99, 1046.5], .07), sad = () => tone([440, 392, 349.23], .12, .035, .22);
