# Chapter 04. 자료형

## 이번 장에서 배울 것

- 값의 **종류**를 나타내는 자료형(타입)
- 자주 쓰는 다섯 가지: `Int`, `Double`, `String`, `Boolean`, `Char`
- 자료형을 직접 적어 주는 방법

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

## 꼭 기억할 것

1. 정수는 `Int`, 실수는 `Double`, 글자는 `String`, 한 글자는 `Char`, 참/거짓은 `Boolean`
2. 자료형은 `변수이름: 자료형` 으로 적어요. 안 적으면 코틀린이 추측해요.
3. 한 번 정해진 자료형은 바꿀 수 없어요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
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
