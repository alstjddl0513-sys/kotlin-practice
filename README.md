# kotlin-practice

Kotlin 문법을 공부하고 연습하는 저장소입니다.

## 폴더 구성

```
kotlin-practice/
├── chapters/        ← 📘 왕초보 따라쓰기 교재 (챕터별 설명서 + 연습장)
├── libs/            ← 코루틴 라이브러리 (35~36장에서 사용)
├── main.kt          ← 기초 문법 한눈에 보기 (요약본)
├── .editorconfig    ← 코드 스타일 설정 (들여쓰기 4칸 등)
└── .gitignore       ← 깃에 올리지 않을 파일 목록 (*.jar)
```

## 📘 왕초보 따라쓰기 교재

[chapters/](chapters/README.md) 폴더에 챕터별 교재가 있어요. 챕터마다 설명서(`explanation.md`)와 연습장(`practice.kt`)이 짝을 이뤄요.

- **0장. 시작하기 전에**: 코틀린 소개, 장단점, 설치 방법, 터미널 사용법, 용어 사전, FAQ — [처음이라면 여기부터!](chapters/ch00_getting_started/explanation.md)
- **기초편 (1~30장)**: 프로그래밍을 처음 하는 사람을 위한 코틀린 기초
- **안드로이드 심화편 (31~44장)**: 안드로이드에 필요한 코틀린 심화 + Jetpack Compose 앱 만들기

공부 방법과 전체 목차는 [chapters/README.md](chapters/README.md)를 보세요.

## 실행 방법

[Kotlin 컴파일러](https://kotlinlang.org/docs/command-line.html)(`kotlinc`)가 설치되어 있어야 합니다.

```bash
# 컴파일 (실행 파일 out.jar 생성)
kotlinc main.kt -include-runtime -d out.jar

# 실행
java -jar out.jar
```

컴파일하면 생기는 `.jar` 파일은 `.gitignore`에 등록되어 있어서 깃에 올라가지 않아요.
