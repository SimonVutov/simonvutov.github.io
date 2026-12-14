// Recent public activity only; GitHub's Events API may delay or omit events.
// No credentials, private repository access, or third-party widgets are used.
;(() => {
    const list = document.getElementById('github-activity-list')
    const status = document.getElementById('github-activity-status')
    if (!list || !status) return

    const username = 'SimonVutov'
    const endpoint = `https://api.github.com/users/${username}/events/public?per_page=100`
    const cacheKey = 'simonvutov-public-activity-v1'
    const cacheLifetime = 15 * 60 * 1000
    const itemLimit = 6
    const dateFormat = new Intl.DateTimeFormat('en', {
        month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
    })

    function validRepo(value) {
        if (typeof value !== 'string') return false
        const parts = value.split('/')
        return parts.length === 2
            && /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(parts[0])
            && /^[a-z\d_.-]+$/i.test(parts[1])
            && !['.', '..'].includes(parts[1])
    }

    function validGitHubUrl(value) {
        try {
            const url = new URL(value)
            return url.protocol === 'https:' && url.hostname === 'github.com'
                && !url.port && !url.username && !url.password
        } catch {
            return false
        }
    }

    function cleanText(value, limit = 180) {
        return typeof value === 'string'
            ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, limit)
            : ''
    }

    function activityFromEvent(event) {
        if (!event || event.public !== true || !validRepo(event.repo?.name)) return null
        if (event.actor?.login?.toLowerCase() !== username.toLowerCase()) return null
        const timestamp = Date.parse(event.created_at)
        if (!Number.isFinite(timestamp)) return null

        const repo = event.repo.name
        const repoUrl = `https://github.com/${repo}`
        const payload = event.payload || {}
        const item = { repo, date: new Date(timestamp).toISOString() }

        if (event.type === 'PushEvent') {
            const branch = typeof payload.ref === 'string'
                ? payload.ref.replace(/^refs\/heads\//, '') : ''
            const head = typeof payload.head === 'string'
                && /^[a-f\d]{40,64}$/i.test(payload.head) ? payload.head : ''
            item.type = 'Pushed code'
            item.detail = [cleanText(branch, 100), head ? `Commit ${head.slice(0, 7)}` : 'View commit history']
                .filter(Boolean).join(' · ')
            item.url = head ? `${repoUrl}/commit/${head}`
                : branch ? `${repoUrl}/commits/${encodeURIComponent(branch)}` : `${repoUrl}/commits`
        } else if (event.type === 'PullRequestEvent') {
            if (!['opened', 'reopened', 'closed'].includes(payload.action)) return null
            const number = payload.number ?? payload.pull_request?.number
            if (!Number.isSafeInteger(number) || number < 1) return null
            item.type = payload.action === 'closed'
                ? payload.pull_request?.merged === true ? 'Merged pull request' : 'Closed pull request'
                : payload.action === 'reopened' ? 'Reopened pull request' : 'Opened pull request'
            const title = cleanText(payload.pull_request?.title)
            const branch = cleanText(payload.pull_request?.head?.ref)
            item.detail = `#${number}${title || branch ? ` · ${title || branch}` : ''}`
            item.url = `${repoUrl}/pull/${number}`
        } else if (event.type === 'ReleaseEvent' && payload.action === 'published') {
            const tag = cleanText(payload.release?.tag_name, 100)
            if (!tag) return null
            item.type = 'Published release'
            item.detail = cleanText(payload.release?.name) || tag
            item.url = `${repoUrl}/releases/tag/${encodeURIComponent(tag)}`
        } else {
            return null
        }

        return item
    }

    function selectActivity(events) {
        const seen = new Set()
        return events.map(activityFromEvent).filter(Boolean)
            .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
            .filter((item) => {
                if (seen.has(item.url)) return false
                seen.add(item.url)
                return true
            }).slice(0, itemLimit)
    }

    function readCache() {
        try {
            const cached = JSON.parse(localStorage.getItem(cacheKey))
            if (!cached || !Number.isFinite(cached.fetchedAt)
                || cached.fetchedAt > Date.now() || !Array.isArray(cached.items)) return null
            const items = cached.items.filter((item) => item && validRepo(item.repo)
                && validGitHubUrl(item.url) && Number.isFinite(Date.parse(item.date))
                && typeof item.type === 'string' && typeof item.detail === 'string')
                .slice(0, itemLimit)
            if (items.length !== Math.min(cached.items.length, itemLimit)) return null
            return { fetchedAt: cached.fetchedAt, items }
        } catch {
            return null
        }
    }

    function saveCache(items) {
        try {
            localStorage.setItem(cacheKey, JSON.stringify({ fetchedAt: Date.now(), items }))
        } catch {
            // Storage can be disabled; the fetched activity still renders normally.
        }
    }

    function render(items) {
        const fragment = document.createDocumentFragment()
        items.forEach((item) => {
            const row = document.createElement('li')
            row.className = 'github-activity-item'
            const link = document.createElement('a')
            link.className = 'github-activity-link'
            link.href = item.url
            link.target = '_blank'
            link.rel = 'noopener noreferrer'

            const copy = document.createElement('div')
            copy.className = 'github-activity-copy'
            const type = document.createElement('span')
            type.className = 'github-activity-type'
            type.textContent = cleanText(item.type, 60)
            const repo = document.createElement('strong')
            repo.className = 'github-activity-repo'
            repo.textContent = item.repo
            const detail = document.createElement('p')
            detail.className = 'github-activity-detail'
            detail.textContent = cleanText(item.detail)
            copy.append(type, repo, detail)

            const date = document.createElement('time')
            date.className = 'github-activity-date'
            date.dateTime = new Date(item.date).toISOString()
            date.textContent = dateFormat.format(new Date(item.date))
            link.append(copy, date)
            row.append(link)
            fragment.append(row)
        })
        list.replaceChildren(fragment)
    }

    async function loadActivity() {
        const cached = readCache()
        if (cached) {
            render(cached.items)
            if (Date.now() - cached.fetchedAt < cacheLifetime) {
                status.textContent = cached.items.length
                    ? 'Recent public activity from GitHub. Updates may be delayed.'
                    : 'Browse GitHub for more of my projects and contributions.'
                return
            }
        }

        const controller = new AbortController()
        const timeout = setTimeout(() => controller.abort(), 8000)
        try {
            const response = await fetch(endpoint, {
                headers: {
                    Accept: 'application/vnd.github+json',
                    'X-GitHub-Api-Version': '2026-03-10',
                },
                credentials: 'omit',
                signal: controller.signal,
            })
            if (!response.ok) throw new Error('GitHub activity unavailable')
            const events = await response.json()
            if (!Array.isArray(events)) throw new Error('Invalid GitHub activity')
            const items = selectActivity(events)
            render(items)
            saveCache(items)
            status.textContent = items.length
                ? 'Recent public activity from GitHub. Updates may be delayed.'
                : 'Browse GitHub for more of my projects and contributions.'
        } catch {
            status.textContent = cached?.items.length
                ? 'Showing saved public activity. Browse GitHub for the latest updates.'
                : 'Activity is unavailable right now. Browse my projects and contributions on GitHub.'
        } finally {
            clearTimeout(timeout)
        }
    }

    loadActivity()
})()
