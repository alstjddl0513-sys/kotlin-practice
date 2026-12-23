// ==========================================================
// Chapter 29. data class, 상속, 인터페이스 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch29_data_class_inheritance/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] data class (main 바깥) -----
// data class User(val name: String, val age: Int)


// ----- [따라 쓰기 2] 상속 (main 바깥) -----
// open class Animal(val name: String) {
//     fun eat() {
//         println("${name}이(가) 밥을 먹어요.")
//     }
//
//     open fun sound() {
//         println("...")
//     }
// }
//
// class Dog(name: String) : Animal(name) {
//     override fun sound() {
//         println("${name}: 멍멍!")
//     }
// }
//
// class Cat(name: String) : Animal(name) {
//     override fun sound() {
//         println("${name}: 야옹~")
//     }
// }


// ----- [따라 쓰기 3] 인터페이스 (main 바깥) -----
// interface Payable {
//     fun pay(amount: Int)
// }
//
// class Card(val company: String) : Payable {
//     override fun pay(amount: Int) {
//         println("$company 카드로 ${amount}원 결제")
//     }
// }
//
// class Cash : Payable {
//     override fun pay(amount: Int) {
//         println("현금 ${amount}원 결제")
//     }
// }
//
// fun checkout(method: Payable, amount: Int) {
//     method.pay(amount)
// }


// ----- [따라 쓰기 7] abstract class (main 바깥) -----
// abstract class Employee(val name: String) {
//     abstract fun salary(): Int
//
//     fun describe() {
//         println("$name 님의 월급: ${salary()}원")
//     }
// }
//
// class FullTime(name: String) : Employee(name) {
//     override fun salary(): Int = 3000000
// }
//
// class PartTime(name: String, val hours: Int) : Employee(name) {
//     override fun salary(): Int = hours * 10000
// }


// ==================== 연습 문제: 클래스 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 4] data class 사용하기 (main 안) -----
    // val a = User("민수", 20)
    // val b = User("민수", 20)
    // println(a)
    // println(a == b)
    // val older = a.copy(age = 21)
    // println(older)


    // ----- [따라 쓰기 5] 상속 사용하기 (main 안) -----
    // val dog = Dog("바둑이")
    // val cat = Cat("나비")
    // dog.eat()
    // dog.sound()
    // cat.sound()
    // val animals: List<Animal> = listOf(Dog("바둑이"), Cat("나비"), Dog("흰둥이"))
    // for (animal in animals) {
    //     animal.sound()
    // }


    // ----- [따라 쓰기 6] 인터페이스 사용하기 (main 안) -----
    // checkout(Card("코틀린"), 15000)
    // checkout(Cash(), 3000)


    // ----- [따라 쓰기 8] 구조 분해 (main 안) -----
    // val (userName, userAge) = User("영희", 22)
    // println("$userName, ${userAge}살")
    // val members = listOf(User("민수", 20), User("철수", 25))
    // for ((n, age) in members) {
    //     println("$n → $age")
    // }


    // ----- [따라 쓰기 9] abstract class 사용하기 (main 안) -----
    // val staff: List<Employee> = listOf(FullTime("민수"), PartTime("영희", 80))
    // for (e in staff) {
    //     e.describe()
    // }


    // ----- [따라 쓰기 10] is 로 진짜 종류 확인하기 (main 안) -----
    // val methods: List<Payable> = listOf(Card("코틀린"), Cash(), Card("자바"))
    // for (m in methods) {
    //     if (m is Card) {
    //         println("카드예요. 카드사: ${m.company}")
    //     } else {
    //         println("카드가 아니에요.")
    //     }
    // }
    // println("카드 수: ${methods.count { it is Card }}")


    // ==================== 연습 문제: 객체 만들고 쓰는 곳 ====================

    // [연습 1] 이름과 가격을 가진 data class Product 를 만들고
    //          출력, copy 로 가격만 바꾼 복사본 만들기, 내용이 같은 객체와 == 비교를 해 보세요.


    // [연습 2] Product 3개를 리스트에 담고, 1000원 이상인 것만 골라 출력한 뒤
    //          가격 합계를 출력해 보세요. 힌트: sumOf { it.price }


    // [연습 3] open class Shape(name) 에 open fun area(): Double 과 describe() 를 만들고,
    //          Circle(radius), Square(side) 가 상속받아 area 를 override 하게 해 보세요.
    //          List<Shape> 에 담아 반복문으로 describe() 를 호출해 보세요.


    // [연습 4] interface Notifier { fun send(message: String) } 를 만들고
    //          EmailNotifier, SmsNotifier 가 각자 다른 형식으로 메시지를 출력하게 해 보세요.


    // [연습 5] data class Score(subject, point) 3개를 리스트에 담고
    //          for ((subject, point) in scores) 로 "국어: 90점" 처럼 출력한 뒤,
    //          maxBy 로 찾은 최고 점수 과목도 구조 분해로 꺼내 출력해 보세요.


    // [연습 6] abstract class Vehicle(name) 에 abstract fun wheels(): Int 와 describe() 를 만들고,
    //          Bike(바퀴 2개), Car(바퀴 4개) 가 상속받게 해 보세요. 바퀴 합계도 출력해요.


    // [연습 7] Dog 3마리, Cat 2마리를 List<Animal> 에 담고
    //          count { it is Dog } 로 종류별 수를 세고, 고양이 이름만 출력해 보세요.


}
