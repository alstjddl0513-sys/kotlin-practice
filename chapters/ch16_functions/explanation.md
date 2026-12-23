# Chapter 16. 함수 만들기

## 이번 장에서 배울 것

- **함수**가 무엇이고 왜 필요한지
- 함수를 만드는 법(정의)과 쓰는 법(호출)
- 함수를 쓰면 **고칠 곳이 한 곳**으로 줄어드는 것
- 함수에서 자주 만나는 에러 메시지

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

```
main 시작
 └─ printTitle() 호출
     ├─ printLine() 호출 → "==========" → 돌아옴
     ├─ "   내 프로그램"
     └─ printLine() 호출 → "==========" → 돌아옴
    printTitle 끝 → main 으로 돌아옴
main 끝
```

## 고칠 곳이 한 곳으로 줄어요 ⭐

맨 앞에서 본 메뉴판의 구분선을 `==========`에서 `~~~~~~~~~~`로 바꾸고 싶다고 해 볼게요.

- 함수 없이 썼다면 → `println("==========")` **세 줄을 모두** 찾아 고쳐야 해요. 하나라도 빼먹으면 모양이 들쭉날쭉해져요.
- `printLine()`으로 썼다면 → **함수 안의 한 줄만** 고치면 세 곳이 한꺼번에 바뀌어요.

```kotlin
fun printLine() {
    println("~~~~~~~~~~")   // 여기 한 줄만 고쳤어요.
}
```

이게 함수를 쓰는 가장 큰 이유예요. 프로그램이 커질수록 "같은 코드가 여기저기 흩어져 있는 것"이 실수의 원인이 돼요.

## 반복문 안에서 함수 호출하기

함수 호출도 그냥 한 줄의 코드라서, 반복문이나 `if` 안 어디서든 쓸 수 있어요.

```kotlin
fun cheer() {
    println("화이팅!")
}

fun main() {
    for (i in 1..3) {
        print("${i}번째: ")
        cheer()
    }
}
```

실행 결과:

```
1번째: 화이팅!
2번째: 화이팅!
3번째: 화이팅!
```

## 함수에서 자주 만나는 에러

### 1) 없는 함수를 호출했을 때

```kotlin
fun main() {
    sayHi()   // sayHi 함수를 만든 적이 없어요.
}
```

```
error: unresolved reference 'sayHi'.
```

해석: "`sayHi`가 뭔지 못 찾겠어요." → 함수 이름의 오타, 대소문자를 확인하거나 함수를 만들었는지 확인하세요.

### 2) 같은 이름의 함수를 두 번 만들었을 때

```kotlin
fun hello() { println("a") }
fun hello() { println("b") }
```

```
error: conflicting overloads:
fun hello(): Unit
```

해석: "같은 모양의 `hello` 함수가 겹쳐요(conflicting)." → 둘 중 하나를 지우거나 이름을 바꾸세요.
(`Unit`은 "돌려주는 값이 없음"이라는 뜻이에요. 17장에서 나와요.)

## 꼭 기억할 것

1. 만들기(정의): `fun 이름() { 할 일 }` — `main` 바깥에
2. 쓰기(호출): `이름()`
3. 만들기만 하면 실행 안 돼요. **호출해야** 실행돼요.
4. 같은 코드가 여러 번 나오면 함수로 묶어요. 고칠 곳이 한 곳이 돼요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| 함수를 `main` 중괄호 **안에** 만듦 | 초보 때는 함수를 `main` 바깥에 만드세요. 괄호 짝이 헷갈려요. |
| `printLine` (괄호 없이 호출) | 호출하려면 괄호가 꼭 필요해요. → `printLine()` |
| 함수를 만들고 호출을 안 함 | 실행해도 아무것도 안 나와요. |
| `fun printline()` 만들고 `printLine()` 호출 | 대소문자가 달라서 다른 이름이에요. |
| 같은 이름의 함수를 두 번 만듦 | `conflicting overloads` 에러예요. 하나만 남기세요. |
| `fun printLine` (괄호 없이 정의) | 함수를 만들 때도 괄호가 필요해요. → `fun printLine()` |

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

### 연습 5. 카운트다운 함수

```kotlin
fun countdown() {
    for (i in 3 downTo 1) {
        println(i)
    }
    println("발사!")
}

fun main() {
    println("1번 로켓")
    countdown()
    println("2번 로켓")
    countdown()
}
```

### 연습 6. 실행 순서 예측하기

```kotlin
fun stepB() {
    println("B")
}

fun stepA() {
    println("A 시작")
    stepB()
    println("A 끝")
}

fun main() {
    println("main 시작")
    stepA()
    stepB()
    println("main 끝")
}
```

실행 결과:

```
main 시작
A 시작
B
A 끝
B
main 끝
```

해석: `stepA()` 안에서 `stepB()`를 부르면 B를 출력하고 **`stepA`로 돌아와서** "A 끝"을 출력해요. 그다음 `main`으로 돌아와서 `stepB()`를 한 번 더 불러요.

### 연습 7. 에러 고치기

```kotlin
// ❌ 틀린 코드
fun showTitle {
    println("== 제목 ==")
}

fun showTitle() {
    println("** 제목 **")
}

fun main() {
    showtitle()
}
```

```kotlin
// ✅ 고친 코드
fun showTitle() {
    println("== 제목 ==")
}

fun main() {
    showTitle()
}
```

| 틀린 곳 | 이유 | 고친 방법 |
| --- | --- | --- |
| `fun showTitle {` | 함수를 만들 때 괄호가 빠졌어요. | `fun showTitle() {` |
| `showTitle`을 두 번 만듦 | `conflicting overloads` | 하나만 남겨요. |
| `showtitle()` | 대소문자가 달라요. `unresolved reference` | `showTitle()` |
