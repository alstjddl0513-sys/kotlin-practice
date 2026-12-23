// ==========================================================
// Chapter 28. 클래스와 객체 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// ※ 클래스는 함수처럼 main 바깥에 만들어요.
//
// [실행 방법]
//   kotlinc chapters/ch28_class/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 프로퍼티와 메서드가 있는 클래스 (main 바깥) -----
// class Student(val name: String, var score: Int) {
//
//     fun introduce() {
//         println("저는 ${name}이고, 점수는 ${score}점이에요.")
//     }
//
//     fun isPassed(): Boolean {
//         return score >= 60
//     }
// }


// ----- [따라 쓰기 2] 프로퍼티를 바꾸는 메서드 (main 바깥) -----
// class BankAccount(val owner: String, var balance: Int) {
//
//     fun deposit(amount: Int) {
//         balance += amount
//         println("${amount}원 입금 → 잔액 ${balance}원")
//     }
//
//     fun withdraw(amount: Int) {
//         if (amount > balance) {
//             println("잔액이 부족해요!")
//             return
//         }
//         balance -= amount
//         println("${amount}원 출금 → 잔액 ${balance}원")
//     }
// }


// ----- [따라 쓰기 3] 생성자 값이 없는 클래스 (main 바깥) -----
// class Counter {
//     var count = 0
//
//     fun increase() {
//         count++
//     }
// }


// ----- [따라 쓰기 8] init 블록 (main 바깥) -----
// class Player(val name: String, var hp: Int) {
//     init {
//         if (hp > 100) {
//             hp = 100
//         }
//         println("${name} 입장! (HP $hp)")
//     }
// }


// ----- [따라 쓰기 9] private 프로퍼티 (main 바깥) -----
// class Wallet {
//     private var money = 0
//
//     fun earn(amount: Int) {
//         if (amount > 0) {
//             money += amount
//         }
//     }
//
//     fun showMoney() {
//         println("지갑: ${money}원")
//     }
// }


// ==================== 연습 문제: 클래스 만드는 곳 ====================
// 따라 쓰기에서 만든 클래스와 이름이 겹치지 않게 주의하세요!



fun main() {

    // ----- [따라 쓰기 4] 객체 만들고 쓰기 (main 안) -----
    // val minsu = Student("민수", 85)
    // val younghee = Student("영희", 92)
    // println(minsu.name)
    // println(younghee.score)
    // minsu.score = 90
    // println(minsu.score)
    // minsu.introduce()
    // println(minsu.isPassed())


    // ----- [따라 쓰기 5] 은행 계좌 (main 안) -----
    // val account = BankAccount("민수", 10000)
    // account.deposit(5000)
    // account.withdraw(20000)
    // account.withdraw(3000)


    // ----- [따라 쓰기 6] 카운터 (main 안) -----
    // val counter = Counter()
    // counter.increase()
    // counter.increase()
    // println(counter.count)


    // ----- [따라 쓰기 7] 객체를 리스트에 담기 (main 안) -----
    // val students = listOf(
    //     Student("민수", 85),
    //     Student("영희", 92),
    //     Student("철수", 58)
    // )
    // for (s in students) {
    //     s.introduce()
    // }
    // val passed = students.filter { it.isPassed() }
    // println("합격자 수: ${passed.size}")


    // ----- [따라 쓰기 10] init, private, 같은 객체 가리키기 (main 안) -----
    // val p1 = Player("민수", 80)
    // val p2 = Player("영희", 150)
    // println(p2.hp)
    //
    // val wallet = Wallet()
    // wallet.earn(3000)
    // wallet.earn(-500)
    // wallet.showMoney()
    //
    // val c1 = Counter()
    // val c2 = c1
    // c2.increase()
    // println(c1.count)


    // ==================== 연습 문제: 객체 만들고 쓰는 곳 ====================

    // [연습 1] 제목, 저자, 쪽수를 가진 Book 클래스를 만들고
    //          책 하나를 만들어 "어린 왕자 - 생텍쥐페리 (120쪽)" 처럼 출력해 보세요.


    // [연습 2] 가로, 세로를 가진 Rectangle 클래스에 넓이(area)와 둘레(perimeter)를 돌려주는
    //          메서드를 만들어 보세요. Rectangle(4, 6) → 넓이 24, 둘레 20


    // [연습 3] 이름과 hp 를 가진 Character 클래스를 만드세요.
    //          takeDamage(damage): hp 를 줄이고(0 아래로는 안 내려가게) 남은 hp 출력
    //          isAlive(): hp 가 0보다 크면 true


    // [연습 4] (도전) 따라 쓰기 2의 BankAccount 에 transfer(to: BankAccount, amount: Int) 메서드를 추가해서
    //          다른 계좌로 돈을 보내 보세요. 잔액이 부족하면 보내지 않아요.
    //          힌트: withdraw 가 성공했는지 Boolean 으로 돌려주게 바꾸면 편해요.


    // [연습 5] (도전) 학생 4명을 리스트에 담고 평균 점수, 합격자 이름 목록, 1등 이름을 출력해 보세요.
    //          힌트: map { it.score }.average(), filter, maxBy { it.score }


    // [연습 6] 이름과 재고(stock)를 가진 Item 클래스를 만들고, init 블록에서
    //          재고가 음수면 안내를 출력하고 0으로 바꿔 보세요. Item("공책", -3) → 공책 0개


    // [연습 7] private val entries = mutableListOf<String>() 를 가진 Diary 클래스를 만드세요.
    //          write(text): 빈 글이면 거절, 아니면 추가 / count(): 일기 개수 / showAll(): 번호 붙여 출력


    // [연습 8] Character("용사", 100) 을 만들고 val same = hero, val clone = Character(hero.name, hero.hp) 를 만드세요.
    //          same.hp 를 30, clone.hp 를 50 줄인 뒤 세 변수의 hp 를 출력하고, 왜 그런 결과가 나왔는지 설명해 보세요.


}
