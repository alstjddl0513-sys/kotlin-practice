# Chapter 18. 기본 인자와 이름 붙인 인자

## 이번 장에서 배울 것

- 값을 안 넘겨도 쓰이는 **기본값**(기본 인자)
- 매개변수 이름을 직접 적어서 넘기는 **이름 붙인 인자**
- 기본값 있는 매개변수를 **뒤쪽에** 두는 이유
- 코틀린이 만든 함수에서도 쓰이는 이름 붙인 인자

## 1. 기본 인자: 안 넘기면 이 값으로

```kotlin
fun greet(name: String = "방문자") {
    println("안녕하세요, ${name}님!")
}

fun main() {
    greet("민수")   // 안녕하세요, 민수님!
    greet()         // 안녕하세요, 방문자님!
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `name: String = "방문자"` | `name`을 넘겨주지 않으면 `"방문자"`를 대신 쓰라는 뜻이에요. 이게 **기본값**이에요. |
| `greet("민수")` | 값을 넘겼으니 `name = "민수"` |
| `greet()` | 아무것도 안 넘겼으니 기본값 `name = "방문자"` |

### 왜 쓸까?

커피 주문을 생각해 보세요. 대부분은 "보통 사이즈, 얼음 보통"이고, 가끔만 바꿔요.
자주 쓰는 값을 기본값으로 정해 두면 호출할 때 매번 쓰지 않아도 돼요.

```kotlin
fun orderCoffee(menu: String, size: String = "보통", shots: Int = 1) {
    println("$menu / 사이즈: $size / 샷: ${shots}개")
}

fun main() {
    orderCoffee("아메리카노")               // 아메리카노 / 사이즈: 보통 / 샷: 1개
    orderCoffee("라떼", "큰")               // 라떼 / 사이즈: 큰 / 샷: 1개
    orderCoffee("아메리카노", "작은", 2)    // 아메리카노 / 사이즈: 작은 / 샷: 2개
}
```

인자는 **앞에서부터 순서대로** 채워지고, 빈 자리는 기본값으로 채워져요.

## 2. 이름 붙인 인자: 이름으로 콕 집어 넘기기

위의 `orderCoffee`에서 사이즈는 그대로 두고 **샷만** 2개로 하고 싶다면?

```kotlin
orderCoffee("아메리카노", 2)   // ❌ 에러! 2가 size 자리에 들어가려고 해요.
```

이럴 때 **매개변수 이름을 직접 적어요.**

```kotlin
orderCoffee("아메리카노", shots = 2)
// 아메리카노 / 사이즈: 보통 / 샷: 2개
```

| 조각 | 뜻 |
| --- | --- |
| `shots = 2` | "`shots` 매개변수에 2를 넣어라"라고 이름으로 지정해요. |

### 이름을 붙이면 순서를 바꿔도 돼요

```kotlin
orderCoffee(shots = 3, menu = "라떼", size = "큰")
// 라떼 / 사이즈: 큰 / 샷: 3개
```

### 이름을 붙이면 읽기도 쉬워요

```kotlin
createUser("민수", 20, true)                          // true가 뭐지?
createUser(name = "민수", age = 20, isAdmin = true)   // 아하, 관리자구나!
```

## 3. 기본값 있는 매개변수는 뒤쪽에 두세요

인자는 앞에서부터 순서대로 채워져요. 그래서 **꼭 받아야 하는 매개변수는 앞에, 기본값이 있는 매개변수는 뒤에** 두는 게 편해요.

```kotlin
// 👍 꼭 필요한 menu 가 앞에
fun orderCoffee(menu: String, size: String = "보통", shots: Int = 1)
orderCoffee("라떼")              // 간단!

// 👎 기본값 있는 size 가 앞에
fun orderTea(size: String = "보통", menu: String)
orderTea("녹차")                 // ❌ "녹차"가 size 자리에 들어가고 menu 가 비어요.
orderTea(menu = "녹차")          // 이렇게 매번 이름을 붙여야 해요.
```

### 섞어 쓸 때는 "앞은 순서대로, 뒤는 이름으로"

```kotlin
orderCoffee("아메리카노", shots = 2)      // 👍 menu 는 순서로, shots 는 이름으로
orderCoffee("라떼", "큰", shots = 3)      // 👍
```

순서로 넘기는 인자를 먼저 쓰고, 이름 붙인 인자를 뒤에 모아 쓰면 헷갈리지 않아요.

## 4. 코틀린이 만든 함수에도 있어요

이름 붙인 인자와 기본값은 우리만 쓰는 게 아니에요. 09장에서 본 이 코드 기억나나요?

```kotlin
println("Kotlin".equals("kotlin", ignoreCase = true))   // true
println("Kotlin".equals("kotlin"))                      // false
```

`equals`에는 `ignoreCase`라는 매개변수가 있고, **기본값이 `false`** 예요. 그래서 안 넘기면 대소문자를 구별하고, `ignoreCase = true`를 넘기면 무시해요.
앞으로 코틀린 함수를 쓰다가 `이름 = 값` 모양이 보이면 "아, 기본값이 있는 매개변수를 바꾸는구나" 하고 읽으면 돼요.

## 꼭 기억할 것

1. 기본 인자: `매개변수: 자료형 = 기본값` — 안 넘기면 기본값을 써요.
2. 이름 붙인 인자: `매개변수이름 = 값` — 원하는 매개변수에 콕 집어 넣어요.
3. 이름을 붙이면 순서를 바꿔도 되고, 코드가 읽기 쉬워져요.
4. 꼭 필요한 매개변수는 앞에, 기본값 있는 매개변수는 뒤에 두세요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `fun greet(name = "방문자")` | 기본값이 있어도 자료형은 적어야 해요. → `name: String = "방문자"` |
| `orderCoffee("라떼", 2)` | 순서대로 채워져서 2가 `size`(String) 자리에 가요. `argument type mismatch: actual type is 'Int', but 'String' was expected.` → `shots = 2` |
| `orderCoffee(size = "큰")` | `menu`는 기본값이 없어서 꼭 넘겨야 해요. |
| `orderCoffee(shot = 2)` | 매개변수 이름이 틀렸어요. → `shots` |

## 연습 문제 정답

### 연습 1. 기본값이 있는 인사 함수

```kotlin
fun sayHi(name: String = "친구", times: Int = 1) {
    for (i in 1..times) {
        println("안녕, $name!")
    }
}

fun main() {
    sayHi()                 // 안녕, 친구!
    sayHi("민수")           // 안녕, 민수!
    sayHi("영희", 3)        // 안녕, 영희! (3번)
    sayHi(times = 2)        // 안녕, 친구! (2번)
}
```

### 연습 2. 거듭제곱 함수 (기본은 제곱)

```kotlin
fun power(base: Int, exponent: Int = 2): Int {
    var result = 1
    for (i in 1..exponent) {
        result *= base
    }
    return result
}

fun main() {
    println(power(5))      // 25
    println(power(2, 10))  // 1024
}
```

### 연습 3. 피자 주문 함수 + 이름 붙인 인자

```kotlin
fun orderPizza(flavor: String, size: String = "M", extraCheese: Boolean = false) {
    val cheese = if (extraCheese) "치즈 추가" else "치즈 추가 안 함"
    println("$flavor 피자 / $size / $cheese")
}

fun main() {
    orderPizza("페퍼로니")
    orderPizza("불고기", "L")
    orderPizza("포테이토", extraCheese = true)
    orderPizza(extraCheese = true, size = "S", flavor = "콤비네이션")
}
```

실행 결과:

```
페퍼로니 피자 / M / 치즈 추가 안 함
불고기 피자 / L / 치즈 추가 안 함
포테이토 피자 / M / 치즈 추가
콤비네이션 피자 / S / 치즈 추가
```

### 연습 4. 구분선 함수 (글자와 길이를 바꿀 수 있게)

```kotlin
fun printLine(char: String = "-", length: Int = 20) {
    for (i in 1..length) {
        print(char)
    }
    println()
}

fun main() {
    printLine()                  // --------------------
    printLine("=")               // ====================
    printLine(length = 5)        // -----
    printLine("*", 10)           // **********
}
```

### 연습 5. 알람 맞추기

```kotlin
fun setAlarm(hour: Int, minute: Int = 0, everyDay: Boolean = false) {
    val repeatText = if (everyDay) "매일" else "한 번"
    println("${hour}시 ${minute}분 알람 (${repeatText})")
}

fun main() {
    setAlarm(7)                          // 7시 0분 알람 (한 번)
    setAlarm(7, 30)                      // 7시 30분 알람 (한 번)
    setAlarm(6, everyDay = true)         // 6시 0분 알람 (매일)
}
```

### 연습 6. 할인 가격 함수

```kotlin
fun salePrice(price: Int, rate: Int = 10): Int {
    return price * (100 - rate) / 100
}

fun main() {
    println(salePrice(20000))             // 18000  (기본 10% 할인)
    println(salePrice(20000, 15))         // 17000
    println(salePrice(rate = 50, price = 9000))   // 4500
}
```

### 연습 7. 에러 고치기

```kotlin
// ❌ 틀린 코드
fun makeSandwich(bread: String = "식빵", filling: String) {
    println("$bread + $filling 샌드위치")
}

fun main() {
    makeSandwich("햄")
}
```

```kotlin
// ✅ 고친 코드
fun makeSandwich(filling: String, bread: String = "식빵") {
    println("$bread + $filling 샌드위치")
}

fun main() {
    makeSandwich("햄")            // 식빵 + 햄 샌드위치
    makeSandwich("치즈", "호밀빵")  // 호밀빵 + 치즈 샌드위치
}
```

해석: 원래 코드는 `"햄"`이 첫 번째 매개변수 `bread` 자리에 들어가고, 기본값이 없는 `filling`이 비어서 에러가 나요.

```
error: no value passed for parameter 'filling'.
```

"`filling` 매개변수에 넘겨준 값이 없어요."라는 뜻이에요.
꼭 필요한 `filling`을 앞으로, 기본값 있는 `bread`를 뒤로 옮기면 해결돼요. (`makeSandwich(filling = "햄")`처럼 이름을 붙여도 돼요.)
