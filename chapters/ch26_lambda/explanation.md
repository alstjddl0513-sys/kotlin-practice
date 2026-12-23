# Chapter 26. 람다

## 이번 장에서 배울 것

- 이름 없는 작은 함수 **람다**
- 람다를 변수에 담고, 함수에 넘기기
- `it`과 **뒤에 붙이는 람다** 문법

> 이번 장은 처음엔 조금 낯설 수 있어요. 하지만 다음 장(27장)의 `filter`, `map`을 쓰려면 꼭 필요하니 천천히 따라와 주세요.

## 람다란?

지금까지 함수는 `fun 이름() { }`으로 만들었어요. **람다**는 **이름 없이** 중괄호만으로 만드는 함수예요.

```kotlin
// 일반 함수
fun double(x: Int): Int {
    return x * 2
}

// 람다 (같은 일을 해요)
val double = { x: Int -> x * 2 }
```

## 1. 람다 만들고 호출하기

```kotlin
val double = { x: Int -> x * 2 }
println(double(5))   // 10
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `{ ... }` | 중괄호 전체가 람다예요. |
| `x: Int` | 화살표 왼쪽: **매개변수** |
| `->` | 화살표: "매개변수를 받아서 → 이걸 해라" |
| `x * 2` | 화살표 오른쪽: **할 일**. 마지막 줄의 값이 자동으로 결과가 돼요. (`return`을 안 써요) |
| `val double =` | 람다를 변수에 담아요. 이제 `double(5)`처럼 함수처럼 부를 수 있어요. |

### 매개변수 여러 개, 또는 없을 때

```kotlin
val add = { a: Int, b: Int -> a + b }
println(add(3, 4))   // 7

val sayHello = { println("안녕하세요!") }   // 매개변수가 없으면 화살표도 생략
sayHello()           // 안녕하세요!
```

### 여러 줄 람다

```kotlin
val describe = { score: Int ->
    val grade = if (score >= 60) "합격" else "불합격"
    "${score}점은 $grade"          // ← 마지막 줄이 결과
}
println(describe(75))   // 75점은 합격
```

## 2. 람다의 자료형

람다도 값이라서 자료형이 있어요.

```kotlin
val double: (Int) -> Int = { x -> x * 2 }
```

| 자료형 | 뜻 |
| --- | --- |
| `(Int) -> Int` | Int 하나를 받아서 Int를 돌려주는 함수 |
| `(Int, Int) -> Int` | Int 두 개를 받아서 Int를 돌려주는 함수 |
| `(String) -> Unit` | String을 받고 돌려주는 값은 없는 함수 |
| `() -> Unit` | 아무것도 안 받고 돌려주는 값도 없는 함수 |

자료형을 앞에 적어 두면, 람다 안에서는 `x: Int`의 `: Int`를 생략할 수 있어요.

## 3. `it`: 매개변수가 하나일 때의 별명

매개변수가 **하나뿐**이면 이름을 안 짓고 `it`이라고 부를 수 있어요.

```kotlin
val double: (Int) -> Int = { it * 2 }
println(double(7))   // 14
```

`{ x -> x * 2 }`와 `{ it * 2 }`는 똑같은 뜻이에요. `it`은 "그것"이라는 뜻이에요.

## 4. 람다를 함수에 넘기기 ⭐ 람다를 쓰는 진짜 이유

함수의 매개변수로 **"할 일" 자체**를 넘길 수 있어요.

```kotlin
fun calculate(a: Int, b: Int, operation: (Int, Int) -> Int): Int {
    return operation(a, b)
}

fun main() {
    println(calculate(10, 3, { x, y -> x + y }))   // 13
    println(calculate(10, 3, { x, y -> x * y }))   // 30
    println(calculate(10, 3, { x, y -> x - y }))   // 7
}
```

### 해석

- `operation: (Int, Int) -> Int` → "Int 두 개를 받아 Int를 돌려주는 **함수**"를 매개변수로 받아요.
- `calculate`는 **무슨 계산을 할지 모르고**, 받은 `operation`에게 맡겨요.
- 덕분에 함수 하나로 더하기, 곱하기, 빼기를 모두 할 수 있어요.

## 5. 뒤에 붙이는 람다 (trailing lambda)

람다가 **마지막 매개변수**면, 괄호 **밖으로** 꺼내 쓸 수 있어요.

```kotlin
calculate(10, 3, { x, y -> x + y })   // 원래 모양
calculate(10, 3) { x, y -> x + y }    // 괄호 밖으로 꺼낸 모양 (같은 뜻)
```

람다가 **유일한** 매개변수면 괄호 자체를 생략해요.

```kotlin
repeat(3) {
    println("반복 ${it + 1}번째")
}
```

실행 결과:

```
반복 1번째
반복 2번째
반복 3번째
```

`repeat(횟수) { 할 일 }`은 코틀린이 미리 만들어 둔 함수예요. `it`에는 0, 1, 2가 차례로 들어가요.

> 💡 다음 장의 `list.filter { it > 10 }`도 바로 이 모양이에요. `filter`라는 함수에 람다를 넘기는 거예요!

## 꼭 기억할 것

1. 람다: `{ 매개변수 -> 할 일 }`, 마지막 줄이 결과
2. 매개변수가 하나면 `it`으로 부를 수 있어요.
3. 함수의 매개변수로 람다를 넘길 수 있어요. 자료형은 `(받는 자료형) -> 돌려주는 자료형`
4. 마지막 매개변수인 람다는 괄호 밖으로: `함수(값) { 람다 }`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val f = { x -> x * 2 }` | 자료형을 추측할 수 없어요. → `{ x: Int -> x * 2 }` 또는 `val f: (Int) -> Int = ...` |
| `{ x: Int -> return x * 2 }` | 람다에서는 `return`을 쓰지 않아요. 마지막 줄이 결과예요. |
| `{ a, b -> a + it }` | 매개변수가 두 개면 `it`을 쓸 수 없어요. |
| `val f = { x: Int -> x * 2 }` 후 `f` | 호출하려면 괄호가 필요해요. → `f(3)` |

## 연습 문제 정답

### 연습 1. 람다 만들기

```kotlin
val square = { x: Int -> x * x }
val greet = { name: String -> "안녕, $name!" }
val isAdult = { age: Int -> age >= 19 }

println(square(6))      // 36
println(greet("민수"))  // 안녕, 민수!
println(isAdult(17))    // false
```

### 연습 2. `it`으로 바꿔 쓰기

```kotlin
val triple: (Int) -> Int = { it * 3 }
val shout: (String) -> String = { it.uppercase() + "!" }

println(triple(4))        // 12
println(shout("hello"))   // HELLO!
```

### 연습 3. 람다를 받는 함수

```kotlin
fun applyToNumber(n: Int, action: (Int) -> Int): Int {
    return action(n)
}

fun main() {
    println(applyToNumber(5) { it + 10 })   // 15
    println(applyToNumber(5) { it * it })   // 25
}
```

### 연습 4. `repeat`로 별 찍기

```kotlin
repeat(5) {
    println("*".repeat(it + 1))
}
```

실행 결과:

```
*
**
***
****
*****
```

문자열의 `.repeat(횟수)`는 그 문자열을 횟수만큼 이어 붙여요. (`"*".repeat(3)` → `"***"`)

### 연습 5. (도전) 두 번 실행하는 함수

```kotlin
fun applyTwice(n: Int, action: (Int) -> Int): Int {
    return action(action(n))
}

fun main() {
    println(applyTwice(3) { it * 2 })   // 12   (3 → 6 → 12)
    println(applyTwice(10) { it - 4 })  // 2    (10 → 6 → 2)
}
```
