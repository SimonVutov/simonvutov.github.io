// Curated website subset of the canonical career evidence in LifeInfo.md.
// Update LifeInfo.md first when a date, metric, or core accomplishment changes.
document.getElementById('year').textContent = new Date().getFullYear()
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const typingWords = ['Shipping', 'Building', 'Debugging', 'Testing']
const typingEl = document.getElementById('typing-word')
let typingIndex = 0

if (!reducedMotion) setInterval(() => {
    typingIndex = (typingIndex + 1) % typingWords.length
    typingEl.animate(
        [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(8px)' },
        ],
        { duration: 160, easing: 'ease-out' }
    ).onfinish = () => {
        typingEl.textContent = typingWords[typingIndex]
        typingEl.animate(
            [
                { opacity: 0, transform: 'translateY(-8px)' },
                { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 180, easing: 'ease-out' }
        )
    }
}, 6800)

const root = document.documentElement

function mixChannel(start, end, amount) {
    return Math.round(start + (end - start) * amount)
}

function mixRgb(start, end, amount) {
    return start.map((channel, index) => mixChannel(channel, end[index], amount)).join(' ')
}

function updateSkyGlow() {
    const scrollProgress = Math.min((window.scrollY / Math.max(window.innerHeight, 1)) * 1.8, 1)
    const glowProgress = scrollProgress * 0.75
    const sizeProgress = scrollProgress

    root.style.setProperty('--sky-blue-glow', mixRgb([57, 189, 248], [255, 82, 82], glowProgress))
    root.style.setProperty('--sky-purple-glow', mixRgb([155, 92, 255], [255, 105, 180], glowProgress))
    root.style.setProperty('--sky-blue-size', `${28 + 112 * sizeProgress}rem`)
    root.style.setProperty('--sky-purple-size', `${22 + 88 * sizeProgress}rem`)
}

window.addEventListener('scroll', updateSkyGlow, { passive: true })
window.addEventListener('resize', updateSkyGlow)
updateSkyGlow()

const experiences = [
    {
        timeframe: 'Apr 2026 - Present',
        position: 'Firmware Developer',
        company: 'UW Orbital',
        location: 'Waterloo, ON',
        link: 'https://www.uworbital.com/',
        points: [
            'Built a lossless C/Python binary logging protocol, reducing representative logs from 271 to 69 bytes (75%), validated with 34 automated tests.',
            'Separately reduced a cross-compiled RM46 development-board firmware image by 2.10% (6,944 bytes) using compile-time logging IDs.',
            'Added stream resynchronization, generated file-ID tables, cross-language golden vectors, runtime-selectable output, and ARM cross-compilation.',
            'Optimized firmware alarm dequeue from O(n) shifting to O(1) pop.',
        ],
        chips: ['C', 'Python', 'ARM', 'Binary Protocols', 'Testing'],
        proofLinks: [
            { label: 'Firmware PR #716', url: 'https://github.com/UWOrbital/obc-firmware/pull/716' },
            { label: 'Ground-station PR #89', url: 'https://github.com/UWOrbital/ground-station/pull/89' },
            { label: 'Build-size PR #756', url: 'https://github.com/UWOrbital/obc-firmware/pull/756' },
        ],
    },
    {
        timeframe: 'May 2026 - Aug 2026',
        position: 'Software Engineer Intern',
        company: 'Deephaven',
        location: 'Remote',
        link: 'https://deephaven.io/',
        points: [
            'Sharded cross-browser Playwright suites across six jobs, cutting end-to-end CI runtime from 53 to 22 minutes while preserving coverage.',
            'Built Java/React dashboard administration features for targeted maintenance banners, with access controls, persistent state, and timed expiration.',
            'Added programmatic sorting and controlled/default filtering across Python APIs, serialized props, TypeScript/React state, and IrisGrid.',
            'Designed 2D splitter-intersection resizing for deeply nested Golden Layout panels, including three- and four-way crossings and nine automated drag tests.',
        ],
        chips: ['TypeScript', 'React', 'Java', 'Python', 'Playwright'],
        proofLinks: [
            { label: '2D resizing PR #2701', url: 'https://github.com/deephaven/web-client-ui/pull/2701' },
            { label: 'CI PR #1361', url: 'https://github.com/deephaven/deephaven-plugins/pull/1361' },
            { label: 'Table controls PR #1358', url: 'https://github.com/deephaven/deephaven-plugins/pull/1358' },
        ],
    },
    {
        timeframe: 'Sept 2025 - Dec 2025',
        position: 'Software Engineer Intern',
        company: 'BitGo',
        location: 'Palo Alto, CA (Remote)',
        link: 'https://www.bitgo.com/',
        points: [
            "Implemented TypeScript transaction-intent verification for Wallet Platform's TSS signing path, with a feature-flagged warning-only rollout.",
            'Built three Prometheus metrics, six alert conditions, and Grafana instrumentation for verification failures.',
            'Implemented reusable transaction parsing for intent comparison across blockchain protocols and resolved transaction validation issues.',
        ],
        chips: ['TypeScript', 'Backend', 'Security', 'Prometheus', 'Grafana'],
    },
    {
        timeframe: 'Jan 2025 - Apr 2025',
        position: 'Software Engineer Intern',
        company: 'GenerativeModels.AI',
        location: 'Toronto, ON',
        link: 'https://www.generativemodels.ai/',
        points: [
            'Built FastAPI/FAISS semantic search over 70k documents with sub-800ms responses.',
            'Developed document-grounded RAG combining keyword and semantic retrieval; evaluated answer relevance and grounding with custom Python tests.',
            'Built React/Next.js product features including a custom editor and GPT co-writing.',
            'Automated Docker-based Airflow ingestion for 900k Amazon product listings.',
        ],
        chips: ['Python', 'FastAPI', 'FAISS', 'RAG', 'Next.js', 'Airflow'],
    },
    {
        timeframe: 'Oct 2024 - Mar 2025',
        position: 'Unity Vehicle Simulation Developer',
        company: 'MOBOTIC GmbH',
        location: 'Remote',
        link: 'https://github.com/SimonVutov/mobotic2',
        points: [
            'Built Unity/C# simulation features for interactive mobile-robot demos and customer-facing visualization.',
            'Implemented real-time 3D rendering and physics behavior to communicate robot capabilities clearly.',
        ],
        chips: ['Unity', 'C#', 'Simulation', 'Physics'],
    },
]

const projects = [
    {
        name: 'Invariant',
        tech: 'C++17, pybind11, NumPy, CMake',
        date: '2026',
        link: 'https://github.com/SimonVutov/invariant',
        description:
            'Reusable C++ numerical library with QR least-squares solving, NumPy-compatible Python bindings, packaging, CMake installation, and 13-job cross-platform CI.',
    },
    {
        name: 'CPPNN',
        tech: 'C++, Python, Image Classification, Invariant',
        date: '2025',
        link: 'https://github.com/SimonVutov/CPPNN',
        description:
            'C++ neural-network training reached 91.16% MNIST test accuracy after five epochs. A separate Invariant-backed Python classifier reached 54.14% CIFAR-10 test accuracy.',
    },
    {
        name: 'miniGPT',
        tech: 'Python, PyTorch, Transformers, Testing',
        date: 'Aug 2024',
        link: 'https://github.com/SimonVutov/miniGPT',
        description:
            '479K-parameter decoder-only PyTorch transformer with causal attention and resumable training checkpoints. Reduced Tiny Shakespeare held-out cross-entropy from 5.53 to 2.17 over 1,000 steps.',
    },
    {
        name: 'SimpleCar2',
        tech: 'Unity, C#, Physics Simulation',
        date: 'Aug 2025',
        link: 'https://github.com/SimonVutov/SimpleCar2',
        description:
            'Custom suspension, tire traction, and drivetrain models with torque curves, gear ratios, and RPM calculations. My Unity vehicle-physics technical tutorials have 100k+ combined YouTube views.',
        proofLinks: [
            { label: 'Watch the car-physics tutorial', url: 'https://www.youtube.com/watch?v=-8mOpC7A_jo' },
        ],
    },
]

const contributions = [
    {
        eyebrow: 'UW Orbital · C/Python',
        title: 'Lossless satellite binary logging',
        result: '271 → 69 bytes',
        description: 'Designed a compact cross-language wire format with corruption recovery, generated IDs, golden vectors, and ARM verification.',
        link: 'https://github.com/UWOrbital/obc-firmware/pull/716',
    },
    {
        eyebrow: 'UW Orbital · C / ARM',
        title: 'Smaller firmware build',
        result: '6,944 bytes saved',
        description: 'Reduced the cross-compiled RM46 development-board image by 2.10% using compile-time logging IDs.',
        link: 'https://github.com/UWOrbital/obc-firmware/pull/756',
    },
    {
        eyebrow: 'Deephaven · CI/CD',
        title: 'Faster cross-browser CI',
        result: '58% faster',
        description: 'Distributed Playwright suites across six browser/shard jobs and merged their reports without reducing test coverage.',
        link: 'https://github.com/deephaven/deephaven-plugins/pull/1361',
    },
    {
        eyebrow: 'Deephaven · Python/React',
        title: 'Controlled table state',
        result: 'API → UI',
        description: 'Added programmatic sorting and quick filters across Python APIs, serialized props, TypeScript state, and IrisGrid.',
        link: 'https://github.com/deephaven/deephaven-plugins/pull/1358',
    },
]

function renderExperience(items) {
    const mount = document.getElementById('experience')
    if (!mount) return

    items.forEach((exp) => {
        const marker = document.createElement('div')
        marker.className = 'timeline-marker reveal'
        marker.innerHTML = '<div class="timeline-dot"></div><div class="timeline-line"></div>'

        const section = document.createElement('article')
        section.className = 'experience-card reveal'

        const title = document.createElement('h3')
        title.className = 'entry-title'
        const linkStart = exp.link ? `<a href="${exp.link}" target="_blank" rel="noreferrer">` : ''
        const linkEnd = exp.link ? '</a>' : ''
        title.innerHTML = `${linkStart}${exp.position} <span class="entry-company">@ ${exp.company}</span>${linkEnd}`

        const meta = document.createElement('p')
        meta.className = 'entry-meta'
        meta.textContent = `${exp.location} • ${exp.timeframe}`

        const ul = document.createElement('ul')
        ul.className = 'entry-points'
        exp.points.forEach((point) => {
            const li = document.createElement('li')
            li.textContent = point
            ul.appendChild(li)
        })

        const chips = document.createElement('div')
        chips.className = 'chips'
        exp.chips.forEach((chip) => {
            const span = document.createElement('span')
            span.className = 'chip'
            span.textContent = chip
            chips.appendChild(span)
        })

        if (exp.proofLinks?.length) {
            const proof = document.createElement('div')
            proof.className = 'proof-links'
            exp.proofLinks.forEach((item) => {
                const anchor = document.createElement('a')
                anchor.href = item.url
                anchor.target = '_blank'
                anchor.rel = 'noreferrer'
                anchor.textContent = `${item.label} ↗`
                proof.appendChild(anchor)
            })
            section.append(title, meta, ul, chips, proof)
        } else {
            section.append(title, meta, ul, chips)
        }
        mount.append(marker, section)
    })
}

function renderProjects(items) {
    const mount = document.getElementById('projects')
    if (!mount) return

    items.forEach((project) => {
        const card = document.createElement('article')
        card.className = 'project-card reveal'

        const top = document.createElement('div')
        top.className = 'project-top'

        const title = document.createElement('h3')
        title.textContent = project.name

        const link = document.createElement('a')
        link.className = 'project-link'
        link.href = project.link
        link.target = '_blank'
        link.rel = 'noreferrer'
        link.ariaLabel = `${project.name} repository`
        link.textContent = '↗'

        const rule = document.createElement('div')
        rule.className = 'project-rule'

        const meta = document.createElement('p')
        meta.className = 'project-meta'
        meta.textContent = `${project.tech} • ${project.date}`

        const description = document.createElement('p')
        description.textContent = project.description

        top.append(title, link)
        card.append(top, rule, meta, description)
        if (project.proofLinks?.length) {
            const proof = document.createElement('div')
            proof.className = 'proof-links'
            project.proofLinks.forEach((item) => {
                const anchor = document.createElement('a')
                anchor.href = item.url
                anchor.target = '_blank'
                anchor.rel = 'noreferrer'
                anchor.textContent = `${item.label} ↗`
                proof.appendChild(anchor)
            })
            card.appendChild(proof)
        }
        mount.appendChild(card)
    })
}

renderExperience(experiences)
renderProjects(projects)

function renderContributions(items) {
    const mount = document.getElementById('contributions')
    if (!mount) return

    items.forEach((item) => {
        const card = document.createElement('a')
        card.className = 'contribution-card reveal'
        card.href = item.link
        card.target = '_blank'
        card.rel = 'noreferrer'
        card.innerHTML = `
            <p class="contribution-eyebrow">${item.eyebrow}</p>
            <div class="contribution-heading">
                <h3>${item.title}</h3>
                <span aria-hidden="true">↗</span>
            </div>
            <strong>${item.result}</strong>
            <p>${item.description}</p>
        `
        mount.appendChild(card)
    })
}

renderContributions(contributions)

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                revealObserver.unobserve(entry.target)
            }
        })
    },
    { threshold: 0.12 }
)

document.querySelectorAll('.reveal').forEach((el) => {
    if (reducedMotion) el.classList.add('is-visible')
    else revealObserver.observe(el)
})

const canvas = document.getElementById('stars')
const ctx = canvas.getContext('2d')
let stars = []

function resizeStars() {
    const ratio = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * ratio
    canvas.height = window.innerHeight * ratio
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

    const count = Math.floor(window.innerWidth * window.innerHeight * 0.00017)
    stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 0.7 + 0.35,
        opacity: Math.random() * 0.55 + 0.35,
        speed: Math.random() * 0.8 + 0.4,
        phase: Math.random() * Math.PI * 2,
    }))
}

function drawStars() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    stars.forEach((star) => {
        const opacity = reducedMotion
            ? star.opacity
            : 0.3 + Math.abs(Math.sin(Date.now() * 0.001 * star.speed + star.phase)) * 0.55
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
        ctx.fill()
    })

    if (!reducedMotion) requestAnimationFrame(drawStars)
}

resizeStars()
drawStars()
window.addEventListener('resize', () => {
    resizeStars()
    if (reducedMotion) drawStars()
})

function createShootingStar() {
    if (reducedMotion) return

    const field = document.getElementById('shooting-stars')
    const star = document.createElement('span')
    star.className = 'shooting-star'

    const side = Math.floor(Math.random() * 4)
    const offset = Math.random()
    const starts = [
        { x: offset * window.innerWidth, y: -20, angle: 45 },
        { x: window.innerWidth + 20, y: offset * window.innerHeight, angle: 135 },
        { x: offset * window.innerWidth, y: window.innerHeight + 20, angle: 225 },
        { x: -20, y: offset * window.innerHeight, angle: 315 },
    ]
    const start = starts[side]
    const distance = Math.max(window.innerWidth, window.innerHeight) * 1.2
    const dx = Math.cos((start.angle * Math.PI) / 180) * distance
    const dy = Math.sin((start.angle * Math.PI) / 180) * distance

    star.style.left = `${start.x}px`
    star.style.top = `${start.y}px`
    star.style.transform = `rotate(${start.angle}deg)`
    field.appendChild(star)

    star.animate(
        [
            { transform: `translate(0, 0) rotate(${start.angle}deg) scaleX(0.8)`, opacity: 0 },
            { opacity: 1, offset: 0.08 },
            { transform: `translate(${dx}px, ${dy}px) rotate(${start.angle}deg) scaleX(1.6)`, opacity: 0 },
        ],
        { duration: Math.random() * 1000 + 1400, easing: 'linear' }
    ).onfinish = () => star.remove()
}

if (!reducedMotion) {
    createShootingStar()
    setInterval(createShootingStar, 1350)
}
