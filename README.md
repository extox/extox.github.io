# 작업실

[https://extox.github.io](https://extox.github.io)

AI 시대의 기술 변화, 엔지니어링, 개인적인 생각을 정리하고 공개하는 블로그입니다. [Hugo](https://gohugo.io/)와 [PaperMod](https://github.com/adityatelange/hugo-PaperMod)로 만든 정적 사이트이고, 새 글은 `content/posts/`에 마크다운 파일을 넣으면 추가됩니다.

사이트 제목 **작업실**은 자리표시자입니다. `hugo.toml` 맨 위의 `title`만 바꾸면 헤더와 브라우저 탭에 반영됩니다.

## 분류

글은 아래 세 갈래 중 **정확히 하나**에만 속합니다. 태그는 갈래와 별개로 자유롭게 붙입니다.

| 이름 | 슬러그 | 한 줄 설명 | 경로 |
| --- | --- | --- | --- |
| 기술 변화 | `tech-shifts` | AI 시대의 기술·산업·조직 변화와 AX, 에이전트, 모델의 흐름을 다룹니다. | `content/categories/tech-shifts/_index.md` |
| 엔지니어링 | `engineering` | 문제 정의와 해결, 아키텍처, AI 엔지니어링 같은 현장의 일을 다룹니다. | `content/categories/engineering/_index.md` |
| 생각 | `thoughts` | 개인적인 에세이와 성찰을 모읍니다. | `content/categories/thoughts/_index.md` |

메뉴 이름은 `hugo.toml`의 `[[menus.main]]`, 카드와 랜딩 페이지의 문구는 각 `_index.md`의 `title`과 `description`입니다. 홈 카드 순서는 `hugo.toml`의 `allowedCategories`를 따릅니다.

분류가 비어 있거나 두 개 이상이거나, 위 슬러그가 아니면 `hugo` 빌드가 실패합니다. 샘플 글은 [생각](content/posts/why-this-space.md)에 있습니다.

## 새 글 쓰기

`content/posts/`에 마크다운 파일을 직접 두거나, 아래 명령으로 초고를 만듭니다.

```bash
hugo new posts/my-essay.md
```

초고 틀은 `archetypes/posts.md`입니다. 파일 맨 위는 이런 모양입니다.

```yaml
---
title: "글 제목"
date: 2026-12-14T09:00:00+09:00
draft: true
description: "목록과 검색에 보이는 한 줄 요약"
tags:
  - 에이전트
categories:
  - engineering
ShowToc: true
TocOpen: true
---
```

- `categories`에는 `tech-shifts`, `engineering`, `thoughts` 중 **하나만** 적습니다. 화면에 보이는 이름은 기술 변화, 엔지니어링, 생각입니다.
- `tags`는 비워도 되고, 여러 개를 자유롭게 적어도 됩니다.
- `draft: true`인 글은 배포되지 않습니다. 공개할 때 그 줄을 지웁니다. 로컬에서 초고까지 보려면 `hugo server -D`를 씁니다.
- `slug`를 적으면 주소가 `/posts/<slug>/`가 됩니다. 없으면 파일 이름을 씁니다.
- 제목 아래 `##` 헤딩이 목차가 됩니다. 그림은 mermaid 코드 블록으로 넣습니다.

````markdown
```mermaid
flowchart LR
  note[메모] --> post[글]
```
````

## 로컬에서 미리보기

Hugo **0.158.0 이상**이 필요합니다. 이 저장소는 **0.172.3**으로 맞춥니다.

- macOS: `brew install hugo`
- Windows: `winget install Hugo.Hugo.Extended`
- 릴리스: <https://github.com/gohugoio/hugo/releases/tag/v0.172.3>

테마는 git submodule입니다. 클론할 때 함께 받거나, 이미 받은 저장소라면 한 번 초기화합니다.

```bash
git clone --recurse-submodules git@github.com:extox/extox.github.io.git
cd extox.github.io
git submodule update --init --recursive
hugo server -D
```

브라우저에서 <http://localhost:1313/> 을 엽니다. 초고(`draft: true`)는 `-D`가 있을 때만 보입니다.

## giscus 댓글 켜기

댓글 자리는 연결되어 있고, 저장소 ID와 카테고리 ID가 비어 있는 동안에는 페이지에 위젯을 그리지 않습니다.

1. 저장소 **Settings → General → Features**에서 **Discussions**를 켭니다.
2. <https://giscus.app> 에서 저장소 `extox/extox.github.io`를 연결합니다. 언어는 한국어, 매핑은 pathname을 권합니다.
3. 화면에 나오는 `data-repo-id`, `data-category`, `data-category-id`를 복사합니다.
4. `hugo.toml`의 `[params.giscus]`를 채우고 `enabled = true`로 바꿉니다.

```toml
[params.giscus]
  enabled = true
  repo = "extox/extox.github.io"
  repoId = "R_kg......"
  category = "Comments"
  categoryId = "DIC_kg......"
```

`params.comments`는 이미 `true`입니다. 특정 글만 댓글을 끄려면 그 글에 `comments: false`를 적습니다.

## 광고와 후원

둘 다 꺼져 있습니다. 스크립트와 링크는 값을 채우고 켜기 전에는 나가지 않습니다.

```toml
[params.adsense]
  enabled = true
  client = "ca-pub-xxxxxxxxxxxxxxxx"
  slot = "1234567890"

[params.sponsor]
  enabled = true
  buymeacoffee = "https://buymeacoffee.com/yourname"
  githubSponsors = "https://github.com/sponsors/extox"
```

광고는 글 본문 아래에, 후원 링크는 푸터 근처에 표시됩니다. 주소는 둘 중 하나만 있어도 됩니다.

## 한 번만 할 일: GitHub Pages

배포 워크플로는 `.github/workflows/pages.yml`입니다. pull request에서는 빌드만 하고, **main에 푸시되면** GitHub Pages로 배포합니다.

저장소에서 한 번만 아래를 설정합니다.

1. **Settings → Pages**
2. **Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.

이 저장소가 main에 합쳐진 뒤 워크플로가 성공하면 <https://extox.github.io> 에 사이트가 올라갑니다. Source 목록에 GitHub Actions가 아직 없으면, 워크플로가 main에 있는 상태에서 Pages 설정을 새로고침합니다.

## 제목과 소개 고치기

| 바꿀 것 | 파일 |
| --- | --- |
| 사이트 제목 | `hugo.toml`의 `title` |
| 홈 문구 | `hugo.toml`의 `[params.homeInfoParams]` |
| 사이트 설명 | `hugo.toml`의 `description` |
| 소개 페이지 | `content/about.md` |
| 분류 이름·한 줄 설명 | `content/categories/<slug>/_index.md` |
