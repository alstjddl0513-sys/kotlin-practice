# kotlin-practice

Kotlin 문법을 공부하고 연습하는 저장소입니다.

## 실행 방법

[Kotlin 컴파일러](https://kotlinlang.org/docs/command-line.html)(`kotlinc`)가 설치되어 있어야 합니다.

```bash
# 컴파일 (런타임 포함 jar 생성)
kotlinc main.kt -include-runtime -d main.jar

# 실행
java -jar main.jar
```

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `main.kt` | 연습용 Kotlin 코드 |
| `main.jar` | `main.kt`를 컴파일한 결과물 |
