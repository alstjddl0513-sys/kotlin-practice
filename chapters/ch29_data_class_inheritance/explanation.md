# Chapter 29. `data class`, 상속, 인터페이스

## 이번 장에서 배울 것

- 데이터를 담는 데 편한 **`data class`**
- 부모 클래스의 기능을 물려받는 **상속** (`open`, `override`)
- "이 기능은 꼭 있어야 해"라는 약속, **인터페이스**
- `data class`의 값을 한 번에 꺼내는 **구조 분해** `val (a, b) = 객체`
- 직접 만들 수 없고 자식에게 "이건 꼭 채워"라고 시키는 **`abstract class`**
- 부모 자료형에 담긴 객체의 진짜 종류를 확인하는 **`is`**

## 1. `data class`

28장의 일반 클래스로 만든 객체를 출력하면 이상한 글자가 나와요.

```kotlin
class Point(val x: Int, val y: Int)

println(Point(1, 2))   // Point@6d06d69c   ← 내용이 안 보여요
```

`class` 앞에 `data`만 붙이면 달라져요.

```kotlin
data class Point(val x: Int, val y: Int)

println(Point(1, 2))   // Point(x=1, y=2)   ← 내용이 보여요!
```

### `data class`가 해 주는 일

```kotlin
data class User(val name: String, val age: Int)

fun main() {
    val a = User("민수", 20)
    val b = User("민수", 20)

    println(a)              // User(name=민수, age=20)   ① 보기 좋은 출력
    println(a == b)         // true                      ② 내용이 같으면 같다고 판단

    val older = a.copy(age = 21)                         // ③ 일부만 바꾼 복사본
    println(older)          // User(name=민수, age=21)
}
```

| 기능 | 일반 `class` | `data class` |
| --- | --- | --- |
| `println(객체)` | `User@1b6d3586` | `User(name=민수, age=20)` |
| 내용이 같은 두 객체를 `==` | `false` (다른 객체니까) | `true` (내용이 같으니까) |
| `copy()` | 없음 | 일부만 바꾼 복사본 만들기 |

> 💡 회원 정보, 상품 정보처럼 **데이터를 담는 게 주된 목적**인 클래스는 `data class`로 만드세요.
> `data class`는 생성자 괄호에 프로퍼티(`val`/`var`)가 최소 하나는 있어야 해요.

## 2. 상속: 부모의 기능 물려받기

강아지와 고양이는 둘 다 **동물**이에요. 둘 다 이름이 있고, 밥을 먹어요.
공통된 부분을 **부모 클래스**에 한 번만 쓰고, 자식 클래스가 **물려받게** 할 수 있어요.

```kotlin
open class Animal(val name: String) {
    fun eat() {
        println("${name}이(가) 밥을 먹어요.")
    }

    open fun sound() {
        println("...")
    }
}

class Dog(name: String) : Animal(name) {
    override fun sound() {
        println("${name}: 멍멍!")
    }
}

class Cat(name: String) : Animal(name) {
    override fun sound() {
        println("${name}: 야옹~")
    }
}

fun main() {
    val dog = Dog("바둑이")
    val cat = Cat("나비")

    dog.eat()      // 바둑이이(가) 밥을 먹어요.   ← 부모에게 물려받은 기능
    dog.sound()    // 바둑이: 멍멍!             ← 자기 방식으로 바꾼 기능
    cat.sound()    // 나비: 야옹~
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `open class Animal` | 코틀린 클래스는 기본적으로 물려줄 수 없어요. `open`을 붙여야 **상속을 허락**해요. |
| `open fun sound()` | 이 메서드는 자식이 **바꿔도 된다**고 허락해요. |
| `class Dog(name: String) : Animal(name)` | `:` 뒤의 `Animal`을 부모로 삼아요. 받은 `name`을 부모에게 넘겨줘요. |
| `override fun sound()` | 부모의 `sound`를 **내 방식으로 바꿔 써요**. (재정의) |

- `Dog`에는 `eat()`을 안 썼는데도 쓸 수 있어요. 부모에게 **물려받았으니까요.**
- `sound()`는 `Dog`와 `Cat`이 각자 다르게 바꿨어요.

### 부모 자료형으로 함께 다루기

```kotlin
val animals: List<Animal> = listOf(Dog("바둑이"), Cat("나비"), Dog("흰둥이"))
for (animal in animals) {
    animal.sound()
}
```

실행 결과:

```
바둑이: 멍멍!
나비: 야옹~
흰둥이: 멍멍!
```

`Dog`도 `Cat`도 `Animal`이니까 `List<Animal>`에 함께 담을 수 있어요.
그리고 `sound()`를 부르면 **각자 자기 방식대로** 소리를 내요.

## 3. 인터페이스: 기능의 약속

인터페이스는 "**이런 기능이 있어야 한다**"는 약속(목록)이에요. 내용은 각 클래스가 직접 채워요.

```kotlin
interface Payable {
    fun pay(amount: Int)
}

class Card(val company: String) : Payable {
    override fun pay(amount: Int) {
        println("$company 카드로 ${amount}원 결제")
    }
}

class Cash : Payable {
    override fun pay(amount: Int) {
        println("현금 ${amount}원 결제")
    }
}

fun checkout(method: Payable, amount: Int) {
    method.pay(amount)
}

fun main() {
    checkout(Card("코틀린"), 15000)   // 코틀린 카드로 15000원 결제
    checkout(Cash(), 3000)            // 현금 3000원 결제
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `interface Payable { fun pay(amount: Int) }` | "결제할 수 있는 것은 `pay` 기능이 꼭 있어야 한다"는 약속이에요. 중괄호 내용은 없어요. |
| `class Card(...) : Payable` | `Card`는 이 약속을 지키겠다고 선언해요. |
| `override fun pay(...)` | 약속한 기능의 내용을 직접 채워요. 안 채우면 에러가 나요. |
| `fun checkout(method: Payable, ...)` | 카드든 현금이든 **`Payable`이기만 하면** 받을 수 있어요. |

나중에 "포인트 결제"가 생겨도 `Payable`만 지키면 `checkout`은 고칠 필요가 없어요.

### 상속 vs 인터페이스

| | 상속 (`open class`) | 인터페이스 (`interface`) |
| --- | --- | --- |
| 관계 | "~는 ~**이다**" (강아지는 동물이다) | "~는 ~**할 수 있다**" (카드는 결제할 수 있다) |
| 물려주는 것 | 프로퍼티 + 완성된 기능 | 기능의 **약속** |
| 몇 개까지? | 부모는 **하나만** | **여러 개** 가능 (`: A, B`) |

## 4. 구조 분해: 값을 한 번에 꺼내기

`data class`는 프로퍼티를 **여러 변수에 한 번에** 나눠 담을 수 있어요.

```kotlin
data class User(val name: String, val age: Int)

fun main() {
    val (userName, userAge) = User("영희", 22)
    println("$userName, ${userAge}살")   // 영희, 22살

    val members = listOf(User("민수", 20), User("철수", 25))
    for ((n, age) in members) {
        println("$n → $age")
    }
}
```

실행 결과:

```
영희, 22살
민수 → 20
철수 → 25
```

### 해석

- `val (userName, userAge) = 객체` → 괄호 안 **순서대로** 프로퍼티가 들어가요. (`name` → `userName`, `age` → `userAge`)
- 이름이 아니라 **순서**로 짝지어져요. `val (userAge, userName)`이라고 쓰면 이름과 나이가 뒤바뀌어 들어가요!
- `for ((n, age) in members)`처럼 반복문에서도 쓸 수 있어요. 24장의 `for ((key, value) in map)`도 같은 원리예요.
- 일반 `class`는 구조 분해가 안 돼요. `data class`만 돼요.

## 5. `abstract class`: 꼭 채워야 하는 부모

2번의 `Animal`은 `open fun sound()`에 `"..."`라는 내용이 있었어요. 그런데 "동물"이라는 막연한 것이 내는 소리는 사실 정할 수가 없죠.
이럴 때 **내용 없이 이름만 정해 두고**, 자식이 반드시 채우게 할 수 있어요.

```kotlin
abstract class Employee(val name: String) {
    abstract fun salary(): Int          // 내용 없음! 자식이 꼭 채워야 해요

    fun describe() {
        println("$name 님의 월급: ${salary()}원")
    }
}

class FullTime(name: String) : Employee(name) {
    override fun salary(): Int = 3000000
}

class PartTime(name: String, val hours: Int) : Employee(name) {
    override fun salary(): Int = hours * 10000
}

fun main() {
    val staff: List<Employee> = listOf(FullTime("민수"), PartTime("영희", 80))
    for (e in staff) {
        e.describe()
    }
}
```

실행 결과:

```
민수 님의 월급: 3000000원
영희 님의 월급: 800000원
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `abstract class` | "미완성 설계도"예요. `open`을 안 써도 상속할 수 있어요. |
| `abstract fun salary(): Int` | 이름과 반환 자료형만 있고 중괄호(내용)가 없어요. 자식이 `override`로 **꼭** 채워야 해요. |
| `fun describe()` | 완성된 메서드도 함께 둘 수 있어요. 그 안에서 아직 내용 없는 `salary()`를 불러도 돼요. 실제로는 자식이 채운 내용이 실행되니까요. |

미완성이라서 `abstract class`는 **직접 만들 수 없어요.**

```kotlin
val e = Employee("민수")   // 에러!
```

```
error: cannot create an instance of an abstract class.
```

> 💡 인터페이스와 비슷하지만, `abstract class`는 `name` 같은 **프로퍼티와 완성된 메서드**를 함께 물려줄 수 있어요.

## 6. `is`: 진짜 종류 확인하기

`List<Payable>`에 담긴 것은 코틀린 입장에서 그냥 `Payable`이에요. 그래서 `Card`에만 있는 `company`를 바로 꺼낼 수 없어요.
`is`로 **진짜 종류**를 확인하면, 그 `if` 안에서는 그 종류로 쓸 수 있어요.

```kotlin
val methods: List<Payable> = listOf(Card("코틀린"), Cash(), Card("자바"))

for (m in methods) {
    if (m is Card) {
        println("카드예요. 카드사: ${m.company}")   // if 안에서는 m을 Card로 쓸 수 있어요
    } else {
        println("카드가 아니에요.")
    }
}
println("카드 수: ${methods.count { it is Card }}")
```

실행 결과:

```
카드예요. 카드사: 코틀린
카드가 아니에요.
카드예요. 카드사: 자바
카드 수: 2
```

### 해석

- `m is Card` → `m`이 진짜로 `Card`면 `true`예요.
- 검사에 통과한 `if` 안에서는 코틀린이 `m`을 **자동으로 `Card`로 바꿔서** 봐 줘요. 이걸 **스마트 캐스트**라고 해요. (25장에서 `if (name != null)` 안에서 `name`을 그냥 쓸 수 있던 것과 같은 원리예요.)
- `if` 밖에서 `m.company`를 쓰면 에러예요. `Payable`에는 `company`가 없으니까요.
- 반대는 `!is` (`m !is Card` → 카드가 아니면 `true`)

## 꼭 기억할 것

1. 데이터를 담는 클래스는 `data class` — 출력, 비교, `copy()`가 편해요.
2. 상속: 부모는 `open class`, 자식은 `class 자식(...) : 부모(...)`
3. 바꿀 메서드는 부모에 `open fun`, 자식에 `override fun`
4. 인터페이스: `interface 이름 { fun 기능() }`, 클래스는 `: 이름`을 붙이고 `override`로 채워요.
5. 구조 분해 `val (a, b) = 데이터객체` — 이름이 아니라 **순서**로 들어가요.
6. `abstract class`는 직접 못 만들고, `abstract fun`은 자식이 꼭 `override`해야 해요.
7. `if (x is 종류) { }` 안에서는 `x`를 그 종류로 쓸 수 있어요. (스마트 캐스트)

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `class Animal` 을 상속 | `open`이 없으면 상속할 수 없어요. → `open class Animal` |
| `class Dog : Animal` | 부모 생성자를 호출해야 해요. → `: Animal(name)` |
| 자식에서 `fun sound()` | 부모 것을 바꾸려면 `override`를 붙여야 해요. |
| 부모에 `open` 없이 `override` | 부모 메서드에 `open fun`이 있어야 바꿀 수 있어요. |
| 인터페이스 기능을 `override` 안 함 | 약속한 기능은 꼭 채워야 해요. |
| `data class Empty()` | `data class`는 프로퍼티가 최소 하나 필요해요. |
| `val (age, name) = User("민수", 20)` | 순서대로 들어가서 `age`에 "민수"가 들어가요. 프로퍼티 순서대로 이름을 지으세요. |
| `Employee("민수")` (abstract class) | `cannot create an instance of an abstract class.` 자식 클래스로 만드세요. |
| `abstract fun salary(): Int { return 0 }` | `abstract fun`에는 내용(중괄호)을 쓰지 않아요. |
| `if` 밖에서 `m.company` | `is Card` 검사를 통과한 `if` 안에서만 `Card`로 쓸 수 있어요. |

## 연습 문제 정답

### 연습 1. 상품 `data class`

```kotlin
data class Product(val name: String, val price: Int)

fun main() {
    val apple = Product("사과", 3000)
    println(apple)                               // Product(name=사과, price=3000)

    val sale = apple.copy(price = 2000)
    println(sale)                                // Product(name=사과, price=2000)

    println(apple == Product("사과", 3000))      // true
}
```

### 연습 2. `data class` 리스트 다루기

```kotlin
data class Product(val name: String, val price: Int)

fun main() {
    val products = listOf(
        Product("연필", 500),
        Product("공책", 2000),
        Product("가방", 35000)
    )
    println(products.filter { it.price >= 1000 })
    println("합계: ${products.sumOf { it.price }}원")   // 합계: 37500원
}
```

`sumOf { it.price }`는 각 객체의 `price`를 꺼내서 더해 줘요.

### 연습 3. 도형 상속

```kotlin
open class Shape(val name: String) {
    open fun area(): Double {
        return 0.0
    }

    fun describe() {
        println("$name 의 넓이: ${area()}")
    }
}

class Circle(val radius: Double) : Shape("원") {
    override fun area(): Double {
        return radius * radius * 3.14
    }
}

class Square(val side: Double) : Shape("정사각형") {
    override fun area(): Double {
        return side * side
    }
}

fun main() {
    val shapes: List<Shape> = listOf(Circle(2.0), Square(3.0))
    for (shape in shapes) {
        shape.describe()
    }
}
```

실행 결과:

```
원 의 넓이: 12.56
정사각형 의 넓이: 9.0
```

`describe()`는 부모에만 있지만, 그 안에서 부르는 `area()`는 **각 자식이 바꾼 버전**으로 실행돼요.

### 연습 4. 인터페이스로 알림 보내기

```kotlin
interface Notifier {
    fun send(message: String)
}

class EmailNotifier(val address: String) : Notifier {
    override fun send(message: String) {
        println("[이메일 → $address] $message")
    }
}

class SmsNotifier(val phone: String) : Notifier {
    override fun send(message: String) {
        println("[문자 → $phone] $message")
    }
}

fun main() {
    val notifiers: List<Notifier> = listOf(
        EmailNotifier("me@example.com"),
        SmsNotifier("010-0000-0000")
    )
    for (n in notifiers) {
        n.send("주문이 완료되었습니다.")
    }
}
```

### 연습 5. 구조 분해로 성적표 출력하기

```kotlin
data class Score(val subject: String, val point: Int)

fun main() {
    val scores = listOf(Score("국어", 90), Score("수학", 75), Score("영어", 88))

    for ((subject, point) in scores) {
        println("$subject: ${point}점")
    }

    val (bestSubject, bestPoint) = scores.maxBy { it.point }
    println("가장 잘한 과목: $bestSubject (${bestPoint}점)")
}
```

실행 결과:

```
국어: 90점
수학: 75점
영어: 88점
가장 잘한 과목: 국어 (90점)
```

`maxBy`가 돌려준 `Score` 객체도 바로 구조 분해할 수 있어요.

### 연습 6. `abstract class`로 탈것 만들기

```kotlin
abstract class Vehicle(val name: String) {
    abstract fun wheels(): Int

    fun describe() {
        println("${name}의 바퀴는 ${wheels()}개예요.")
    }
}

class Bike(name: String) : Vehicle(name) {
    override fun wheels(): Int = 2
}

class Car(name: String) : Vehicle(name) {
    override fun wheels(): Int = 4
}

fun main() {
    val vehicles: List<Vehicle> = listOf(Bike("자전거"), Car("자동차"))
    for (v in vehicles) {
        v.describe()
    }
    println("바퀴 합계: ${vehicles.sumOf { it.wheels() }}개")
}
```

실행 결과:

```
자전거의 바퀴는 2개예요.
자동차의 바퀴는 4개예요.
바퀴 합계: 6개
```

### 연습 7. `is`로 종류별로 세기

```kotlin
open class Animal(val name: String)
class Dog(name: String) : Animal(name)
class Cat(name: String) : Animal(name)

fun main() {
    val animals: List<Animal> = listOf(Dog("바둑이"), Cat("나비"), Dog("흰둥이"), Cat("치즈"), Dog("뽀삐"))

    println("강아지: ${animals.count { it is Dog }}마리")
    println("고양이: ${animals.count { it is Cat }}마리")

    for (a in animals) {
        if (a is Cat) {
            println("고양이 이름: ${a.name}")
        }
    }
}
```

실행 결과:

```
강아지: 3마리
고양이: 2마리
고양이 이름: 나비
고양이 이름: 치즈
```

> 연습장에서는 따라 쓰기 2에서 이미 `Animal`, `Dog`, `Cat`을 만들었으니 클래스는 다시 만들지 말고 `main` 안의 코드만 쓰세요.
