# Chapter 34. `object`와 `companion object`

## 이번 장에서 배울 것

- 딱 하나만 존재하는 객체 **`object`** (싱글톤)
- 클래스에 딸린 공용 공간 **`companion object`**
- 바뀌지 않는 상수 **`const val`**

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

## 꼭 기억할 것

1. `object 이름 { }` → 하나뿐인 객체. `이름.프로퍼티`로 바로 사용
2. `const val 대문자_이름 = 값` → 절대 안 바뀌는 상수
3. `companion object { }` → 클래스 안의 공용 공간. `클래스이름.멤버`로 사용

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val s = AppSettings()` | `object`는 괄호로 만들지 않아요. 이름으로 바로 쓰세요. |
| `fun main() { const val X = 1 }` | `const val`은 함수 안에서 못 써요. `object`나 파일 맨 바깥에 쓰세요. |
| `const val list = listOf(1)` | `const`에는 기본 값(숫자, 문자열 등)만 넣을 수 있어요. |
| `a.MAX_COUNT` (객체로 접근) | companion 멤버는 클래스 이름으로 써요. → `Student.MAX_COUNT` |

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
