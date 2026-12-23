# Chapter 04. 자료형

## 이번 장에서 배울 것

- 값의 **종류**를 나타내는 자료형(타입)
- 자주 쓰는 다섯 가지: `Int`, `Double`, `String`, `Boolean`, `Char`
- 자료형을 직접 적어 주는 방법
- 큰 숫자(`Long`)와 자료형의 한계 (오버플로, 소수 오차)

## 자료형이란?

상자(변수)마다 **넣을 수 있는 물건의 종류**가 정해져 있어요.
숫자 상자에는 숫자만, 글자 상자에는 글자만 넣을 수 있어요. 이 "종류"를 **자료형**이라고 해요.

## 자주 쓰는 자료형

| 자료형 | 뜻 | 예시 값 | 쓰는 곳 |
| --- | --- | --- | --- |
| `Int` | 정수 (소수점 없는 숫자) | `20`, `-5`, `0` | 나이, 개수, 점수 |
| `Double` | 실수 (소수점 있는 숫자) | `175.5`, `3.14` | 키, 몸무게, 평균 |
| `String` | 문자열 (글자 여러 개) | `"안녕"`, `"A"` | 이름, 문장 |
| `Char` | 문자 (글자 딱 하나) | `'A'`, `'가'` | 등급, 성별 기호 |
| `Boolean` | 참/거짓 | `true`, `false` | 로그인했나? 성인인가? |

> 아주 큰 정수(약 21억 넘는 수)는 `Long`을 써요. 숫자 뒤에 `L`을 붙여요: `val big = 10000000000L`

## 자료형 적는 법

```kotlin
val age: Int = 20
```

| 조각 | 뜻 |
| --- | --- |
| `val age` | age라는 변수를 만들어요. |
| `: Int` | 이 상자에는 **Int(정수)만** 넣을 수 있다고 정해요. |
| `= 20` | 20을 넣어요. |

사실 대부분은 자료형을 안 적어도 돼요. 코틀린이 넣는 값을 보고 **알아서 추측**해요. 이걸 **타입 추론**이라고 해요.

```kotlin
val age = 20        // 20은 정수니까 → Int
val height = 175.5  // 소수점이 있으니까 → Double
val name = "민수"   // 큰따옴표니까 → String
val grade = 'A'     // 작은따옴표니까 → Char
val isAdult = true  // true/false니까 → Boolean
```

## 큰따옴표 vs 작은따옴표

```kotlin
val a = "A"   // String  (문자열: 글자 0개 이상)
val b = 'A'   // Char    (문자: 글자 딱 1개)
val c = 'AB'  // ❌ 에러! Char에는 글자 하나만 들어가요.
```

## 정해진 자료형과 다른 값을 넣으면?

```kotlin
var count = 10       // Int 로 정해졌어요.
count = 20           // ⭕ 정수라서 괜찮아요.
count = "스무 개"    // ❌ error: 문자열은 Int 상자에 못 넣어요.
count = 3.5          // ❌ error: 실수도 Int 상자에 못 넣어요.
```

`var`는 **값**은 바꿀 수 있지만 **자료형**은 바꿀 수 없어요.

## 숫자 자료형 더 알아보기

### 큰 숫자는 밑줄로 읽기 쉽게

```kotlin
val money = 1_000_000          // 백만. 밑줄은 무시돼요.
val population = 8_100_000_000 // 81억
println(money)       // 1000000
println(population)  // 8100000000
```

숫자 사이의 `_`(밑줄)은 **사람이 읽기 쉬우라고** 넣는 거예요. 컴퓨터는 무시해요. 쉼표 `,`는 쓸 수 없어요.

### `Int`에도 한계가 있어요

`Int` 상자의 크기는 정해져 있어서, 약 **21억**까지만 담을 수 있어요.

```kotlin
println(Int.MAX_VALUE)   // 2147483647  ← Int 최댓값
val max = Int.MAX_VALUE
println(max + 1)         // -2147483648 ← 😱 음수가 됐어요!
```

최댓값을 넘으면 에러 없이 **반대쪽 끝(가장 작은 음수)으로 돌아가 버려요.** 이걸 **오버플로**라고 해요.
자동차 주행 거리계가 99999 다음에 00000이 되는 것과 비슷해요.

그래서 큰 수는 **`Long`** 을 써요. `Long`은 약 **922경**까지 담을 수 있어요.

```kotlin
val big = 3_000_000_000   // 21억이 넘으니 코틀린이 알아서 Long으로 정해요.
val small = 100L          // 작은 수도 L을 붙이면 Long이에요.
println(Long.MAX_VALUE)   // 9223372036854775807
```

| 자료형 | 담을 수 있는 범위 | 언제 쓰나요 |
| --- | --- | --- |
| `Int` | 약 -21억 ~ 21억 | 대부분의 정수 (나이, 개수, 점수) |
| `Long` | 약 -922경 ~ 922경 | 아주 큰 수 (인구, 돈의 총합, 시간 밀리초) |

### `Double`은 아주 조금 틀릴 수 있어요

```kotlin
println(0.1 + 0.2)   // 0.30000000000000004
```

`0.3`이 아니라 끝에 `4`가 붙었죠? 컴퓨터는 소수를 2진수로 바꿔 저장하는데, `0.1` 같은 수는 **딱 떨어지게 저장할 수가 없어서** 아주 작은 오차가 생겨요.
일상적인 계산(키, 평균)에선 문제없지만, **돈 계산**에는 `Double` 대신 원 단위 `Int`/`Long`을 쓰는 게 안전해요.

> 💡 `Float`이라는 실수 자료형도 있어요. `3.14f`처럼 `f`를 붙여요. `Double`보다 덜 정확해서, 특별한 이유가 없으면 `Double`을 쓰세요. (안드로이드 화면 크기 계산 등에서 가끔 만나요)

## 꼭 기억할 것

1. 정수는 `Int`, 실수는 `Double`, 글자는 `String`, 한 글자는 `Char`, 참/거짓은 `Boolean`
2. 자료형은 `변수이름: 자료형` 으로 적어요. 안 적으면 코틀린이 추측해요.
3. 한 번 정해진 자료형은 바꿀 수 없어요.
4. 21억이 넘는 정수는 `Long`. `Int`가 넘치면 에러 없이 음수가 돼요.
5. `Double` 계산에는 아주 작은 오차가 생길 수 있어요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val money = 1,000,000` | 숫자에 쉼표는 못 써요. → `1_000_000` |
| `val total: Int = 3_000_000_000` | `Int`에 들어가지 않는 큰 수예요. → `Long` |
| `val x: int = 5` | 자료형 이름은 대문자로 시작해요. → `Int` |
| `val ok: Boolean = "true"` | 따옴표가 있으면 문자열이에요. → `true` |
| `val h: Int = 175.5` | 소수점이 있으면 `Double`이에요. |
| `val c: Char = "A"` | `Char`는 작은따옴표를 써요. → `'A'` |

## 연습 문제 정답

### 연습 1. 자료형을 직접 적어서 내 정보 만들기

```kotlin
val name: String = "김코틀"
val age: Int = 20
val height: Double = 172.3
val bloodType: Char = 'O'
val isStudent: Boolean = true

println(name)
println(age)
println(height)
println(bloodType)
println(isStudent)
```

### 연습 2. 틀린 코드 고치기

```kotlin
val price: Int = 1500           // "1500" → 1500
val pi: Double = 3.14           // Int → Double
val firstLetter: Char = 'K'     // "K" → 'K'
val isOpen: Boolean = false     // "false" → false
```

### 연습 3. 자료형이 다른 값 넣어 보기

```kotlin
var count = 10
count = "열"
```

에러 메시지 예시:

```
error: assignment type mismatch: actual type is 'String', but 'Int' was expected.
```

해석: "Int가 와야 하는데 String이 왔어요(type mismatch: 자료형이 안 맞아요)."

### 연습 4. 알맞은 자료형 고르기

```kotlin
val productName: String = "무선 마우스"
val stock: Int = 120
val price: Int = 25_000
val rating: Double = 4.7
val isSoldOut: Boolean = false
val sizeCode: Char = 'M'
val totalSales: Long = 5_000_000_000L
```

| 값 | 자료형 | 이유 |
| --- | --- | --- |
| 상품 이름 | `String` | 글자 여러 개 |
| 재고 개수 | `Int` | 소수점 없는 정수 |
| 가격 | `Int` | 원 단위 정수 (돈은 `Double` 대신 정수로) |
| 평점 | `Double` | 소수점이 있어요 |
| 품절 여부 | `Boolean` | 예/아니오 |
| 사이즈 | `Char` | 글자 하나 |
| 누적 판매액 | `Long` | 21억이 넘어요 |

### 연습 5. 큰 숫자 출력하기

```kotlin
val worldPopulation = 8_100_000_000L
val koreaPopulation = 51_000_000
println(worldPopulation)
println(koreaPopulation)
```

실행 결과:

```
8100000000
51000000
```

### 연습 6. 오버플로 눈으로 보기

```kotlin
val max = Int.MAX_VALUE
println(max)
println(max + 1)

val longMax = 2147483647L
println(longMax + 1)
```

실행 결과:

```
2147483647
-2147483648
2147483648
```

같은 계산인데 `Int`는 음수가 되고, `Long`은 제대로 `2147483648`이 나와요.
