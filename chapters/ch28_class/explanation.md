# Chapter 28. 클래스와 객체

## 이번 장에서 배울 것

- 나만의 자료형을 만드는 **클래스**
- 클래스로 만든 실제 물건, **객체**
- 클래스 안의 변수(**프로퍼티**)와 함수(**메서드**)

## 클래스가 왜 필요할까?

학생 한 명의 정보를 저장하려면 변수가 여러 개 필요해요.

```kotlin
val name1 = "민수"
val age1 = 20
val score1 = 85

val name2 = "영희"
val age2 = 22
val score2 = 92
```

학생이 많아지면 어떤 이름이 어떤 점수와 짝인지 헷갈려요.
**클래스**를 쓰면 이름, 나이, 점수를 **"학생"이라는 하나의 덩어리**로 묶을 수 있어요.

## 클래스와 객체

| | 비유 | 예 |
| --- | --- | --- |
| **클래스** | 붕어빵 **틀** (설계도) | `Student` |
| **객체** | 틀로 찍어 낸 **붕어빵** (실제 물건) | 민수 학생, 영희 학생 |

틀 하나로 붕어빵을 여러 개 찍어 낼 수 있듯, 클래스 하나로 객체를 여러 개 만들 수 있어요.

## 1. 클래스 만들기

```kotlin
class Student(val name: String, var score: Int)
```

| 조각 | 뜻 |
| --- | --- |
| `class` | "클래스를 만들겠다"는 표시예요. |
| `Student` | 클래스 이름이에요. **대문자로 시작**해요. (`String`, `Int`도 대문자로 시작하죠? 자료형이니까요) |
| `(val name: String, var score: Int)` | 객체를 만들 때 받을 값이에요. 이 값들이 객체 안에 저장돼요. |

클래스 안에 저장되는 변수(`name`, `score`)를 **프로퍼티**라고 해요.

- `val name` → 한 번 정하면 못 바꿔요.
- `var score` → 나중에 바꿀 수 있어요.

클래스는 함수처럼 `main` **바깥**에 만들어요.

## 2. 객체 만들고 쓰기

```kotlin
fun main() {
    val minsu = Student("민수", 85)
    val younghee = Student("영희", 92)

    println(minsu.name)       // 민수
    println(younghee.score)   // 92

    minsu.score = 90          // var 라서 바꿀 수 있어요
    println(minsu.score)      // 90
}
```

| 쓰는 법 | 뜻 |
| --- | --- |
| `Student("민수", 85)` | `Student` 틀로 객체를 하나 만들어요. 함수 호출처럼 생겼어요. |
| `minsu.name` | `minsu` 객체의 `name` 프로퍼티를 꺼내요. **점(`.`)** 으로 접근해요. |
| `minsu.score = 90` | 프로퍼티 값을 바꿔요. |

> 💡 `"Kotlin".length`처럼 점을 찍어서 쓰던 것 기억나요? `String`도 사실 클래스고, `length`는 프로퍼티였어요!

**객체는 서로 독립적이에요.** `minsu.score`를 바꿔도 `younghee.score`는 그대로예요.

## 3. 메서드: 클래스 안의 함수

클래스 안에 함수를 넣으면, 그 객체가 **할 수 있는 동작**이 돼요. 이걸 **메서드**라고 해요.

```kotlin
class Student(val name: String, var score: Int) {

    fun introduce() {
        println("저는 ${name}이고, 점수는 ${score}점이에요.")
    }

    fun isPassed(): Boolean {
        return score >= 60
    }
}

fun main() {
    val minsu = Student("민수", 85)
    minsu.introduce()            // 저는 민수이고, 점수는 85점이에요.
    println(minsu.isPassed())    // true
}
```

### 해석

- 클래스 이름 뒤에 중괄호 `{ }`를 열고 그 안에 `fun`을 써요.
- 메서드 안에서는 자기 프로퍼티(`name`, `score`)를 **그냥 이름으로** 쓸 수 있어요.
- 호출할 때는 `객체.메서드()`

## 4. 프로퍼티를 바꾸는 메서드

```kotlin
class BankAccount(val owner: String, var balance: Int) {

    fun deposit(amount: Int) {
        balance += amount
        println("${amount}원 입금 → 잔액 ${balance}원")
    }

    fun withdraw(amount: Int) {
        if (amount > balance) {
            println("잔액이 부족해요!")
            return
        }
        balance -= amount
        println("${amount}원 출금 → 잔액 ${balance}원")
    }
}

fun main() {
    val account = BankAccount("민수", 10000)
    account.deposit(5000)    // 5000원 입금 → 잔액 15000원
    account.withdraw(20000)  // 잔액이 부족해요!
    account.withdraw(3000)   // 3000원 출금 → 잔액 12000원
}
```

"잔액이 부족하면 출금하지 않는다" 같은 **규칙**을 클래스 안에 넣어 둘 수 있어요.
이렇게 하면 잔액이 마이너스가 되는 실수를 막을 수 있어요.

## 5. 클래스 안에서만 쓰는 프로퍼티

생성자 괄호에 없는 프로퍼티도 클래스 안에 만들 수 있어요.

```kotlin
class Counter {
    var count = 0          // 처음 값을 0으로 정해 둔 프로퍼티

    fun increase() {
        count++
    }
}

fun main() {
    val counter = Counter()   // 받을 값이 없으면 빈 괄호
    counter.increase()
    counter.increase()
    println(counter.count)    // 2
}
```

## 6. 객체를 리스트에 담기

클래스도 자료형이라서 리스트에 담을 수 있어요.

```kotlin
val students = listOf(
    Student("민수", 85),
    Student("영희", 92),
    Student("철수", 58)
)

for (s in students) {
    s.introduce()
}

val passed = students.filter { it.isPassed() }
println("합격자 수: ${passed.size}")   // 합격자 수: 2
```

27장의 `filter`도 그대로 쓸 수 있어요. `it`에는 `Student` 객체가 하나씩 들어가요.

## 꼭 기억할 것

1. `class 이름(val 프로퍼티: 자료형, ...) { 메서드들 }` — `main` 바깥에, 이름은 대문자로 시작
2. 객체 만들기: `val 객체 = 클래스이름(값, ...)`
3. 프로퍼티와 메서드는 점(`.`)으로: `객체.프로퍼티`, `객체.메서드()`
4. 객체는 서로 독립적이에요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `class student(...)` | 동작은 하지만 클래스 이름은 대문자로 시작하는 게 약속이에요. |
| `class Student(name: String)` 후 `minsu.name` | `val`/`var`이 없으면 프로퍼티로 저장되지 않아 밖에서 못 꺼내요. |
| `minsu.name = "철수"` | `val` 프로퍼티는 못 바꿔요. |
| `Student("민수")` (값 두 개가 필요한데) | 생성자 괄호에 적힌 값을 모두 넘겨야 해요. |
| `minsu.introduce` | 메서드 호출에는 괄호가 필요해요. → `introduce()` |

## 연습 문제 정답

### 연습 1. 책 클래스

```kotlin
class Book(val title: String, val author: String, val pages: Int)

fun main() {
    val book = Book("어린 왕자", "생텍쥐페리", 120)
    println("${book.title} - ${book.author} (${book.pages}쪽)")
}
```

### 연습 2. 직사각형 클래스

```kotlin
class Rectangle(val width: Int, val height: Int) {
    fun area(): Int {
        return width * height
    }

    fun perimeter(): Int {
        return (width + height) * 2
    }
}

fun main() {
    val rect = Rectangle(4, 6)
    println("넓이: ${rect.area()}")        // 넓이: 24
    println("둘레: ${rect.perimeter()}")   // 둘레: 20
}
```

### 연습 3. 게임 캐릭터 클래스

```kotlin
class Character(val name: String, var hp: Int) {
    fun takeDamage(damage: Int) {
        hp -= damage
        if (hp < 0) {
            hp = 0
        }
        println("$name 이(가) ${damage}의 피해를 입었다! 남은 HP: $hp")
    }

    fun isAlive(): Boolean {
        return hp > 0
    }
}

fun main() {
    val hero = Character("용사", 100)
    hero.takeDamage(30)
    hero.takeDamage(80)
    println("살아 있나? ${hero.isAlive()}")   // 살아 있나? false
}
```

### 연습 4. 은행 계좌 + 이체

```kotlin
class BankAccount(val owner: String, var balance: Int) {
    fun deposit(amount: Int) {
        balance += amount
    }

    fun withdraw(amount: Int): Boolean {
        if (amount > balance) {
            println("${owner}님의 잔액이 부족해요!")
            return false
        }
        balance -= amount
        return true
    }

    fun transfer(to: BankAccount, amount: Int) {
        if (withdraw(amount)) {
            to.deposit(amount)
            println("${owner} → ${to.owner}: ${amount}원 이체 완료")
        }
    }
}

fun main() {
    val a = BankAccount("민수", 10000)
    val b = BankAccount("영희", 5000)
    a.transfer(b, 3000)
    println("민수: ${a.balance}원, 영희: ${b.balance}원")   // 민수: 7000원, 영희: 8000원
    a.transfer(b, 50000)                                   // 민수님의 잔액이 부족해요!
}
```

메서드의 매개변수로 **다른 객체**(`to: BankAccount`)를 받을 수도 있어요.

### 연습 5. (도전) 학생 리스트 다루기

```kotlin
class Student(val name: String, var score: Int) {
    fun isPassed() = score >= 60
}

fun main() {
    val students = listOf(
        Student("민수", 85),
        Student("영희", 92),
        Student("철수", 58),
        Student("지수", 74)
    )
    println("평균: ${students.map { it.score }.average()}")
    println("합격자: ${students.filter { it.isPassed() }.map { it.name }}")
    println("1등: ${students.maxBy { it.score }.name}")
}
```

실행 결과:

```
평균: 77.25
합격자: [민수, 영희, 지수]
1등: 영희
```

`maxBy { it.score }`는 점수가 가장 큰 **객체**를 돌려줘요.
