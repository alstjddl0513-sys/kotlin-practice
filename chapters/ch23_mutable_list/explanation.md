# Chapter 23. 바꿀 수 있는 리스트 (`MutableList`)

## 이번 장에서 배울 것

- 값을 **더하고, 빼고, 바꿀 수 있는** 리스트 `mutableListOf`
- `add`, `remove`, `removeAt`, `clear`
- 할 일 목록 프로그램 만들기

## 1. `mutableListOf`

```kotlin
val todos = mutableListOf("청소", "빨래")
todos.add("장보기")
println(todos)   // [청소, 빨래, 장보기]
```

`mutable`은 "**바꿀 수 있는**"이라는 뜻이에요.
22장의 `listOf`로 할 수 있는 건 다 할 수 있고, 거기에 더해 **내용을 바꿀 수 있어요.**

## 2. 값 더하기

```kotlin
val todos = mutableListOf("청소", "빨래")

todos.add("장보기")        // 맨 뒤에 추가
println(todos)            // [청소, 빨래, 장보기]

todos.add(0, "운동")       // 0번 자리에 끼워 넣기
println(todos)            // [운동, 청소, 빨래, 장보기]
```

| 쓰는 법 | 하는 일 |
| --- | --- |
| `add(값)` | 맨 **뒤에** 추가 |
| `add(번호, 값)` | 그 번호 자리에 **끼워 넣기**. 원래 있던 값들은 한 칸씩 뒤로 밀려요. |

## 3. 값 빼기

```kotlin
val todos = mutableListOf("운동", "청소", "빨래", "장보기")

todos.remove("청소")       // 값으로 지우기
println(todos)            // [운동, 빨래, 장보기]

todos.removeAt(0)         // 번호로 지우기
println(todos)            // [빨래, 장보기]

todos.clear()             // 전부 지우기
println(todos)            // []
```

| 쓰는 법 | 하는 일 |
| --- | --- |
| `remove(값)` | 그 **값을** 찾아서 지워요. (같은 값이 여러 개면 첫 번째만) |
| `removeAt(번호)` | 그 **번호의** 값을 지워요. 뒤의 값들이 한 칸씩 앞으로 당겨져요. |
| `clear()` | 모두 지워요. |

## 4. 값 바꾸기

```kotlin
val todos = mutableListOf("청소", "빨래")
todos[1] = "설거지"
println(todos)   // [청소, 설거지]
```

## 5. 빈 리스트로 시작하기

처음에 아무것도 없는 리스트를 만들 때는 **무엇을 담을지** 알려 줘야 해요.

```kotlin
val names = mutableListOf<String>()   // 문자열을 담을 빈 리스트
names.add("민수")
names.add("영희")
println(names)        // [민수, 영희]
println(names.size)   // 2
```

`<String>`이 없으면 코틀린은 무엇을 담을 리스트인지 몰라서 에러를 내요.
값이 있으면(`mutableListOf("청소")`) 그 값을 보고 알아서 추측해요.

## `val`인데 왜 바뀌어요?

21장 배열과 같은 이유예요.

- `val todos` → `todos`라는 상자에 **다른 리스트를 넣을 수 없어요.**
- `mutableListOf` → 리스트 **안의 내용은** 바꿀 수 있어요.

```kotlin
val todos = mutableListOf("청소")
todos.add("빨래")              // ⭕ 내용 바꾸기
todos = mutableListOf("운동")  // ❌ 다른 리스트로 바꿔치기
```

## 6. 활용: 입력받아 리스트에 모으기

```kotlin
val foods = mutableListOf<String>()

while (true) {
    print("좋아하는 음식 (끝내려면 엔터만): ")
    val food = readln()
    if (food == "") {
        break
    }
    foods.add(food)
}

println("총 ${foods.size}개: $foods")
```

`""`는 **빈 문자열**(글자가 하나도 없음)이에요. 아무것도 입력하지 않고 Enter만 누르면 `""`가 돼요.

## 꼭 기억할 것

1. 바꿀 수 있는 리스트는 `mutableListOf`
2. 추가 `add`, 끼워 넣기 `add(번호, 값)`, 삭제 `remove(값)` / `removeAt(번호)`, 전체 삭제 `clear()`
3. 빈 리스트는 `mutableListOf<자료형>()`
4. 바꿀 필요가 없으면 `listOf`, 바꿔야 하면 `mutableListOf`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val list = mutableListOf()` | 무엇을 담을지 몰라요. → `mutableListOf<String>()` |
| `listOf(...)`에 `add` | 읽기 전용 리스트예요. → `mutableListOf` |
| `todos.removeAt(5)` (3개짜리) | 없는 번호라서 에러가 나요. |
| `remove(0)`으로 0번을 지우려 함 | 숫자 리스트에서 `remove(0)`은 "값 0"을 지워요. 번호로 지울 땐 `removeAt(0)` |
| `for` 반복 중에 같은 리스트에서 `remove` | 반복이 꼬여서 에러가 날 수 있어요. 반복이 끝난 뒤에 지우세요. |

## 연습 문제 정답

### 연습 1. 장바구니 다루기

```kotlin
val cart = mutableListOf("우유", "빵")
cart.add("계란")
cart.add(0, "사과")
println(cart)          // [사과, 우유, 빵, 계란]
cart.remove("빵")
println(cart)          // [사과, 우유, 계란]
cart[1] = "두유"
println(cart)          // [사과, 두유, 계란]
println("${cart.size}개")
```

### 연습 2. 1부터 10까지 제곱수를 리스트에 모으기

```kotlin
val squares = mutableListOf<Int>()
for (i in 1..10) {
    squares.add(i * i)
}
println(squares)   // [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
```

### 연습 3. 0을 입력할 때까지 점수를 모아 평균 내기

```kotlin
val scores = mutableListOf<Int>()
while (true) {
    print("점수 (0 입력 시 끝): ")
    val score = readln().toInt()
    if (score == 0) {
        break
    }
    scores.add(score)
}

if (scores.isEmpty()) {
    println("입력한 점수가 없어요.")
} else {
    var sum = 0
    for (s in scores) {
        sum += s
    }
    println("점수들: $scores")
    println("평균: ${sum.toDouble() / scores.size}")
}
```

### 연습 4. (도전) 할 일 목록 프로그램

```kotlin
fun printTodos(todos: List<String>) {
    if (todos.isEmpty()) {
        println("할 일이 없어요!")
        return
    }
    for (i in todos.indices) {
        println("${i + 1}. ${todos[i]}")
    }
}

fun main() {
    val todos = mutableListOf<String>()

    while (true) {
        println()
        println("1. 목록 보기  2. 추가  3. 완료(삭제)  4. 종료")
        print("선택: ")
        when (readln()) {
            "1" -> printTodos(todos)
            "2" -> {
                print("할 일: ")
                todos.add(readln())
                println("추가했어요.")
            }
            "3" -> {
                printTodos(todos)
                print("완료한 번호: ")
                val number = readln().toInt()
                if (number in 1..todos.size) {
                    val done = todos.removeAt(number - 1)
                    println("'$done' 완료!")
                } else {
                    println("없는 번호예요.")
                }
            }
            "4" -> {
                println("종료합니다.")
                break
            }
            else -> println("1~4 중에서 골라 주세요.")
        }
    }
}
```

해석 포인트:
- `MutableList`도 `List<String>` 자리에 넘길 수 있어요. (`MutableList`는 `List`가 할 수 있는 일을 다 하니까요)
- `removeAt`은 지운 값을 돌려줘요. 그래서 `val done = todos.removeAt(...)`처럼 받아 쓸 수 있어요.
- 사용자는 1번부터 세지만 리스트는 0번부터라서 `number - 1`을 해요.
- `when` 안에서 `break`를 쓰면 바깥의 `while`을 빠져나가요.
