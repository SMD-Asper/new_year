function timer2027() {
    const now = new Date();
    const newYear2027 = new Date('January 1, 2027 00:00:00').getTime();
    const diff = newYear2027 - now.getTime();
    
    if (diff < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days < 10 ? '0' + days : days;
    document.getElementById('hours').textContent = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').textContent = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').textContent = seconds < 10 ? '0' + seconds : seconds;
}

timer2027();
setInterval(timer2027, 1000);

const elka = document.getElementById('elka');
const elkaText = document.getElementById('elkaText');
let elkaGorit = false;

elka.onclick = function() {
    if (!elkaGorit) {
        elka.style.filter = 'drop-shadow(0 0 10px yellow)';
        elkaText.innerHTML = 'твоя хата горит ✨';
        elkaGorit = true;
    } else {
        elka.style.filter = 'none';
        elkaText.innerHTML = 'нажми на ёлку';
        elkaGorit = false;
    }
}

const pod1 = document.getElementById('pod1');
const pod2 = document.getElementById('pod2');
const pod3 = document.getElementById('pod3');
const ikona1 = document.getElementById('ikona1');
const ikona2 = document.getElementById('ikona2');
const ikona3 = document.getElementById('ikona3');
const nadpis1 = document.getElementById('nadpis1');
const nadpis2 = document.getElementById('nadpis2');
const nadpis3 = document.getElementById('nadpis3');

const vnutri = ['🧸', '⚽', '📱', '🎮', '🍬', '🧦'];

pod1.onclick = function() {
    if (ikona1.innerHTML === '🎁') {
        let rand = Math.floor(Math.random() * vnutri.length);
        ikona1.innerHTML = vnutri[rand];
        nadpis1.innerHTML = 'ура!';
    } else {
        ikona1.innerHTML = '🎁';
        nadpis1.innerHTML = 'открыть';
    }
}

pod2.onclick = function() {
    if (ikona2.innerHTML === '🎁') {
        let rand = Math.floor(Math.random() * vnutri.length);
        ikona2.innerHTML = vnutri[rand];
        nadpis2.innerHTML = 'ура!';
    } else {
        ikona2.innerHTML = '🎁';
        nadpis2.innerHTML = 'открыть';
    }
}

pod3.onclick = function() {
    if (ikona3.innerHTML === '🎁') {
        let rand = Math.floor(Math.random() * vnutri.length);
        ikona3.innerHTML = vnutri[rand];
        nadpis3.innerHTML = 'ура!';
    } else {
        ikona3.innerHTML = '🎁';
        nadpis3.innerHTML = 'открыть';
    }
}

let snowInterval = null;
const snowBtn = document.getElementById('snegVkl');
const noSnowBtn = document.getElementById('snegVikl');

function makeSnow() {
    if (snowInterval) return;
    
    snowInterval = setInterval(function() {
        let snow = document.createElement('div');
        snow.innerHTML = '❄️';
        snow.style.position = 'fixed';
        snow.style.left = Math.random() * 100 + '%';
        snow.style.top = '-20px';
        snow.style.fontSize = (Math.random() * 15 + 10) + 'px';
        snow.style.opacity = Math.random() * 0.7 + 0.3;
        snow.style.pointerEvents = 'none';
        snow.style.zIndex = '999';
        snow.style.willChange = 'transform';
        
        document.body.appendChild(snow);
        
        let startTime = null;
        let duration = Math.random() * 3000 + 4000;
        
        function animateSnow(timestamp) {
            if (!startTime) startTime = timestamp;
            let progress = timestamp - startTime;
            let percentage = Math.min(progress / duration, 1);
            
            let topPosition = -20 + (window.innerHeight + 40) * percentage;
            snow.style.top = topPosition + 'px';
            
            if (percentage < 1) {
                requestAnimationFrame(animateSnow);
            } else {
                if (snow.parentNode) snow.remove();
            }
        }
        
        requestAnimationFrame(animateSnow);
    }, 200);
}

snowBtn.onclick = function() {
    makeSnow();
    snowBtn.style.background = 'lightblue';
    noSnowBtn.style.background = 'gray';
}

noSnowBtn.onclick = function() {
    if (snowInterval) {
        clearInterval(snowInterval);
        snowInterval = null;
        
        let allSnow = document.querySelectorAll('div[style*="fixed"]');
        allSnow.forEach(function(s) {
            if (s.innerHTML === '❄️') s.remove();
        });
        
        snowBtn.style.background = 'gray';
        noSnowBtn.style.background = 'lightblue';
    }
}

const colorText = document.getElementById('cvetText');
const colorBtns = document.querySelectorAll('.cvet-btn');

colorBtns.forEach(function(btn) {
    btn.onclick = function() {
        let color = this.getAttribute('data-color');
        
        if (color === 'red') colorText.style.color = 'red';
        if (color === 'green') colorText.style.color = 'green';
        if (color === 'blue') colorText.style.color = 'blue';
        if (color === 'yellow') colorText.style.color = 'gold';
        
        colorText.style.textShadow = '2px 2px 5px black';
    }
});