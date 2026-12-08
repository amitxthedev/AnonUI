import json, os, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4178'
slugs = ['typography','icons','grids','buttons','badges','cards','inputs','controls','dropdown','accordion','navigation','tabs','breadcrumbs','frame-card','architectural-grid']
failures = []
page_errors = []
failed_requests = []

def ok(name, cond, detail=''):
    status = 'PASS' if cond else 'FAIL'
    msg = f'{status} {name}'
    if (not cond) and detail:
        msg += f' - {detail}'
    print(msg)
    if not cond: failures.append({'name':name,'detail':detail})

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={'width':1440,'height':900})
    page = context.new_page()
    page.on('pageerror', lambda e: page_errors.append(str(e)))
    page.on('requestfailed', lambda r: failed_requests.append(f'{r.url} :: {r.failure}'))

    for slug in slugs:
        url = f'{BASE}/components/{slug}'
        resp = page.goto(url, wait_until='networkidle', timeout=30000)
        page.wait_for_timeout(250)
        status = resp.status if resp else 0
        data = page.evaluate("""() => {
          const text = (document.body.innerText||'');
          const low = text.toLowerCase();
          return {
            h1: document.querySelector('h1')?.textContent?.trim()||'',
            hasPreview: low.includes('live preview'),
            hasSource: low.includes('react + tailwind source') || low.includes('foundation documentation'),
            hasCopy: Array.from(document.querySelectorAll('button')).some(b=>(b.textContent||'').toLowerCase().includes('copy code')),
            hasError: low.includes('preview failed to render'),
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
          };
        }""")
        ok(f'route:{slug}:status', status == 200, str(status))
        ok(f'route:{slug}:h1', data['h1'].lower().replace(' ','-').replace('/','') != '' and slug.split('-')[0] in data['h1'].lower().replace(' ','-'), data['h1'])
        ok(f'route:{slug}:preview', data['hasPreview'], 'preview missing')
        ok(f'route:{slug}:source', data['hasSource'], 'source missing')
        ok(f'route:{slug}:no-render-error', not data['hasError'], 'preview failed')
        ok(f'route:{slug}:no-overflow', data['overflow'] <= 2, f'overflow={data["overflow"]}')
        is_foundation = slug in ('typography','icons','grids')
        if not is_foundation:
            ok(f'route:{slug}:copy', data['hasCopy'], 'copy missing')

    # copy interaction
    page.goto(f'{BASE}/components/buttons', wait_until='networkidle')
    page.wait_for_timeout(250)
    page.locator('button:has-text("Copy code")').first.click()
    page.wait_for_timeout(200)
    copied = page.locator('button:has-text("Copied")').first.count() > 0
    ok('interaction:copy-button', copied, 'Copy did not switch to Copied')

    # navigation interaction
    page.goto(f'{BASE}/components/navigation', wait_until='networkidle')
    page.wait_for_timeout(250)
    page.locator('button:has-text("Side navigation")').first.click()
    page.wait_for_timeout(100)
    side = page.evaluate("() => document.body.innerText.includes('Getting started')")
    page.locator('button:has-text("Combined layout")').first.click()
    page.wait_for_timeout(100)
    combined = page.evaluate("() => document.body.innerText.includes('Keep the label clear')")
    ok('interaction:navigation-demo-switch', side and combined, f'side={side} combined={combined}')

    # dropdown interaction
    page.goto(f'{BASE}/components/dropdown', wait_until='networkidle')
    page.wait_for_timeout(250)
    page.locator('button:has-text("Options")').first.click()
    page.wait_for_timeout(150)
    menu_open = page.evaluate("() => !!document.querySelector('[role=\\'menu\\']')")
    ok('interaction:dropdown-open', menu_open, 'menu not found')

    context.close(); browser.close()

# filter benign request failures
bad_reqs = [r for r in failed_requests if not any(x in r for x in ['favicon', 'chrome-extension', 'hot-update'])]
ok('browser:no-page-errors', len(page_errors) == 0, f'{len(page_errors)} errors')
ok('browser:no-failed-requests', len(bad_reqs) == 0, f'{len(bad_reqs)} failures')

print(f'---\nTOTAL: {len(failures)} failures')
if failures:
    print(json.dumps(failures, indent=2))
sys.exit(1 if failures else 0)
