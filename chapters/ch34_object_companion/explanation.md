# Chapter 34. `object`와 `companion object`

## 이번 장에서 배울 것

- 딱 하나만 존재하는 객체 **`object`** (싱글톤)
- 클래스에 딸린 공용 공간 **`companion object`**
- 바뀌지 않는 상수 **`const val`**
- 여러 함수가 **같은 `object` 하나**를 함께 쓰는 모습
- `companion object`의 상수를 클래스 안에서 바로 쓰기
- `private constructor`로 **객체 만드는 방법을 하나로** 정하기

## 1. `object`: 세상에 딱 하나뿐인 객체

28장에서는 클래스(틀)를 만들고, 그 틀로 객체를 여러 개 찍어 냈어요.
그런데 **딱 하나만 있으면 되는** 것도 있어요. 앱 설정, 로그인한 사용자 정보 같은 것들이요.

```kotlin
object AppSettings {
    var darkMode = false
    var fontSize = 14

    fun printSettings() {
        println("다크 모드: $darkMode, 글자 크기: $fontSize")
    }
}

fun main() {
    AppSettings.darkMode = true        // 객체를 만들 필요 없이 바로 사용
    AppSettings.fontSize = 18
    AppSettings.printSettings()        // 다크 모드: true, 글자 크기: 18
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `object AppSettings` | `class` 대신 `object`를 쓰면, 틀이 아니라 **객체 하나**를 바로 만들어요. |
| `AppSettings.darkMode` | `AppSettings()`처럼 괄호로 만들지 않고, **이름으로 바로** 써요. |

`object`는 프로그램 전체에 **딱 하나**만 있어요. 이런 걸 **싱글톤**(singleton, "하나뿐인 것")이라고 해요.
어디서 `AppSettings.darkMode`를 바꾸든 모두 **같은 객체**를 보고 있어요.

```kotlin
fun turnOnDarkMode() {
    AppSettings.darkMode = true
}

fun main() {
    turnOnDarkMode()
    println(AppSettings.darkMode)   // true  ← 다른 함수에서 바꾼 값이 그대로 보여요
}
```

> 💡 32장에서 본 `data object Loading`도 이 `object`예요. "로딩 중" 상태는 정보가 없으니 하나만 있으면 되거든요.

## 2. `const val`: 절대 안 바뀌는 상수

```kotlin
object Config {
    const val APP_NAME = "코틀린 연습장"
    const val MAX_LOGIN_TRY = 5
}

fun main() {
    println(Config.APP_NAME)
    println("로그인은 ${Config.MAX_LOGIN_TRY}번까지 시도할 수 있어요.")
}
```

| 조각 | 뜻 |
| --- | --- |
| `const val` | 프로그램을 만들 때 값이 **딱 정해지는 상수**예요. `val`보다 더 확실하게 "절대 안 바뀜"이에요. |
| `APP_NAME` | 상수 이름은 보통 **모두 대문자 + 밑줄**로 써요. |

코드 곳곳에 `5`라고 쓰는 대신 `MAX_LOGIN_TRY`라고 쓰면, 숫자의 의미를 알 수 있고 나중에 한 곳만 고치면 돼요.

> `const val`에는 숫자, 문자열, `Boolean` 같은 기본 값만 넣을 수 있고, `object`나 `companion object` 안(또는 파일 맨 바깥)에서만 쓸 수 있어요.

## 3. `companion object`: 클래스에 딸린 공용 공간

클래스와 관련은 있지만, **객체마다 따로 가질 필요는 없는 것**이 있어요.
예를 들어 "학생 최대 정원"은 학생 한 명 한 명의 정보가 아니라 **학생이라는 클래스 전체**의 정보예요.

```kotlin
class Student(val name: String) {
    companion object {
        const val MAX_COUNT = 30
        var createdCount = 0

        fun create(name: String): Student {
            createdCount++
            return Student(name)
        }
    }
}

fun main() {
    println("최대 정원: ${Student.MAX_COUNT}명")   // 객체 없이 클래스 이름으로 사용

    val a = Student.create("민수")
    val b = Student.create("영희")
    println("만들어진 학생 수: ${Student.createdCount}")   // 2
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `companion object { ... }` | 클래스 **안에** 만드는 `object`예요. 클래스의 "짝꿍(companion)"이에요. |
| `Student.MAX_COUNT` | 객체를 만들지 않고 **클래스 이름으로 바로** 써요. |
| `Student.create("민수")` | 객체를 만들어 주는 함수예요. 만들 때마다 개수를 세는 것처럼 추가 작업을 넣을 수 있어요. |

### 객체의 것 vs 클래스의 것

| | 일반 프로퍼티 (`val name`) | `companion object` 안 |
| --- | --- | --- |
| 누구의 것? | **객체마다** 따로 | **클래스 전체가** 공유 |
| 쓰는 법 | `a.name`, `b.name` | `Student.MAX_COUNT` |
| 예 | 이름, 점수 | 최대 정원, 만들어진 개수 |

> 📱 안드로이드 코드에서 `companion object`를 정말 자주 봐요. 화면 이름, 설정 키 같은 상수를 넣어 두는 데 많이 써요.

## 4. 어디서 바꿔도 같은 `object` 하나

`object`는 세상에 하나뿐이라서, **어느 함수에서 바꾸든** 같은 것을 바꿔요.

```kotlin
object UserSession {
    var userName = ""
    var loginCount = 0
}

fun login(name: String) {
    UserSession.userName = name
    UserSession.loginCount++
}

fun showWelcome() {
    println("${UserSession.userName}님 환영해요! (로그인 ${UserSession.loginCount}번째)")
}

fun main() {
    login("민수")
    showWelcome()     // 민수님 환영해요! (로그인 1번째)
    login("영희")
    showWelcome()     // 영희님 환영해요! (로그인 2번째)
}
```

### 해석

- `login`과 `showWelcome`은 서로 값을 주고받지 않았어요. 매개변수도 반환값도 없죠.
- 그런데도 `showWelcome`이 방금 로그인한 이름을 알아요. 둘 다 **같은 `UserSession`**을 보고 있으니까요.
- 안드로이드 앱에서도 "지금 로그인한 사람" 정보를 여러 화면이 함께 봐야 할 때 이런 모양을 써요.

> ⚠️ 편하다고 모든 값을 `object`에 넣으면, **어디서 값이 바뀌었는지** 찾기 어려워져요. 정말 앱 전체에서 하나만 있어야 하는 것만 넣으세요.

## 5. 클래스 안에서 companion 상수 쓰기

`companion object` 안의 상수는 **클래스 안에서는 이름만으로** 쓸 수 있어요.

```kotlin
class Hero(val name: String) {
    var level = 1

    fun levelUp() {
        if (level >= MAX_LEVEL) {
            println("$name 은(는) 이미 최고 레벨($MAX_LEVEL)이에요!")
            return
        }
        level++
        println("$name 레벨 업! → $level")
    }

    companion object {
        const val MAX_LEVEL = 3
    }
}

fun main() {
    val hero = Hero("용사")
    hero.levelUp()    // 용사 레벨 업! → 2
    hero.levelUp()    // 용사 레벨 업! → 3
    hero.levelUp()    // 용사 은(는) 이미 최고 레벨(3)이에요!
    println("최고 레벨: ${Hero.MAX_LEVEL}")
}
```

- 클래스 **안**에서는 `MAX_LEVEL`, 클래스 **밖**에서는 `Hero.MAX_LEVEL`이에요.
- 모든 용사가 똑같은 최고 레벨을 쓰니까 객체마다 둘 필요가 없어요. 그래서 `companion object`에 넣었어요.
- `companion object`는 클래스 안 어디에 써도 되지만, 보통 **맨 아래**에 둬요.

## 6. `private constructor`: 만드는 방법을 하나로

3번의 `Student`는 `Student.create("민수")`로 만들면 개수를 세지만, 누군가 `Student("민수")`로 바로 만들면 **개수 세기를 건너뛰어요.**
생성자에 `private`을 붙이면 클래스 **밖에서는** 직접 만들 수 없어요.

```kotlin
class Ticket private constructor(val seat: Int) {
    companion object {
        private var nextSeat = 1

        fun issue(): Ticket {
            val ticket = Ticket(nextSeat)    // 클래스 안이라서 만들 수 있어요
            nextSeat++
            return ticket
        }
    }
}

fun main() {
    val t1 = Ticket.issue()
    val t2 = Ticket.issue()
    println("${t1.seat}번 좌석, ${t2.seat}번 좌석")   // 1번 좌석, 2번 좌석
    // val t3 = Ticket(99)   // 에러!
}
```

마지막 줄의 주석을 풀면 이런 에러가 나요.

```
error: cannot access 'constructor(seat: Int): Ticket': it is private in 'Ticket'.
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `class Ticket private constructor(...)` | 생성자를 클래스 안에서만 쓸 수 있게 막아요. `constructor`라는 글자를 꼭 써야 해요. |
| `private var nextSeat` | 다음 좌석 번호예요. 밖에서 함부로 바꾸지 못하게 `private`이에요. (28장) |
| `Ticket.issue()` | 표를 만드는 **유일한 방법**이에요. 그래서 좌석 번호가 겹치거나 건너뛸 수 없어요. |

## 꼭 기억할 것

1. `object 이름 { }` → 하나뿐인 객체. `이름.프로퍼티`로 바로 사용
2. `const val 대문자_이름 = 값` → 절대 안 바뀌는 상수
3. `companion object { }` → 클래스 안의 공용 공간. `클래스이름.멤버`로 사용
4. `object`는 하나뿐이라서 어느 함수에서 바꿔도 모두 같은 값을 봐요.
5. companion 상수는 클래스 안에서는 이름만, 밖에서는 `클래스이름.상수`
6. `class 이름 private constructor(...)` + companion의 함수 → 객체 만드는 방법을 하나로 정해요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val s = AppSettings()` | `object`는 괄호로 만들지 않아요. 이름으로 바로 쓰세요. |
| `fun main() { const val X = 1 }` | `const val`은 함수 안에서 못 써요. `object`나 파일 맨 바깥에 쓰세요. |
| `const val list = listOf(1)` | `const`에는 기본 값(숫자, 문자열 등)만 넣을 수 있어요. |
| `a.MAX_COUNT` (객체로 접근) | companion 멤버는 클래스 이름으로 써요. → `Student.MAX_COUNT` |
| `class Ticket private (val seat: Int)` | `constructor`라는 글자가 빠졌어요. → `private constructor(val seat: Int)` |
| `Ticket(1)` (생성자가 `private`) | `cannot access 'constructor...': it is private` 에러예요. 열어 둔 함수(`Ticket.issue()`)로 만드세요. |
| 무엇이든 `object`에 넣어 두고 여기저기서 바꿈 | 값이 어디서 바뀌었는지 찾기 어려워요. 앱 전체에서 하나여야 하는 것만 넣으세요. |

## 연습 문제 정답

### 연습 1. 점수판 `object`

```kotlin
object ScoreBoard {
    var score = 0

    fun addPoint(point: Int) {
        score += point
        println("+${point}점 → 현재 ${score}점")
    }

    fun reset() {
        score = 0
        println("점수를 초기화했어요.")
    }
}

fun main() {
    ScoreBoard.addPoint(10)
    ScoreBoard.addPoint(5)
    ScoreBoard.reset()
}
```

### 연습 2. 상수 모음

```kotlin
object GameRule {
    const val MAX_HP = 100
    const val START_GOLD = 500
    const val GAME_TITLE = "코틀린 용사"
}

fun main() {
    println("${GameRule.GAME_TITLE} 시작!")
    println("체력 ${GameRule.MAX_HP}, 골드 ${GameRule.START_GOLD}")
}
```

### 연습 3. `companion object`로 개수 세기

```kotlin
class Order(val menu: String) {
    val number: Int

    init {
        totalOrders++
        number = totalOrders
    }

    companion object {
        var totalOrders = 0
    }
}

fun main() {
    val o1 = Order("김밥")
    val o2 = Order("라면")
    val o3 = Order("떡볶이")
    println("${o3.menu}는 ${o3.number}번째 주문")    // 떡볶이는 3번째 주문
    println("총 주문 수: ${Order.totalOrders}")      // 총 주문 수: 3
}
```

`init { }`은 **객체가 만들어질 때 자동으로 실행**되는 블록이에요. 만들어질 때마다 개수를 1씩 늘려요.

### 연습 4. 만들어 주는 함수와 검사

```kotlin
class Temperature(val celsius: Double) {
    companion object {
        const val ABSOLUTE_ZERO = -273.15

        fun fromFahrenheit(f: Double): Temperature {
            return Temperature((f - 32) / 1.8)
        }
    }
}

fun main() {
    val t = Temperature.fromFahrenheit(212.0)
    println("${t.celsius}도")                       // 100.0도
    println("절대 영도: ${Temperature.ABSOLUTE_ZERO}도")
}
```

### 연습 5. 여러 함수가 함께 쓰는 장바구니

```kotlin
object Cart {
    val items = mutableListOf<String>()

    fun add(item: String) {
        items.add(item)
        println("$item 담기 (총 ${items.size}개)")
    }

    fun show() {
        println("장바구니: ${items.joinToString(", ")}")
    }
}

fun shopAtBakery() {
    Cart.add("식빵")
    Cart.add("크루아상")
}

fun shopAtMart() {
    Cart.add("우유")
}

fun main() {
    shopAtBakery()
    shopAtMart()
    Cart.show()
}
```

실행 결과:

```
식빵 담기 (총 1개)
크루아상 담기 (총 2개)
우유 담기 (총 3개)
장바구니: 식빵, 크루아상, 우유
```

두 함수가 각자 담았지만 `Cart`는 하나라서 모두 한 장바구니에 모여요.

### 연습 6. companion 상수로 비밀번호 검사

```kotlin
class Password(val text: String) {
    fun isValid(): Boolean {
        return text.length >= MIN_LENGTH
    }

    companion object {
        const val MIN_LENGTH = 8
    }
}

fun main() {
    println("비밀번호는 ${Password.MIN_LENGTH}자 이상이어야 해요.")
    val candidates = listOf("1234", "kotlin2024", "abcdefg")
    for (text in candidates) {
        val result = if (Password(text).isValid()) "사용 가능" else "너무 짧아요"
        println("$text → $result")
    }
}
```

실행 결과:

```
비밀번호는 8자 이상이어야 해요.
1234 → 너무 짧아요
kotlin2024 → 사용 가능
abcdefg → 너무 짧아요
```

### 연습 7. (도전) 올바를 때만 만들어지는 Email

```kotlin
class Email private constructor(val address: String) {
    companion object {
        fun of(text: String): Email? {
            if ("@" !in text) {
                return null
            }
            return Email(text)
        }
    }
}

fun main() {
    val inputs = listOf("minsu@kotlin.com", "younghee.com")
    for (text in inputs) {
        val email = Email.of(text)
        println(email?.address ?: "'$text'는 이메일 형식이 아니에요")
    }
}
```

실행 결과:

```
minsu@kotlin.com
'younghee.com'는 이메일 형식이 아니에요
```

생성자가 `private`이라서 `Email("아무거나")`로는 못 만들어요. 반드시 `Email.of()`를 거쳐야 하니까, **만들어진 `Email`은 언제나 `@`가 들어 있다**고 믿고 쓸 수 있어요.
