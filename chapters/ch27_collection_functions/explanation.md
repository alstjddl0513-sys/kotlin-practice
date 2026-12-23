# Chapter 27. 컬렉션 함수 (`filter`, `map`, `forEach`)

## 이번 장에서 배울 것

- 리스트를 한 줄로 다루는 **컬렉션 함수**
- `forEach`, `filter`, `map`, `sum`, `count`, `sorted`, `any`, `all`, `find`
- 여러 함수를 이어 쓰는 **체이닝**

> 컬렉션은 리스트, Set, Map처럼 **값을 여러 개 담는 것**을 통틀어 부르는 말이에요.

## 왜 필요할까?

리스트에서 짝수만 골라내려면 지금까지는 이렇게 썼어요.

```kotlin
val numbers = listOf(1, 2, 3, 4, 5, 6)
val evens = mutableListOf<Int>()
for (n in numbers) {
    if (n % 2 == 0) {
        evens.add(n)
    }
}
println(evens)   // [2, 4, 6]
```

컬렉션 함수를 쓰면 **한 줄**이에요.

```kotlin
val evens = numbers.filter { it % 2 == 0 }
println(evens)   // [2, 4, 6]
```

26장에서 배운 **뒤에 붙이는 람다**가 바로 여기서 쓰여요!

## 1. `forEach`: 하나씩 실행

```kotlin
val fruits = listOf("사과", "바나나", "포도")
fruits.forEach { println(it) }
```

`for (fruit in fruits) { println(fruit) }`와 같아요. `it`에 값이 하나씩 들어가요.

## 2. `filter`: 조건에 맞는 것만 골라내기 ⭐

```kotlin
val scores = listOf(45, 82, 67, 91, 58, 73)
val passed = scores.filter { it >= 60 }
println(passed)   // [82, 67, 91, 73]
```

### 해석

- `filter`는 값을 하나씩 람다에 넣어 봐요.
- 람다의 결과가 `true`인 값만 모아서 **새 리스트**를 만들어요.

| 값 | `it >= 60` | 남나? |
| --- | --- | --- |
| 45 | false | ❌ |
| 82 | true | ⭕ |
| 67 | true | ⭕ |
| 91 | true | ⭕ |
| 58 | false | ❌ |
| 73 | true | ⭕ |

> 원래 리스트 `scores`는 **바뀌지 않아요.** 결과는 항상 새 리스트예요.

## 3. `map`: 모든 값을 바꾸기 ⭐

```kotlin
val prices = listOf(1000, 2500, 4000)
val discounted = prices.map { it * 9 / 10 }
println(discounted)   // [900, 2250, 3600]
```

`map`은 값을 하나씩 람다에 넣고, **람다의 결과들로** 새 리스트를 만들어요.

```kotlin
val names = listOf("kim", "lee", "park")
println(names.map { it.uppercase() })   // [KIM, LEE, PARK]
println(names.map { it.length })        // [3, 3, 4]
```

> ⚠️ 24장의 `Map`(사전)과 이름만 같고 전혀 다른 거예요. `map { }`은 "모든 값을 **변환**한다"는 뜻이에요.

### `filter` vs `map`

| | `filter` | `map` |
| --- | --- | --- |
| 하는 일 | 골라내기 | 바꾸기 |
| 람다의 결과 | `true`/`false` | 바뀐 값 |
| 결과 리스트 길이 | 같거나 **줄어요** | 항상 **같아요** |

## 4. 계산해 주는 함수들

```kotlin
val numbers = listOf(5, 3, 8, 1, 9, 2)

println(numbers.sum())                // 28    합계
println(numbers.average())            // 4.666666666666667  평균 (Double)
println(numbers.max())                // 9     최댓값
println(numbers.min())                // 1     최솟값
println(numbers.count { it > 4 })     // 3     조건에 맞는 개수
```

21장에서 반복문으로 직접 만들었던 합계, 최댓값이 이제 한 단어예요!

> ⚠️ 빈 리스트에 `max()`, `min()`을 쓰면 에러가 나요. 비어 있을 수 있으면 `maxOrNull()`을 쓰세요. (결과가 `Int?`, 25장)

## 5. 정렬

```kotlin
val numbers = listOf(5, 3, 8, 1)
println(numbers.sorted())             // [1, 3, 5, 8]   오름차순
println(numbers.sortedDescending())   // [8, 5, 3, 1]   내림차순

val words = listOf("바나나", "사과", "키위")
println(words.sortedBy { it.length }) // [사과, 키위, 바나나]   글자 수 기준
```

## 6. 확인하고 찾기

```kotlin
val ages = listOf(15, 22, 31, 17)

println(ages.any { it >= 30 })    // true    하나라도 맞나?
println(ages.all { it >= 18 })    // false   전부 맞나?
println(ages.find { it >= 20 })   // 22      처음으로 맞는 값
println(ages.find { it >= 50 })   // null    없으면 null
```

| 함수 | 결과 |
| --- | --- |
| `any { 조건 }` | 하나라도 맞으면 `true` |
| `all { 조건 }` | 전부 맞아야 `true` |
| `find { 조건 }` | 처음으로 맞는 값. 없으면 `null` |

## 7. 체이닝: 이어서 쓰기 ⭐

결과가 리스트니까, 그 결과에 또 함수를 이어 붙일 수 있어요.

```kotlin
val scores = listOf(45, 82, 67, 91, 58, 73)

val result = scores
    .filter { it >= 60 }      // [82, 67, 91, 73]   합격자만
    .map { it + 5 }           // [87, 72, 96, 78]   보너스 5점
    .sortedDescending()       // [96, 87, 78, 72]   높은 순

println(result)
```

위에서 아래로 **한 단계씩** 읽으면 돼요. 줄을 바꿀 때는 점(`.`)을 줄 맨 앞에 써요.

## 꼭 기억할 것

1. `filter { 조건 }` → 골라내기, `map { 변환 }` → 바꾸기, `forEach { }` → 하나씩 실행
2. `sum()`, `average()`, `max()`, `min()`, `count { }`
3. `sorted()`, `sortedDescending()`, `sortedBy { }`
4. `any`, `all`, `find`
5. 결과는 새 리스트라서 이어 쓸 수 있어요. 원래 리스트는 그대로!

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `numbers.filter(it > 3)` | 람다는 중괄호예요. → `filter { it > 3 }` |
| `numbers.filter { it > 3 }` 후 `numbers`가 바뀌었다고 생각 | 원래 리스트는 그대로예요. 결과를 변수에 담으세요. |
| `numbers.map { it > 3 }` | `map`은 `true`/`false` 리스트를 만들어요. 골라내려면 `filter` |
| `listOf<Int>().max()` | 빈 리스트라 에러예요. → `maxOrNull()` |

## 연습 문제 정답

### 연습 1. `filter`로 골라내기

```kotlin
val numbers = (1..20).toList()
println(numbers.filter { it % 3 == 0 })   // [3, 6, 9, 12, 15, 18]
```

`(1..20).toList()`는 범위를 리스트로 바꿔요.

### 연습 2. `map`으로 바꾸기

```kotlin
val celsius = listOf(0.0, 15.0, 30.0, 100.0)
val fahrenheit = celsius.map { it * 1.8 + 32 }
println(fahrenheit)   // [32.0, 59.0, 86.0, 212.0]
```

### 연습 3. 점수 통계

```kotlin
val scores = listOf(78, 92, 65, 88, 54, 95, 71)
println("합계: ${scores.sum()}")
println("평균: ${scores.average()}")
println("최고: ${scores.max()}")
println("최저: ${scores.min()}")
println("80점 이상: ${scores.count { it >= 80 }}명")
println("높은 순: ${scores.sortedDescending()}")
```

### 연습 4. 단어 다루기

```kotlin
val words = listOf("kotlin", "is", "fun", "and", "powerful")
println(words.filter { it.length >= 4 })              // [kotlin, powerful]
println(words.map { it.uppercase() })                 // [KOTLIN, IS, FUN, AND, POWERFUL]
println(words.any { it.startsWith("p") })             // true
println(words.find { it.length == 3 })                // fun
```

`startsWith("p")`는 "p로 시작하면 `true`"예요.

### 연습 5. (도전) 체이닝

```kotlin
val prices = listOf(12000, 3500, 8000, 25000, 4500, 15000)
val result = prices
    .filter { it >= 5000 }
    .map { it * 8 / 10 }
    .sorted()
println(result)         // [6400, 9600, 12000, 20000]
println(result.sum())   // 48000
```

5000원 이상 상품만 골라서 → 20% 할인하고 → 싼 순서로 정렬한 다음 → 합계를 내요.
