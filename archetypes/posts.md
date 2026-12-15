---
title: "{{ replace .File.ContentBaseName "-" " " }}"
date: {{ .Date }}
draft: true
description: ""
# 태그는 자유롭게 추가합니다. 비워 두어도 됩니다.
tags: []
# 분류는 정확히 하나. 비우거나 두 개를 적으면 빌드가 실패합니다.
# tech-shifts = 기술 변화 / engineering = 엔지니어링 / thoughts = 생각
categories: []
ShowToc: true
TocOpen: true
---

여기에 본문을 씁니다.

분류는 프런트 매터 `categories`에 아래 중 정확히 하나만 적습니다.

- `tech-shifts` — 기술 변화. AI 시대의 기술, 산업, 조직 변화.
- `engineering` — 엔지니어링. 문제 정의와 해결, 아키텍처, AI 엔지니어링.
- `thoughts` — 생각. 개인적인 에세이와 성찰.

태그는 `tags`에 자유롭게 붙입니다. `draft: true`인 동안에는 배포되지 않습니다. 공개할 때 그 줄을 지우세요.

구조가 필요하면 mermaid 코드 블록을 넣습니다.

```mermaid
flowchart LR
  note[메모] --> draft[글]
```
