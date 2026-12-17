# ts-lab

부트캠프(코드잇 풀스택 16기)에서 TypeScript를 배우며 실습 코드를 모아 두는 학습용 프로젝트입니다.

## 실습 파일

| 파일 | 내용 |
| --- | --- |
| `src/profile.ts` | 기본 타입 표기 (`string`, `number`, `boolean`)와 타입 추론 |
| `src/post.ts` | 객체 타입, 배열 타입, `unknown`과 `JSON.parse` |
| `src/login.ts` | 입력값의 모양에 따라 분기하는 함수와 매개변수 타입 |

## 시작하기

Node.js(이 프로젝트는 v24에서 작업)가 필요합니다.

```bash
npm install      # 의존성 설치
npm run build    # src/ 를 컴파일해 dist/ 에 JS 생성
npm start        # dist/login.js 실행
```

다른 파일을 실행하려면 빌드 후 직접 지정합니다.

```bash
node dist/post.js
node dist/profile.js
```

## 폴더 구조

```
ts-lab/
├── src/            TypeScript 소스 (실습 코드)
├── dist/           빌드 결과물 (git 에서 제외)
├── tsconfig.json   컴파일러 설정
└── package.json
```

## 컴파일러 설정

`tsconfig.json`은 엄격한 설정으로 학습하도록 구성했습니다.

- `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` 활성화
- `module: nodenext`, `"type": "module"` (ES 모듈)
- `rootDir: ./src`, `outDir: ./dist`

## 참고

- 실습 중 주석 처리된 코드(`// console.log(...)`)는 일부러 타입 오류를 확인하려고 남겨 둔 것입니다. 주석을 풀고 `npm run build`를 돌리면 `tsc`가 어떤 오류를 내는지 볼 수 있습니다.
