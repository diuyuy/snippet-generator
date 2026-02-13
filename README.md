# snippet-generator

VS Code 등의 에디터용 스니펫을 빠르고 쉽게 생성할 수 있는 CLI 도구입니다.

## 특징

- 프로젝트 내 파일을 대화형으로 검색 및 선택
- `.gitignore` 파일 자동 반영으로 불필요한 파일 제외
- 변수 치환 기능 (`$1`, `$2` 등)으로 재사용 가능한 스니펫 생성
- 생성된 스니펫을 클립보드에 자동 복사
- 여러 스니펫을 연속으로 생성 가능

## 설치

```bash
npm install -g @diuyuy/snippet-generator
```

또는 Bun 사용 시:

```bash
bun install -g @diuyuy/snippet-generator
```

## 사용법

프로젝트 디렉토리에서 다음 명령어를 실행합니다:

```bash
gsnippet
```

### 사용 흐름

1. **파일 선택**: 프로젝트 내 파일을 검색하여 선택합니다
2. **Snippet 정보 입력**:
   - Snippet name: 스니펫의 이름
   - prefix: 자동완성 트리거 키워드
   - description: 스니펫 설명 (선택사항)
3. **변수 치환**: 코드 내 특정 단어를 `$1`, `$2` 등의 변수로 치환
   - 빈 값 입력 시 변수 치환 단계 종료
4. **결과 확인**: 생성된 스니펫이 터미널에 출력되고 클립보드에 자동 복사됩니다
5. **계속 생성**: 새로운 스니펫을 추가로 생성할지 선택

### 예시

```bash
$ gsnippet

? 파일을 선택하세요: example.js
? Snippet name: React Component
? prefix: rfc
? description: React Functional Component
? $1로 수정할 단어: ComponentName
? $2로 수정할 단어:

Snippet이 성공적으로 생성되었습니다!
-------

"React Component": {
  "prefix": "rfc",
  "description": "React Functional Component",
  "body": [
    "function $1() {",
    "  return (",
    "    <div>",
    "      <h1>$1</h1>",
    "    </div>",
    "  );",
    "}"
  ]
}

Clipboard에 텍스트가 복사되었습니다!

? 새로운 스니펫을 생성하시겠습니까? (y/N)
```

## 개발

### 의존성 설치

```bash
bun install
```

### 빌드

```bash
bun run build
```

### 로컬 실행

```bash
bun run index.ts
```

## 기술 스택

- TypeScript
- Bun
- [@inquirer/prompts](https://github.com/SBoudrias/Inquirer.js) - 대화형 CLI
- [fast-glob](https://github.com/mrmlnc/fast-glob) - 파일 검색
- [clipboardy](https://github.com/sindresorhus/clipboardy) - 클립보드 복사
- [chalk](https://github.com/chalk/chalk) - 터미널 색상
- [ora](https://github.com/sindresorhus/ora) - 로딩 스피너
