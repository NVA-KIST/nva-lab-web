# 배포 (GitHub Pages)

사이트는 정적 HTML로 빌드되어 GitHub Pages에 올라갑니다. 서버가 없으므로 Notion 내용은
**빌드할 때** 가져옵니다.

## 최초 설정 (1회)
1. Repo **Settings → Pages → Source** 를 **GitHub Actions** 로 변경
2. **Settings → Secrets and variables → Actions** 에 아래 secret 추가
   - `NOTION_TOKEN`
   - `NOTION_MEMBERS_DATABASE_ID`, `NOTION_PUBLICATIONS_DATABASE_ID`, `NOTION_PROJECTS_DATABASE_ID`,
     `NOTION_NEWS_DATABASE_ID`, `NOTION_ALBUM_DATABASE_ID`, `NOTION_BLOGS_DATABASE_ID`,
     `NOTION_SITE_CONTENT_DATABASE_ID`
3. (선택) 커스텀 도메인은 Settings → Pages 에서 설정. base path는 workflow가 자동으로 맞춥니다.

## Notion 수정 반영
- 자동: 매시간 다시 빌드됩니다 (`.github/workflows/deploy-pages.yml` 의 `cron`).
- 즉시: **Actions → Deploy to GitHub Pages → Run workflow** 버튼.
- `main` 에 push 해도 다시 배포됩니다.

## 참고
- Notion에 올린 이미지는 URL이 1시간 뒤 만료되므로 빌드 시 `public/notion-files/` 로 내려받아 함께 배포합니다.
- `NOTION_TOKEN` 이 없으면 workflow는 실패하고 이전 배포가 그대로 유지됩니다.
- 로컬 확인: `npm run build` 후 `out/` 폴더가 결과물입니다.
