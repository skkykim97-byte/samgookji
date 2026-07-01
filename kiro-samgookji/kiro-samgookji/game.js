// ========== CHARACTER DATA (17명) ==========
const characters = [
    {
        id: 'caoao', name: '조조', kingdom: '魏', emoji: '👑',
        title: '난세의 간웅', role: '대장군',
        color: '#4A90D9', grade: 'SSR',
        tags: ['#야망가', '#결단력甲', '#워커홀릭', '#CEO기질'],
        desc: '목표를 향해 거침없이 달려가는 리더. 효율과 결과를 중시하며, 힘든 결정을 대신 내려주는 사람.',
        traits: { leadership: 5, strategy: 4, empathy: 2, creativity: 3, courage: 4 },
        bestMatch: '순욱', rival: '유비'
    },
    {
        id: 'liubei', name: '유비', kingdom: '蜀', emoji: '🤝',
        title: '인덕의 왕', role: '황제',
        color: '#27AE60', grade: 'SSR',
        tags: ['#공감왕', '#의리파', '#사람부자', '#인싸'],
        desc: '사람의 마음을 얻는 천재. 함께 성장하는 걸 중시하는 인맥 부자.',
        traits: { leadership: 4, strategy: 2, empathy: 5, creativity: 2, courage: 3 },
        bestMatch: '제갈량', rival: '조조'
    },
    {
        id: 'sunquan', name: '손권', kingdom: '吳', emoji: '⚖️',
        title: '균형의 군주', role: '대도독',
        color: '#E74C3C', grade: 'SSR',
        tags: ['#밸런스왕', '#인재발굴러', '#안정지향', '#경청러'],
        desc: '균형 감각이 뛰어난 리더. 적재적소에 사람을 배치하는 능력이 탁월한 타입.',
        traits: { leadership: 4, strategy: 3, empathy: 4, creativity: 2, courage: 3 },
        bestMatch: '주유', rival: '사마의'
    },
    {
        id: 'zhuge', name: '제갈량', kingdom: '蜀', emoji: '🪶',
        title: '천하의 기재', role: '군사',
        color: '#9B59B6', grade: 'SSR',
        tags: ['#천재', '#플래너', '#완벽주의', '#갓생러'],
        desc: '3수 앞을 내다보는 계획형 인간의 끝판왕. 플랜B까지 항상 준비된 전략가.',
        traits: { leadership: 3, strategy: 5, empathy: 3, creativity: 5, courage: 2 },
        bestMatch: '유비', rival: '주유'
    },
    {
        id: 'guanyu', name: '관우', kingdom: '蜀', emoji: '⚔️',
        title: '의리의 화신', role: '오호장군',
        color: '#C0392B', grade: 'SR',
        tags: ['#의리파', '#원칙주의', '#듬직함', '#찐친구'],
        desc: '한 번 마음 준 사람에게 끝까지 함께하는 의리파. 정의감 강한 진짜 사나이.',
        traits: { leadership: 3, strategy: 2, empathy: 3, courage: 5, creativity: 1 },
        bestMatch: '유비', rival: '여포'
    },
    {
        id: 'zhangfei', name: '장비', kingdom: '蜀', emoji: '🔥',
        title: '불같은 열정', role: '선봉장',
        color: '#E67E22', grade: 'SR',
        tags: ['#솔직담백', '#열정맨', '#올인체질', '#직진러'],
        desc: '감정에 솔직한 직진형 인간. 에너지 넘치고 한번 빠지면 올인하는 스타일.',
        traits: { leadership: 2, strategy: 1, empathy: 3, courage: 5, creativity: 2 },
        bestMatch: '관우', rival: '사마의'
    },
    {
        id: 'zhaoyun', name: '조운', kingdom: '蜀', emoji: '🐴',
        title: '완벽한 올라운더', role: '호위장군',
        color: '#3498DB', grade: 'SSR',
        tags: ['#올라운더', '#겸손왕', '#숨은에이스', '#만능'],
        desc: '뭘 해도 잘하지만 겸손한 타입. 결정적 순간에 빛나는 숨은 에이스.',
        traits: { leadership: 3, strategy: 3, empathy: 4, courage: 5, creativity: 3 },
        bestMatch: '유비', rival: '장료'
    },
    {
        id: 'simayi', name: '사마의', kingdom: '魏', emoji: '🦊',
        title: '인내의 최종보스', role: '태부',
        color: '#2C3E50', grade: 'SSR',
        tags: ['#인내왕', '#포커페이스', '#장기전문가', '#최종승자'],
        desc: '감정을 드러내지 않고 때를 기다리는 전략가. 마지막에 웃는 자.',
        traits: { leadership: 4, strategy: 5, empathy: 1, creativity: 4, courage: 3 },
        bestMatch: '장료', rival: '제갈량'
    },
    {
        id: 'zhouyu', name: '주유', kingdom: '吳', emoji: '🎵',
        title: '천재 미남 전략가', role: '대도독',
        color: '#E91E63', grade: 'SR',
        tags: ['#엘리트', '#자존심', '#다재다능', '#경쟁심'],
        desc: '재능 넘치는 엘리트. 자존심이 강한 완벽주의적 경쟁심의 소유자.',
        traits: { leadership: 3, strategy: 4, empathy: 2, creativity: 5, courage: 3 },
        bestMatch: '손권', rival: '제갈량'
    },
    {
        id: 'lubu', name: '여포', kingdom: '群', emoji: '💪',
        title: '최강의 무력', role: '무쌍장군',
        color: '#8E44AD', grade: 'SR',
        tags: ['#최강스펙', '#자유영혼', '#프리랜서', '#피지컬갑'],
        desc: '능력치 탑 of 탑! 한 곳에 머무르지 못하는 자유로운 프리랜서 기질.',
        traits: { leadership: 2, strategy: 1, empathy: 1, courage: 5, creativity: 3 },
        bestMatch: '초선', rival: '관우'
    },
    {
        id: 'lusun', name: '육손', kingdom: '吳', emoji: '🌊',
        title: '반전매력의 다크호스', role: '참모',
        color: '#00BCD4', grade: 'SR',
        tags: ['#반전매력', '#겸손한천재', '#다크호스', '#침착맨'],
        desc: '과소평가 받다가 결정적 순간에 모두를 놀라게 하는 신입 에이스.',
        traits: { leadership: 3, strategy: 5, empathy: 3, creativity: 4, courage: 3 },
        bestMatch: '손권', rival: '유비'
    },
    {
        id: 'ganning', name: '감녕', kingdom: '吳', emoji: '🏴‍☠️',
        title: '거침없는 해적왕', role: '선봉장',
        color: '#FF5722', grade: 'R',
        tags: ['#액션파', '#모험가', '#거침없는', '#자유인'],
        desc: '규칙보다 자유를, 안정보다 모험을 택하는 예측 불가능한 매력의 소유자.',
        traits: { leadership: 2, strategy: 2, empathy: 2, courage: 5, creativity: 4 },
        bestMatch: '손상향', rival: '장료'
    },
    {
        id: 'xunyu', name: '순욱', kingdom: '魏', emoji: '📋',
        title: '조용한 킹메이커', role: '상서령',
        color: '#607D8B', grade: 'SR',
        tags: ['#킹메이커', '#조용한실세', '#브레인', '#원칙주의'],
        desc: '뒤에서 모든 걸 설계하는 진짜 실세. 리더를 만드는 사람.',
        traits: { leadership: 3, strategy: 5, empathy: 3, creativity: 3, courage: 2 },
        bestMatch: '조조', rival: '가후'
    },
    {
        id: 'zhangliao', name: '장료', kingdom: '魏', emoji: '🛡️',
        title: '프로페셔널 전사', role: '정동장군',
        color: '#455A64', grade: 'R',
        tags: ['#프로', '#이직왕', '#적도인정', '#실력파'],
        desc: '어디에 있든 실력으로 인정받는 프로. 새 환경에서도 에이스가 되는 타입.',
        traits: { leadership: 3, strategy: 3, empathy: 2, courage: 5, creativity: 2 },
        bestMatch: '사마의', rival: '조운'
    },
    {
        id: 'jiayu', name: '가후', kingdom: '群', emoji: '🎭',
        title: '생존왕', role: '모사',
        color: '#795548', grade: 'SR',
        tags: ['#생존왕', '#처세술', '#현실주의', '#눈치왕'],
        desc: '어떤 상황에서도 살아남는 달인. 눈치 빠르고 상황 판단이 정확한 현실주의자.',
        traits: { leadership: 2, strategy: 5, empathy: 1, creativity: 4, courage: 2 },
        bestMatch: '조조', rival: '순욱'
    },
    {
        id: 'diaochan', name: '초선', kingdom: '群', emoji: '🌸',
        title: '난세의 히든카드', role: '책사',
        color: '#E91E63', grade: 'SR',
        tags: ['#분위기장악', '#인플루언서', '#히든카드', '#전략적매력'],
        desc: '사람의 마음을 움직이는 천재. 직접 싸우지 않아도 판을 뒤집는 사람.',
        traits: { leadership: 2, strategy: 4, empathy: 3, creativity: 5, courage: 3 },
        bestMatch: '여포', rival: '손상향'
    },
    {
        id: 'sunshangxiang', name: '손상향', kingdom: '吳', emoji: '🏹',
        title: '전투 공주', role: '여장군',
        color: '#FF6F00', grade: 'SR',
        tags: ['#걸크러시', '#독립적', '#주체적', '#액티브'],
        desc: '자기 길을 스스로 개척하는 독립적인 타입. 당당하고 활동적인 자유인.',
        traits: { leadership: 3, strategy: 2, empathy: 3, courage: 5, creativity: 3 },
        bestMatch: '감녕', rival: '초선'
    },
    {
        id: 'huangyueying', name: '황월영', kingdom: '蜀', emoji: '🔧',
        title: '숨은 천재 발명가', role: '공조',
        color: '#4CAF50', grade: 'SR',
        tags: ['#덕후', '#발명가', '#실력숨김', '#기술자'],
        desc: '자기 분야에 몰두하는 진정한 덕후. 겉으로 드러나지 않지만 실력은 탑급.',
        traits: { leadership: 2, strategy: 4, empathy: 3, creativity: 5, courage: 2 },
        bestMatch: '제갈량', rival: '주유'
    }
];

// ========== QUESTIONS (7개) ==========
const questions = [
    {
        text: '단톡방에서 여행 계획 세우는 중인데 아무도 안 정하고 있어. 어떻게 함?',
        options: [
            { text: '"내가 할게" — 숙소+동선 바로 정리해서 올림', scores: { leadership: 3, strategy: 2 } },
            { text: '다들 의견 물어보고 조율해서 정리함', scores: { empathy: 3, leadership: 1 } },
            { text: '누가 정하든 OK. 난 그냥 따라감 ㅋ', scores: { creativity: 2, empathy: 1 } },
            { text: '혼자 완벽한 계획표 만들어서 공유함', scores: { strategy: 3, creativity: 2 } }
        ]
    },
    {
        text: '좋아하는 사람이 생겼어. 어떻게 할 거야?',
        options: [
            { text: '계획적 접근. 취미 파악해서 우연한 만남 연출', scores: { strategy: 3, creativity: 2 } },
            { text: '고백 직행. 안 되면 빠르게 정리하고 다음으로', scores: { courage: 3, leadership: 1 } },
            { text: '친구부터 시작. 천천히 장기전으로', scores: { empathy: 3, strategy: 1 } },
            { text: '매력 어필에 집중. 알아서 끌려오게 만듦', scores: { creativity: 3, courage: 1 } }
        ]
    },
    {
        text: '팀플에서 무임승차하는 팀원 발견. 어떡함?',
        options: [
            { text: '대놓고 말함. "야 네 파트 이거야"', scores: { courage: 3, leadership: 2 } },
            { text: '증거 모아서 조용히 보고', scores: { strategy: 3, courage: 1 } },
            { text: '그냥 내가 다 해버림. 결과가 중요하니까', scores: { leadership: 2, strategy: 1 } },
            { text: '한 번은 기회 줌. 사정이 있을 수도 있잖아', scores: { empathy: 3, creativity: 1 } }
        ]
    },
    {
        text: '해외에서 1년 살 기회. 근데 혼자 가야 해.',
        options: [
            { text: '당장 감. 새로운 경험이 최고', scores: { courage: 3, creativity: 2 } },
            { text: '장단점 분석 후 커리어에 도움 되면 감', scores: { strategy: 3, leadership: 1 } },
            { text: '주변 사람들 의견 먼저 들어봄', scores: { empathy: 3, strategy: 1 } },
            { text: '가긴 가는데 완벽한 계획 세우고 감', scores: { strategy: 2, creativity: 2 } }
        ]
    },
    {
        text: 'SNS 게시물이 바이럴. 악플도 달리기 시작했어.',
        options: [
            { text: '팩트로 논리적 반박', scores: { courage: 3, strategy: 1 } },
            { text: '관심 = 파워. 더 올림', scores: { leadership: 2, creativity: 2 } },
            { text: '좀 상처받지만 응원에 집중', scores: { empathy: 3, courage: 1 } },
            { text: '왜 바이럴 됐는지 분석해서 활용', scores: { strategy: 3, creativity: 2 } }
        ]
    },
    {
        text: '모임에서 분위기가 어색해. 당신은?',
        options: [
            { text: '내가 나서서 분위기 이끔', scores: { leadership: 3, courage: 2 } },
            { text: '옆 사람이랑 소소하게 대화하면서 읽음', scores: { empathy: 3, strategy: 1 } },
            { text: '폰 보면서 자연스럽게. 억지로 안 맞춤', scores: { creativity: 2, courage: 1 } },
            { text: '한 명씩 말 걸어서 사람들 엮어줌', scores: { empathy: 2, leadership: 2 } }
        ]
    },
    {
        text: '인생 최대의 위기! 모든 게 꼬여버렸다. 어떡함?',
        options: [
            { text: '침착하게 현 상황 분석. 해결책은 반드시 있다', scores: { strategy: 3, leadership: 2 } },
            { text: '주변에 도움 요청. 혼자 할 필요 없지', scores: { empathy: 3, leadership: 1 } },
            { text: '몸으로 부딪힘. 일단 움직이면서 답 찾음', scores: { courage: 3, creativity: 1 } },
            { text: '때를 기다림. 지금은 참고 기회를 노림', scores: { strategy: 2, creativity: 2 } }
        ]
    }
];

// ========== STATE ==========
let currentQuestion = 0;
let scores = { leadership: 0, strategy: 0, empathy: 0, creativity: 0, courage: 0 };
let resultCharacter = null;
let bgmPlaying = false;
const numLabels = ['第一問','第二問','第三問','第四問','第五問','第六問','第七問'];
const numKr = ['一','二','三','四','五','六','七'];

// ========== CORE LOGIC ==========
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function startQuiz() {
    currentQuestion = 0;
    scores = { leadership: 0, strategy: 0, empathy: 0, creativity: 0, courage: 0 };
    showScreen('question');
    renderQuestion();
    if (!bgmPlaying) {
        const bgm = document.getElementById('bgm');
        bgm.volume = 0.3;
        bgm.play().then(() => { bgmPlaying = true; document.getElementById('bgmIcon').textContent = '🔊'; }).catch(() => {});
    }
}

function renderQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('progressFill').style.width = ((currentQuestion + 1) / questions.length * 100) + '%';
    document.getElementById('progressText').textContent = `${numKr[currentQuestion]} / ${numKr[questions.length - 1]}`;
    document.getElementById('qNumber').textContent = numLabels[currentQuestion];
    document.getElementById('qText').textContent = q.text;
    const opts = document.getElementById('qOptions');
    opts.innerHTML = '';
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.onclick = () => selectOption(i);
        opts.appendChild(btn);
    });
    const card = document.getElementById('questionCard');
    card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'fadeUp 0.4s ease';
}

function selectOption(idx) {
    // Ink splash effect
    triggerInkSplash();
    const selected = questions[currentQuestion].options[idx];
    Object.entries(selected.scores).forEach(([k, v]) => { scores[k] += v; });
    currentQuestion++;
    if (currentQuestion >= questions.length) {
        setTimeout(() => showScreen('loading'), 300);
        setTimeout(() => { calculateResult(); showResult(); }, 2500);
    } else {
        setTimeout(renderQuestion, 300);
    }
}

function triggerInkSplash() {
    const el = document.getElementById('inkSplash');
    el.classList.remove('active');
    el.offsetHeight;
    el.classList.add('active');
    setTimeout(() => el.classList.remove('active'), 700);
}

function calculateResult() {
    let bestMatch = null;
    let bestScore = -Infinity;
    const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
    const userProfile = {};
    Object.entries(scores).forEach(([k, v]) => { userProfile[k] = v / total; });

    characters.forEach(char => {
        const cTotal = Object.values(char.traits).reduce((a, b) => a + b, 0);
        let match = 0;
        Object.keys(userProfile).forEach(k => {
            const diff = Math.abs(userProfile[k] - char.traits[k] / cTotal);
            match -= diff * diff;
        });
        if (match > bestScore) { bestScore = match; bestMatch = char; }
    });
    resultCharacter = bestMatch;
}

function showResult() {
    showScreen('result');
    const char = resultCharacter;

    // Populate card
    document.getElementById('cardGrade').textContent = char.grade;
    document.getElementById('cardKingdom').textContent = char.kingdom;
    document.getElementById('portraitEmoji').textContent = char.emoji;
    document.getElementById('cardName').textContent = char.name;
    document.getElementById('cardTitle').textContent = char.title;
    document.getElementById('cardRole').textContent = char.role;
    document.getElementById('cardDesc').textContent = char.desc;
    document.getElementById('cardTags').innerHTML = char.tags.map(t => `<span class="card-tag">${t}</span>`).join('');
    document.getElementById('bestMatch').textContent = char.bestMatch;
    document.getElementById('rivalMatch').textContent = char.rival;

    // Power value
    const power = Object.values(char.traits).reduce((a, b) => a + b, 0) * 5 + Math.floor(Math.random() * 8);
    document.getElementById('powerValue').textContent = power;

    // Draw radar chart
    drawRadar('radarCanvas', char.traits, 200);

    // Card flip animation
    const flipInner = document.getElementById('cardFlipInner');
    flipInner.classList.remove('flipped');
    // Small delay then flip
    setTimeout(() => { flipInner.classList.add('flipped'); }, 100);

    // Show buttons after flip
    setTimeout(() => { document.getElementById('resultActions').classList.add('visible'); }, 1200);

    // Setup capture card
    setupCapture(char, power);
}

// ========== RADAR CHART ==========
function drawRadar(canvasId, traits, size) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cx = size / 2, cy = size / 2, r = size * 0.38;
    const labels = ['통솔', '지략', '매력', '정치', '무력'];
    const keys = ['leadership', 'strategy', 'empathy', 'creativity', 'courage'];
    const n = 5;
    const angleStep = (Math.PI * 2) / n;
    const startAngle = -Math.PI / 2;

    ctx.clearRect(0, 0, size, size);

    // Draw grid
    for (let level = 1; level <= 5; level++) {
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
            const angle = startAngle + i * angleStep;
            const x = cx + Math.cos(angle) * (r * level / 5);
            const y = cy + Math.sin(angle) * (r * level / 5);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(201,166,52,0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Draw axes
    for (let i = 0; i < n; i++) {
        const angle = startAngle + i * angleStep;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
        ctx.strokeStyle = 'rgba(201,166,52,0.2)';
        ctx.stroke();
    }

    // Draw data
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
        const idx = i % n;
        const angle = startAngle + idx * angleStep;
        const val = traits[keys[idx]] / 5;
        const x = cx + Math.cos(angle) * r * val;
        const y = cy + Math.sin(angle) * r * val;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.fillStyle = 'rgba(201,166,52,0.25)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(201,166,52,0.8)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw dots and labels
    ctx.font = '11px "Noto Sans KR", sans-serif';
    ctx.fillStyle = '#c9a634';
    ctx.textAlign = 'center';
    for (let i = 0; i < n; i++) {
        const angle = startAngle + i * angleStep;
        const val = traits[keys[i]] / 5;
        const x = cx + Math.cos(angle) * r * val;
        const y = cy + Math.sin(angle) * r * val;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#c9a634';
        ctx.fill();

        // Label
        const lx = cx + Math.cos(angle) * (r + 16);
        const ly = cy + Math.sin(angle) * (r + 16);
        ctx.fillStyle = '#888';
        ctx.fillText(labels[i], lx, ly + 4);
    }
}

// ========== CAPTURE & DOWNLOAD ==========
function setupCapture(char, power) {
    document.getElementById('capGrade').textContent = char.grade;
    document.getElementById('capKingdom').textContent = char.kingdom;
    document.getElementById('capEmoji').textContent = char.emoji;
    document.getElementById('capName').textContent = char.name;
    document.getElementById('capTitle').textContent = char.title;
    document.getElementById('capRole').textContent = char.role;
    document.getElementById('capTags').innerHTML = char.tags.map(t => `<span class="cap-tag">${t}</span>`).join('');
    document.getElementById('capBest').textContent = `💕 찰떡: ${char.bestMatch}`;
    document.getElementById('capRival').textContent = `⚔️ 라이벌: ${char.rival}`;
    document.getElementById('capPower').textContent = power;
    drawRadar('capRadar', char.traits, 180);
}

function downloadCard() {
    const wrapper = document.getElementById('captureWrapper');
    const captureEl = document.getElementById('captureCard');
    wrapper.style.left = '0';
    wrapper.style.top = '0';
    wrapper.style.zIndex = '99999';

    html2canvas(captureEl, {
        backgroundColor: '#141414',
        scale: 2,
        useCORS: true
    }).then(canvas => {
        wrapper.style.left = '-9999px';
        wrapper.style.zIndex = '-1';
        const link = document.createElement('a');
        link.download = `삼국지_${resultCharacter.name}_카드.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(() => {
        wrapper.style.left = '-9999px';
        alert('이미지 저장 실패! 스크린샷을 이용해주세요.');
    });
}

function retry() {
    document.getElementById('resultActions').classList.remove('visible');
    document.getElementById('cardFlipInner').classList.remove('flipped');
    currentQuestion = 0;
    scores = { leadership: 0, strategy: 0, empathy: 0, creativity: 0, courage: 0 };
    showScreen('intro');
}

// ========== BGM ==========
function toggleBGM() {
    const bgm = document.getElementById('bgm');
    if (bgmPlaying) {
        bgm.pause(); bgmPlaying = false;
        document.getElementById('bgmIcon').textContent = '🔇';
    } else {
        bgm.volume = 0.3;
        bgm.play().then(() => { bgmPlaying = true; document.getElementById('bgmIcon').textContent = '🔊'; }).catch(() => {});
    }
}

// ========== FALLING LEAVES BACKGROUND ==========
(function() {
    const canvas = document.getElementById('leafCanvas');
    const ctx = canvas.getContext('2d');
    let leaves = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createLeaf() {
        return {
            x: Math.random() * canvas.width,
            y: -20,
            size: Math.random() * 8 + 4,
            speedY: Math.random() * 1.2 + 0.4,
            speedX: Math.random() * 0.8 - 0.4,
            rotation: Math.random() * 360,
            rotSpeed: Math.random() * 2 - 1,
            opacity: Math.random() * 0.4 + 0.2,
            color: ['#c0392b','#d35400','#e67e22','#f39c12','#c9a634'][Math.floor(Math.random() * 5)]
        };
    }

    function init() {
        resize();
        leaves = [];
        for (let i = 0; i < 25; i++) {
            const leaf = createLeaf();
            leaf.y = Math.random() * canvas.height;
            leaves.push(leaf);
        }
    }

    function drawLeaf(l) {
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.rotation * Math.PI / 180);
        ctx.globalAlpha = l.opacity;
        ctx.fillStyle = l.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, l.size, l.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        leaves.forEach((l, i) => {
            l.y += l.speedY;
            l.x += l.speedX + Math.sin(l.y * 0.01) * 0.3;
            l.rotation += l.rotSpeed;
            if (l.y > canvas.height + 20) { leaves[i] = createLeaf(); }
            drawLeaf(l);
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    init();
    animate();
})();
