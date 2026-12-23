# Chapter 23. 바꿀 수 있는 리스트 (`MutableList`)

## 이번 장에서 배울 것

- 값을 **더하고, 빼고, 바꿀 수 있는** 리스트 `mutableListOf`
- `add`, `remove`, `removeAt`, `clear`
- 할 일 목록 프로그램 만들기
- `+=`로 추가하기, 중복 없이 추가하기
- 리스트를 함수에 넘기면 **원본이 바뀐다**는 것
- 반복하면서 지우는 안전한 방법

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

## 7. `+=` 로 추가하기, 중복 없이 추가하기

`add` 대신 `+=`를 써도 맨 뒤에 추가돼요. (05장의 `+=`와 모양이 같아요.)

```kotlin
val chores = mutableListOf("청소")
chores += "운동"
println(chores)   // [청소, 운동]
```

같은 값이 두 번 들어가지 않게 하려면 **넣기 전에 `contains`로 확인**해요.

```kotlin
val members = mutableListOf("민수", "영희")
val newName = "민수"
if (newName in members) {
    println("${newName}은(는) 이미 있어요.")
} else {
    members.add(newName)
}
```

> 중복이 아예 필요 없는 모음이라면 24장의 `Set`이 더 잘 맞아요.

## 8. 리스트를 함수에 넘기면 원본이 바뀌어요 ⚠️

```kotlin
fun addBonus(list: MutableList<Int>) {
    for (i in list.indices) {
        list[i] += 5
    }
}

fun main() {
    val points = mutableListOf(70, 80, 90)
    addBonus(points)
    println(points)   // [75, 85, 95]   ← main 의 리스트가 바뀌었어요!
}
```

17장에서 "매개변수는 바꿀 수 없다"고 했죠? `list = 다른리스트`처럼 **상자를 바꿔치기**하는 건 여전히 안 돼요.
하지만 `MutableList`를 넘기면 함수와 `main`이 **같은 리스트 하나를 함께 보고 있어서**, 함수 안에서 내용을 바꾸면 `main`에서도 바뀐 게 보여요.

| 매개변수 자료형 | 함수 안에서 내용 바꾸기 |
| --- | --- |
| `List<Int>` | ❌ 읽기만 가능 → 원본이 안전해요 |
| `MutableList<Int>` | ⭕ 원본이 바뀌어요 |

> 💡 함수가 리스트를 **읽기만** 한다면 매개변수를 `List`로 적으세요. 실수로 원본을 바꾸는 일을 막아 줘요.

## 9. 반복하면서 지우는 안전한 방법

`for (n in list)`로 돌면서 그 리스트에서 `remove`를 하면 **실행 중 에러**가 나요. (운 좋게 안 날 때도 있어서 더 위험해요.)

```kotlin
val nums = mutableListOf(1, -2, -3, 4)
for (n in nums) {
    if (n < 0) nums.remove(n)   // ❌ ConcurrentModificationException
}
```

```
Exception in thread "main" java.util.ConcurrentModificationException
```

해석: "반복하는 도중에(Concurrent) 리스트가 바뀌었어요(Modification)."

**번호를 거꾸로** 돌면서 지우면 안전해요. 뒤에서부터 지우면 아직 확인 안 한 앞쪽 번호가 밀리지 않거든요.

```kotlin
val values = mutableListOf(3, -1, 4, -5, 9)
for (i in values.size - 1 downTo 0) {
    if (values[i] < 0) {
        values.removeAt(i)
    }
}
println(values)   // [3, 4, 9]
```

> 27장에서 배우는 `filter`를 쓰면 `values.filter { it >= 0 }`처럼 한 줄로 "음수 뺀 새 리스트"를 만들 수 있어요.

## 꼭 기억할 것

1. 바꿀 수 있는 리스트는 `mutableListOf`
2. 추가 `add`, 끼워 넣기 `add(번호, 값)`, 삭제 `remove(값)` / `removeAt(번호)`, 전체 삭제 `clear()`
3. 빈 리스트는 `mutableListOf<자료형>()`
4. 바꿀 필요가 없으면 `listOf`, 바꿔야 하면 `mutableListOf`
5. `MutableList`를 함수에 넘기면 함수 안에서 바꾼 내용이 원본에도 남아요.
6. 반복하면서 지울 때는 번호를 거꾸로(`size - 1 downTo 0`) 돌아요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val list = mutableListOf()` | 무엇을 담을지 몰라요. → `mutableListOf<String>()` |
| `listOf(...)`에 `add` | 읽기 전용 리스트예요. → `mutableListOf` |
| `todos.removeAt(5)` (3개짜리) | 없는 번호라서 에러가 나요. |
| `remove(0)`으로 0번을 지우려 함 | 숫자 리스트에서 `remove(0)`은 "값 0"을 지워요. 번호로 지울 땐 `removeAt(0)` |
| `for` 반복 중에 같은 리스트에서 `remove` | `ConcurrentModificationException`이 날 수 있어요. 번호를 거꾸로 돌며 `removeAt` |
| 읽기만 하는 함수인데 매개변수가 `MutableList` | 실수로 원본을 바꿀 수 있어요. 읽기만 하면 `List`로 받으세요. |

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

### 연습 5. 중복 없이 친구 추가하기

```kotlin
val friends = mutableListOf<String>()
while (true) {
    print("친구 이름 (끝내려면 엔터만): ")
    val name = readln()
    if (name == "") {
        break
    }
    if (name in friends) {
        println("${name}은(는) 이미 있어요.")
    } else {
        friends += name
    }
}
println("친구 목록: $friends")
```

### 연습 6. 함수로 리스트 값 두 배 만들기

```kotlin
fun doubleAll(list: MutableList<Int>) {
    for (i in list.indices) {
        list[i] *= 2
    }
}

fun main() {
    val numbers = mutableListOf(1, 2, 3, 4)
    doubleAll(numbers)
    println(numbers)   // [2, 4, 6, 8]
}
```

`doubleAll`은 아무것도 `return`하지 않지만, 넘겨받은 `MutableList`의 내용을 바꿔서 `main`의 `numbers`가 바뀌어요.

### 연습 7. 음수만 지우기

```kotlin
val temps = mutableListOf(3, -2, 5, -7, 0, 8)
for (i in temps.size - 1 downTo 0) {
    if (temps[i] < 0) {
        temps.removeAt(i)
    }
}
println(temps)   // [3, 5, 0, 8]
```
