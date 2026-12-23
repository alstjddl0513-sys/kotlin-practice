# 코틀린 왕초보 따라쓰기 교재

프로그래밍을 한 번도 안 해 본 사람을 위한 교재예요.
챕터마다 파일이 **두 개씩 짝**으로 들어 있어요.

| 파일 | 하는 일 |
| --- | --- |
| `explanation.md` | **설명서.** 코드를 한 줄씩 풀어서 설명하고, 연습 문제 정답도 들어 있어요. |
| `practice.kt` | **연습장.** 예제를 직접 따라 쓰고, 연습 문제를 풀어 보는 파일이에요. |

## 👉 처음이라면 여기부터

프로그래밍이 처음이거나 아직 아무것도 설치하지 않았다면 **[0장. 시작하기 전에](ch00_getting_started/explanation.md)** 를 먼저 읽으세요.
코틀린이 어떤 언어인지, 장단점, 설치 방법(JDK, kotlinc, VS Code), 터미널 사용법, 용어 사전, 자주 묻는 질문이 들어 있어요.

## 공부하는 순서 (챕터마다 반복)

1. `explanation.md`를 처음부터 끝까지 읽어요. (VS Code에서 `Ctrl + Shift + V`를 누르면 보기 좋게 열려요)
2. `practice.kt`를 열고 `[따라 쓰기]` 부분의 예제를 **직접 타자로** 입력해요.
   복사·붙여넣기는 하지 마세요. 손으로 쳐야 익숙해져요.
3. 실행해서 결과를 확인해요. (아래 "실행 방법" 참고)
4. `[연습]` 문제를 스스로 풀어요.
5. 막히면 `explanation.md` 맨 아래의 **정답**을 확인해요.

## 실행 방법

VS Code에서 `` Ctrl + ` `` (숫자 1 왼쪽 키)를 눌러 터미널을 열고, 아래 두 줄을 차례로 입력해요.
`ch01_first_program` 부분만 공부하는 챕터 폴더 이름으로 바꾸면 돼요.

```bash
kotlinc chapters/ch01_first_program/practice.kt -include-runtime -d out.jar
java -jar out.jar
```

- 첫 줄은 **컴파일**: 우리가 쓴 코드를 컴퓨터가 실행할 수 있는 파일(`out.jar`)로 바꿔요. 10초쯤 걸려요.
- 둘째 줄은 **실행**: 만들어진 파일을 실행해서 결과를 보여 줘요.
- 빨간 `error:` 글자가 나오면 코드에 틀린 곳이 있다는 뜻이에요. 몇 번째 줄인지 알려 주니 그 줄을 확인하세요.

## 전체 목차

제목을 누르면 그 챕터의 설명서가 열려요.

### 0부. 준비
| 챕터 | 주제 | |
| --- | --- | --- |
| 00 | [시작하기 전에 (코틀린 소개, 장단점, 설치, 터미널, 용어, FAQ)](ch00_getting_started/explanation.md) | ✅ |

### 1부. 첫걸음
| 챕터 | 주제 | |
| --- | --- | --- |
| 01 | [첫 프로그램 (`println`, `main`)](ch01_first_program/explanation.md) | ✅ |
| 02 | [출력과 주석 (`print`, `//`, `\n`)](ch02_print_and_comments/explanation.md) | ✅ |
| 03 | [변수 (`val`, `var`)](ch03_variables/explanation.md) | ✅ |
| 04 | [자료형 (`Int`, `Double`, `String`, `Boolean`, `Char`)](ch04_data_types/explanation.md) | ✅ |
| 05 | [산술 연산자 (`+ - * / %`)](ch05_operators/explanation.md) | ✅ |
| 06 | [문자열 다루기 (문자열 템플릿, `length`)](ch06_strings/explanation.md) | ✅ |
| 07 | [키보드로 입력받기 (`readln`)](ch07_input/explanation.md) | ✅ |
| 08 | [형 변환 (`toInt`, `toDouble`)](ch08_type_conversion/explanation.md) | ✅ |
| 09 | [비교 연산자와 논리 연산자](ch09_comparison_logic/explanation.md) | ✅ |
| 10 | [조건문 `if`](ch10_if/explanation.md) | ✅ |

### 2부. 흐름 제어
| 챕터 | 주제 | |
| --- | --- | --- |
| 11 | [`else if`와 `if` 식](ch11_else_if/explanation.md) | ✅ |
| 12 | [`when`](ch12_when/explanation.md) | ✅ |
| 13 | [`for` 반복문과 범위 (`..`, `until`, `step`)](ch13_for/explanation.md) | ✅ |
| 14 | [`while`, `do-while`](ch14_while/explanation.md) | ✅ |
| 15 | [`break`, `continue`](ch15_break_continue/explanation.md) | ✅ |

### 3부. 함수
| 챕터 | 주제 | |
| --- | --- | --- |
| 16 | [함수 만들기](ch16_functions/explanation.md) | ✅ |
| 17 | [매개변수와 반환값](ch17_parameters_return/explanation.md) | ✅ |
| 18 | [기본 인자, 이름 붙인 인자](ch18_default_named_args/explanation.md) | ✅ |
| 19 | [한 줄 함수, 스코프, 함수 나눠 쓰기](ch19_function_practice/explanation.md) | ✅ |
| 20 | [미니 프로젝트: 계산기](ch20_project_calculator/explanation.md) | ✅ |

### 4부. 여러 값 다루기
| 챕터 | 주제 | |
| --- | --- | --- |
| 21 | [배열 (`Array`)](ch21_array/explanation.md) | ✅ |
| 22 | [리스트 (`List`)](ch22_list/explanation.md) | ✅ |
| 23 | [바꿀 수 있는 리스트 (`MutableList`)](ch23_mutable_list/explanation.md) | ✅ |
| 24 | [`Set`과 `Map`](ch24_set_map/explanation.md) | ✅ |
| 25 | [null 안전성 (`?`, `?.`, `?:`, `toIntOrNull`)](ch25_null_safety/explanation.md) | ✅ |

### 5부. 한 단계 더
| 챕터 | 주제 | |
| --- | --- | --- |
| 26 | [람다](ch26_lambda/explanation.md) | ✅ |
| 27 | [컬렉션 함수 (`filter`, `map`, `forEach`)](ch27_collection_functions/explanation.md) | ✅ |
| 28 | [클래스와 객체](ch28_class/explanation.md) | ✅ |
| 29 | [`data class`, 상속, 인터페이스](ch29_data_class_inheritance/explanation.md) | ✅ |
| 30 | [최종 프로젝트: 숫자 맞추기 게임](ch30_project_number_game/explanation.md) | ✅ |

🎓 30장까지 끝냈다면 코틀린 기초 졸업이에요! 다음에 공부할 것은 [30장 끝부분](ch30_project_number_game/explanation.md#다음엔-무엇을-공부할까)을 참고하세요.

---

## 📱 안드로이드 심화편

30장까지 마친 다음, 안드로이드 앱 개발자를 목표로 하는 사람을 위한 과정이에요.

- **31~36장**: 지금까지처럼 VS Code에서 실습해요. 35~36장(코루틴)은 실행 명령이 조금 달라요. (각 챕터 안내 참고)
- **37~44장**: **Android Studio**에서 실습해요. 연습장(`practice.kt`) 내용을 Android Studio 프로젝트의 `MainActivity.kt`에 붙여 넣어서 써요. 자세한 방법은 37장에 있어요.

### 6부. 안드로이드를 위한 코틀린 심화
| 챕터 | 주제 | |
| --- | --- | --- |
| 31 | [예외 처리 (`try-catch`, `throw`, `require`)](ch31_exception/explanation.md) | ✅ |
| 32 | [`enum class`와 `sealed` (화면 상태 나타내기)](ch32_enum_sealed/explanation.md) | ✅ |
| 33 | [확장 함수와 스코프 함수 (`let`, `apply`, `also`, `run`)](ch33_extension_scope/explanation.md) | ✅ |
| 34 | [`object`와 `companion object`](ch34_object_companion/explanation.md) | ✅ |
| 35 | [코루틴 기초 (`launch`, `delay`, `suspend`)](ch35_coroutine_basics/explanation.md) | ✅ |
| 36 | [코루틴 활용 (`async`, `withContext`, 취소)](ch36_coroutine_advanced/explanation.md) | ✅ |

### 7부. Jetpack Compose로 앱 만들기
| 챕터 | 주제 | |
| --- | --- | --- |
| 37 | [Android Studio와 첫 앱 (`@Composable`, `Text`, `@Preview`)](ch37_android_first_app/explanation.md) | ✅ |
| 38 | [레이아웃 (`Column`, `Row`, `Box`, `Modifier`)](ch38_compose_layout/explanation.md) | ✅ |
| 39 | [상태와 버튼 (`remember`, `mutableStateOf`)](ch39_compose_state/explanation.md) | ✅ |
| 40 | [입력받기 (`TextField`)](ch40_compose_textfield/explanation.md) | ✅ |
| 41 | [리스트 화면 (`LazyColumn`)](ch41_compose_lazycolumn/explanation.md) | ✅ |
| 42 | [화면 이동 (Navigation)](ch42_compose_navigation/explanation.md) | ✅ |
| 43 | [`ViewModel`로 상태 관리하기](ch43_viewmodel/explanation.md) | ✅ |
| 44 | [최종 프로젝트: 할 일 앱](ch44_project_todo_app/explanation.md) | ✅ |

🎓 44장까지 끝냈다면 안드로이드 심화편까지 수료예요! 다음에 공부할 것은 [44장 끝부분](ch44_project_todo_app/explanation.md#-수료를-축하해요)을 참고하세요.
