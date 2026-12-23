# Chapter 28. 클래스와 객체

## 이번 장에서 배울 것

- 나만의 자료형을 만드는 **클래스**
- 클래스로 만든 실제 물건, **객체**
- 클래스 안의 변수(**프로퍼티**)와 함수(**메서드**)
- 객체가 만들어질 때 자동으로 실행되는 **`init` 블록**
- 밖에서 함부로 못 바꾸게 막는 **`private`**
- 변수에는 객체가 통째로 들어 있는 게 아니라 **객체를 가리키는 표시**가 들어 있다는 것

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

## 7. `init` 블록: 만들어질 때 자동으로 실행

객체가 만들어지는 순간 **딱 한 번** 자동으로 실행할 코드를 `init { }` 안에 넣을 수 있어요.

```kotlin
class Player(val name: String, var hp: Int) {
    init {
        if (hp > 100) {
            hp = 100
        }
        println("${name} 입장! (HP $hp)")
    }
}

fun main() {
    val p1 = Player("민수", 80)    // 민수 입장! (HP 80)
    val p2 = Player("영희", 150)   // 영희 입장! (HP 100)
}
```

### 해석

- `Player("영희", 150)`을 하는 순간 `init`이 실행돼서 hp를 100으로 줄이고 안내를 출력해요.
- 메서드처럼 따로 부를 필요가 없어요. 부를 수도 없어요.
- "처음 값이 이상하면 고쳐 두기", "만들어졌다고 알리기" 같은 일에 써요.

## 8. `private`: 밖에서 함부로 못 바꾸게

4번의 `BankAccount`는 `balance`가 `var`라서 밖에서 이렇게 할 수 있어요.

```kotlin
account.balance = -999999   // 규칙(잔액 부족 검사)을 무시하고 바꿔 버림!
```

프로퍼티 앞에 `private`을 붙이면 **클래스 안에서만** 쓸 수 있어요.

```kotlin
class Wallet {
    private var money = 0

    fun earn(amount: Int) {
        if (amount > 0) {
            money += amount
        }
    }

    fun showMoney() {
        println("지갑: ${money}원")
    }
}

fun main() {
    val wallet = Wallet()
    wallet.earn(3000)
    wallet.earn(-500)      // 규칙에 맞지 않아서 무시돼요
    wallet.showMoney()     // 지갑: 3000원
    // wallet.money = 100  // 에러!
}
```

마지막 줄의 주석을 풀면 이런 에러가 나요.

```
error: cannot access 'var money: Int': it is private in 'Wallet'.
```

> 💡 "바꾸는 방법은 메서드로만 열어 둔다"가 핵심이에요. 그러면 메서드 안의 규칙(`amount > 0`)을 아무도 건너뛸 수 없어요.
> 메서드에도 `private fun`을 붙여서 클래스 안에서만 쓰는 도우미 함수로 만들 수 있어요.

## 9. 변수에는 객체를 "가리키는 표시"가 들어 있어요

```kotlin
val c1 = Counter()
val c2 = c1          // 복사가 아니에요!

c2.increase()
println(c1.count)    // 1  ← c1으로 꺼내도 바뀌어 있어요
```

`val c2 = c1`은 새 `Counter`를 만들지 않아요. **같은 객체**를 가리키는 이름이 하나 더 생길 뿐이에요.

```
c1 ──┐
     ├──▶ [ Counter 객체: count = 1 ]
c2 ──┘
```

진짜 새 객체가 필요하면 `Counter()`처럼 **다시 만들어야** 해요. (23장에서 함수에 `MutableList`를 넘기면 원본이 바뀌던 것도 같은 이유예요.)

### 객체를 그냥 출력하면?

```kotlin
println(Student("민수", 85))   // Student@57829d67 처럼 이상한 글자
```

일반 클래스는 출력하면 `클래스이름@알 수 없는 번호`가 나와요. (번호는 실행할 때마다 달라요.)
지금은 `minsu.name`처럼 프로퍼티를 직접 꺼내서 출력하세요. 다음 29장의 `data class`를 쓰면 내용이 예쁘게 출력돼요.

## 꼭 기억할 것

1. `class 이름(val 프로퍼티: 자료형, ...) { 메서드들 }` — `main` 바깥에, 이름은 대문자로 시작
2. 객체 만들기: `val 객체 = 클래스이름(값, ...)`
3. 프로퍼티와 메서드는 점(`.`)으로: `객체.프로퍼티`, `객체.메서드()`
4. 객체는 서로 독립적이에요.
5. `init { }`은 객체가 만들어질 때 자동으로 한 번 실행돼요.
6. `private`을 붙이면 클래스 안에서만 쓸 수 있어요. 바꾸는 방법은 메서드로만 열어 두세요.
7. `val b = a`는 객체를 복사하지 않아요. 두 변수가 **같은 객체**를 가리켜요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `class student(...)` | 동작은 하지만 클래스 이름은 대문자로 시작하는 게 약속이에요. |
| `class Student(name: String)` 후 `minsu.name` | `val`/`var`이 없으면 프로퍼티로 저장되지 않아 밖에서 못 꺼내요. |
| `minsu.name = "철수"` | `val` 프로퍼티는 못 바꿔요. |
| `Student("민수")` (값 두 개가 필요한데) | 생성자 괄호에 적힌 값을 모두 넘겨야 해요. |
| `minsu.introduce` | 메서드 호출에는 괄호가 필요해요. → `introduce()` |
| `wallet.money` (`private var money`) | `cannot access ... it is private` 에러가 나요. 클래스가 열어 둔 메서드로 쓰세요. |
| `val copy = hero` 로 복사했다고 생각함 | 같은 객체를 가리킬 뿐이에요. `copy`를 바꾸면 `hero`도 바뀌어요. |
| `println(minsu)` 로 내용이 나올 거라 기대 | `Student@57829d67` 같은 글자가 나와요. 프로퍼티를 직접 꺼내서 출력하세요. |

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
        println("${name}이(가) ${damage}의 피해를 입었다! 남은 HP: $hp")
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

### 연습 6. `init`으로 처음 값 고치기

```kotlin
class Item(val name: String, var stock: Int) {
    init {
        if (stock < 0) {
            println("${name}: 재고는 음수가 될 수 없어서 0으로 바꿨어요.")
            stock = 0
        }
    }
}

fun main() {
    val pen = Item("볼펜", 12)
    val note = Item("공책", -3)
    println("${pen.name} ${pen.stock}개, ${note.name} ${note.stock}개")
}
```

실행 결과:

```
공책: 재고는 음수가 될 수 없어서 0으로 바꿨어요.
볼펜 12개, 공책 0개
```

`init` 안에서는 생성자로 받은 `var` 프로퍼티를 바꿀 수 있어요.

### 연습 7. `private` 리스트를 가진 일기장

```kotlin
class Diary {
    private val entries = mutableListOf<String>()

    fun write(text: String) {
        if (text.isBlank()) {
            println("빈 일기는 쓸 수 없어요.")
            return
        }
        entries.add(text)
    }

    fun count(): Int {
        return entries.size
    }

    fun showAll() {
        for (i in entries.indices) {
            println("${i + 1}. ${entries[i]}")
        }
    }
}

fun main() {
    val diary = Diary()
    diary.write("코틀린 28장 공부")
    diary.write("   ")
    diary.write("클래스 연습 문제 풀기")
    println("일기 ${diary.count()}개")
    diary.showAll()
}
```

실행 결과:

```
빈 일기는 쓸 수 없어요.
일기 2개
1. 코틀린 28장 공부
2. 클래스 연습 문제 풀기
```

`entries`가 `private`이라서 밖에서 `diary.entries.clear()` 같은 걸로 일기를 몰래 지울 수 없어요.

### 연습 8. 같은 객체 vs 새 객체

```kotlin
class Character(val name: String, var hp: Int)

fun main() {
    val hero = Character("용사", 100)
    val same = hero
    val clone = Character(hero.name, hero.hp)

    same.hp -= 30
    clone.hp -= 50

    println("hero: ${hero.hp}")    // hero: 70
    println("same: ${same.hp}")    // same: 70
    println("clone: ${clone.hp}")  // clone: 50
}
```

`same`은 `hero`와 **같은 객체**라서 `same`을 바꾸면 `hero`도 바뀌어요.
`clone`은 `Character(...)`로 **새로 만든** 객체라서 따로 움직여요.

> 연습장에서 연습 3의 `Character`를 이미 만들었다면 클래스는 다시 만들지 말고 그대로 쓰세요.
