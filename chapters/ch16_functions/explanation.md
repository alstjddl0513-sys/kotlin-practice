# Chapter 16. 함수 만들기

## 이번 장에서 배울 것

- **함수**가 무엇이고 왜 필요한지
- 함수를 만드는 법(정의)과 쓰는 법(호출)

## 함수란?

함수는 **여러 줄의 코드를 하나로 묶고 이름을 붙인 것**이에요.
요리 레시피에 "라면 끓이기"라고 이름을 붙여 두면, 다음부터는 "라면 끓여 줘" 한마디로 모든 과정을 시킬 수 있는 것과 같아요.

사실 우리는 이미 함수를 써 왔어요.

- `println()` — 코틀린이 미리 만들어 둔 함수
- `readln()` — 코틀린이 미리 만들어 둔 함수
- `main()` — 우리가 매번 만들던 함수!

이번 장에서는 **나만의 함수**를 만들어 봐요.

## 함수가 왜 필요할까?

구분선을 세 번 출력하는 프로그램을 생각해 보세요.

```kotlin
fun main() {
    println("==========")
    println("메뉴판")
    println("==========")
    println("1. 김밥")
    println("==========")
}
```

구분선을 `-----`로 바꾸고 싶으면 세 군데를 다 고쳐야 해요. 함수로 묶으면 한 곳만 고치면 돼요.

## 1. 함수 만들기 (정의)

```kotlin
fun printLine() {
    println("==========")
}
```

| 조각 | 뜻 |
| --- | --- |
| `fun` | "함수를 만들겠다"는 표시예요. |
| `printLine` | 함수 이름이에요. 변수처럼 원하는 이름을 지을 수 있어요. 보통 **동사**로 시작해요. (`print`, `show`, `calculate`...) |
| `()` | 함수 이름 뒤에는 괄호가 붙어요. (17장에서 이 안에 무언가를 넣는 법을 배워요) |
| `{ ... }` | 함수를 부르면 실행할 코드예요. |

> ⚠️ 함수를 만들기만 하면 **아무 일도 일어나지 않아요.** 레시피를 적어 두기만 한 상태예요.

## 2. 함수 쓰기 (호출)

```kotlin
fun printLine() {
    println("==========")
}

fun main() {
    printLine()
    println("메뉴판")
    printLine()
    println("1. 김밥")
    printLine()
}
```

실행 결과:

```
==========
메뉴판
==========
1. 김밥
==========
```

`printLine()`처럼 **함수 이름 + 괄호**를 쓰면 함수가 실행돼요. 이걸 **호출**이라고 해요.

### 실행 순서 따라가기

1. 프로그램은 언제나 `main`에서 시작해요.
2. `printLine()`을 만나면 → `printLine` 함수 안으로 **점프**해서 `println("==========")` 실행
3. 함수가 끝나면 → 호출했던 자리로 **돌아와서** 다음 줄(`println("메뉴판")`) 실행
4. 반복...

## 함수는 어디에 만들까?

함수는 `main` **바깥**에 만들어요. `main` 위에 써도 되고 아래에 써도 돼요.

```kotlin
fun main() {
    sayHello()   // 아래에 있는 함수도 호출할 수 있어요.
}

fun sayHello() {
    println("안녕하세요!")
}
```

## 함수 안에서 다른 함수 호출하기

```kotlin
fun printLine() {
    println("==========")
}

fun printTitle() {
    printLine()
    println("   내 프로그램")
    printLine()
}

fun main() {
    printTitle()
}
```

`main` → `printTitle` → `printLine` 순서로 들어갔다가, 끝나면 차례로 돌아와요.

## 꼭 기억할 것

1. 만들기(정의): `fun 이름() { 할 일 }` — `main` 바깥에
2. 쓰기(호출): `이름()`
3. 만들기만 하면 실행 안 돼요. **호출해야** 실행돼요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| 함수를 `main` 중괄호 **안에** 만듦 | 초보 때는 함수를 `main` 바깥에 만드세요. 괄호 짝이 헷갈려요. |
| `printLine` (괄호 없이 호출) | 호출하려면 괄호가 꼭 필요해요. → `printLine()` |
| 함수를 만들고 호출을 안 함 | 실행해도 아무것도 안 나와요. |
| `fun printline()` 만들고 `printLine()` 호출 | 대소문자가 달라서 다른 이름이에요. |

## 연습 문제 정답

### 연습 1. 별 구분선 함수

```kotlin
fun printStars() {
    println("**********")
}

fun main() {
    printStars()
    println("오늘의 할 일")
    printStars()
}
```

### 연습 2. 자기소개 함수를 두 번 호출하기

```kotlin
fun introduce() {
    println("안녕하세요!")
    println("저는 코틀린을 공부하는 김코틀입니다.")
    println("잘 부탁드려요.")
}

fun main() {
    introduce()
    println()
    introduce()
}
```

### 연습 3. 함수 안에서 함수 호출하기

```kotlin
fun printStars() {
    println("**********")
}

fun printMenu() {
    printStars()
    println("1. 김밥")
    println("2. 라면")
    println("3. 떡볶이")
    printStars()
}

fun main() {
    println("어서 오세요!")
    printMenu()
}
```

### 연습 4. 생일 축하 노래 함수

```kotlin
fun singHappyBirthday() {
    println("생일 축하합니다")
    println("생일 축하합니다")
    println("사랑하는 친구의")
    println("생일 축하합니다")
}

fun main() {
    for (i in 1..2) {
        singHappyBirthday()
        println()
    }
}
```

반복문 안에서도 함수를 호출할 수 있어요!
