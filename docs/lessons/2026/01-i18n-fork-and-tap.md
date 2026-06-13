# 2026-06-13 — AoE Korean i18n fork + Homebrew tap

> 대상: agent-of-empires v1.11.0 fork → eddieparc/agent-of-empires (feat/i18n-korean)
> 산출물: 11 commits, v1.11.0-ko.2 tag, eddieparc/homebrew-tap/Formula/aoe-ko.rb
> 배포: ~/Library/LaunchAgents/com.agent-of-empires.serve.plist → /opt/homebrew/bin/aoe-ko
> Daemon PID 6392 on jgp-macbookpro-16, tailnet :8080 reach OK

## 핵심 결정

1. **react-i18next + namespaced JSON** — i18n 인프라 0인 상태에서 정식 lib 도입. 7 namespace (common/dashboard/settings/wizard/diff/acp/errors). Type-augmented keys for autocomplete.
2. **No-FOUC bootstrap** — pre-React `language-bootstrap.js`가 `<html lang>` 미리 설정 + `window.__AOE_LNG__` 전달. Theme bootstrap 패턴 모방.
3. **defaultValue everywhere** — 모든 t() call에 `t("key", "English default")` 형식. Test 환경에서 i18n provider 없어도 영문 fallback → 기존 vitest 1877 회귀 0.
4. **localStorage-only locale** — Rust schema 수정 회피. upstream PR surface 최소화. user 선택 "한글 고정" 유스케이스에 충분.
5. **W3A chrome 10개만 마이그레이션** — user가 선택한 "중간" 스코프 (LoginPage, TokenEntry, ErrorBoundary, DisconnectBanner, DashboardUpdateBanner, Toasts, TopBar, Dashboard, App, WorkspaceSidebar). Settings/ACP/Wizard/Diff English passthrough 유지.
6. **OverflowMenu language toggle** — 별도 SettingsView 탭 대신 ⋯ 메뉴 한 줄 toggle: `i18n.language === "ko" ? "English" : "한국어"`. 1줄 변경, 즉시 작동.
7. **Brew bin rename** — `cargo install` 후 `bin.install "target/release/aoe" => "aoe-ko"` 패턴으로 upstream과 충돌 회피 + 동일 `~/.agent-of-empires/` state 공유.

## 실수·재발 방지

### Toasts.tsx 변수 shadow
- 증상: `useTranslation`의 `t`가 기존 `.map((t) => ...)` 콜백 파라미터 `t`와 충돌. lint 미스 (`'t' unused`)와 tsc 에러 (`Toast has no call signatures`)
- 원인: 자동화 패치 시 콜백 scope 확인 누락
- 대응: 패치 시 surrounding scope에서 동일 식별자 존재 검사 필수. 향후엔 `t: tt` rename 또는 콜백 변수명 (toast) 우선 변경.

### Test 환경에서 t() raw key 반환
- 증상: `DashboardUpdateBanner.test.tsx`가 `aria-label="Dashboard update available"`로 단언하는데 마이그레이션 후 `aria-label="updateBanner.ariaLabel"` 반환 → 테스트 fail
- 원인: i18n provider wrap 없는 vitest 환경에서 t()는 key 자체를 반환
- 대응: **모든 t() call에 defaultValue 두 번째 인자** 박는 패턴이 표준. provider-less test에서도 동작. PR-quality 코드의 사실상 필수 관행.

### npm ci with peer-dep conflict
- 증상: brew install 시 build.rs의 `npm ci`가 react-i18next 15 TS5 peer vs 프로젝트 TS6 충돌로 panic
- 원인: local `npm install --legacy-peer-deps`는 통과하지만 `npm ci`는 더 엄격
- 대응: **web/.npmrc**에 `legacy-peer-deps=true` 영구 박기. 모든 npm sub-cmd가 honour. local + sandbox + CI 일관.

### Tailscale GUI CLI bundleIdentifier
- 증상: `/Applications/Tailscale.app/Contents/MacOS/Tailscale` 직접 호출 시 `Fatal error: The current bundleIdentifier is unknown to the registry`
- 원인: macOS Tailscale GUI 바이너리는 GUI 컨텍스트 밖 호출 거부
- 대응: GUI 메뉴 "Install CLI" 또는 `brew install tailscale` standalone. 이 작업에선 우회 — token-only auth로 충분.

### brew rustup keg-only
- 증상: `brew install rustup` 후 `~/.cargo/bin/cargo` 부재
- 원인: brew rustup keg-only, 기본 PATH 미포함. caveat에서 `/opt/homebrew/opt/rustup/bin` 안내
- 대응: `~/.cargo/bin/{cargo,rustc,rustfmt,clippy-driver}` 수동 심볼릭 링크 → toolchain 정상 작동

## 패턴 재사용성

- `taste-design` 미적용 (chrome migration, 시각 변경 0)
- 추후 Settings/Wizard/ACP 마이그레이션 시: 동일 패턴 (`useTranslation` + 서브-네임스페이스 + defaultValue) 그대로. 병렬 delegation 가능 (서로 다른 namespace).
- 한글 tone 규칙: 짧은 명사/명령형 button + 알림/dialog 존댓말. glossary는 W3A 진행 중 누적된 것 그대로 — session=세션, agent=에이전트, sandbox=샌드박스 등.

## Open items

- Settings UI English passthrough — sidebar 라벨, 스키마 필드 라벨 영문 유지
- ACP/Diff/Session-wizard 클러스터 — 영문 유지 (deep-dive screens)
- Visual QA at 320px mobile width (CJK overflow check) — 자동 검증 안 함, user 권장
- Browser-side Playwright S2 (switcher round-trip) — vitest로만 verify

