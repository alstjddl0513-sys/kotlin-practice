// ==========================================================
// Chapter 34. object 와 companion object — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch34_object_companion/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] object (main 바깥) -----
// object AppSettings {
//     var darkMode = false
//     var fontSize = 14
//
//     fun printSettings() {
//         println("다크 모드: $darkMode, 글자 크기: $fontSize")
//     }
// }


// ----- [따라 쓰기 2] const val (main 바깥) -----
// object Config {
//     const val APP_NAME = "코틀린 연습장"
//     const val MAX_LOGIN_TRY = 5
// }


// ----- [따라 쓰기 3] companion object (main 바깥) -----
// class Student(val name: String) {
//     companion object {
//         const val MAX_COUNT = 30
//         var createdCount = 0
//
//         fun create(name: String): Student {
//             createdCount++
//             return Student(name)
//         }
//     }
// }


// ----- [따라 쓰기 7] 여러 함수가 함께 쓰는 object (main 바깥) -----
// object UserSession {
//     var userName = ""
//     var loginCount = 0
// }
//
// fun login(name: String) {
//     UserSession.userName = name
//     UserSession.loginCount++
// }
//
// fun showWelcome() {
//     println("${UserSession.userName}님 환영해요! (로그인 ${UserSession.loginCount}번째)")
// }


// ----- [따라 쓰기 8] 클래스 안에서 companion 상수 쓰기 (main 바깥) -----
// class Hero(val name: String) {
//     var level = 1
//
//     fun levelUp() {
//         if (level >= MAX_LEVEL) {
//             println("$name 은(는) 이미 최고 레벨($MAX_LEVEL)이에요!")
//             return
//         }
//         level++
//         println("$name 레벨 업! → $level")
//     }
//
//     companion object {
//         const val MAX_LEVEL = 3
//     }
// }


// ----- [따라 쓰기 9] private constructor (main 바깥) -----
// class Ticket private constructor(val seat: Int) {
//     companion object {
//         private var nextSeat = 1
//
//         fun issue(): Ticket {
//             val ticket = Ticket(nextSeat)
//             nextSeat++
//             return ticket
//         }
//     }
// }


// ==================== 연습 문제: 클래스·object 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 4] object 사용하기 (main 안) -----
    // AppSettings.darkMode = true
    // AppSettings.fontSize = 18
    // AppSettings.printSettings()


    // ----- [따라 쓰기 5] 상수 사용하기 (main 안) -----
    // println(Config.APP_NAME)
    // println("로그인은 ${Config.MAX_LOGIN_TRY}번까지 시도할 수 있어요.")


    // ----- [따라 쓰기 6] companion object 사용하기 (main 안) -----
    // println("최대 정원: ${Student.MAX_COUNT}명")
    // val a = Student.create("민수")
    // val b = Student.create("영희")
    // println("${a.name}, ${b.name}")
    // println("만들어진 학생 수: ${Student.createdCount}")


    // ----- [따라 쓰기 10] 함께 쓰는 object, companion 상수, private constructor (main 안) -----
    // login("민수")
    // showWelcome()
    // login("영희")
    // showWelcome()
    //
    // val hero = Hero("용사")
    // hero.levelUp()
    // hero.levelUp()
    // hero.levelUp()
    // println("최고 레벨: ${Hero.MAX_LEVEL}")
    //
    // val t1 = Ticket.issue()
    // val t2 = Ticket.issue()
    // println("${t1.seat}번 좌석, ${t2.seat}번 좌석")


    // ==================== 연습 문제: 호출하는 곳 ====================

    // [연습 1] score 와 addPoint(point), reset() 을 가진 object ScoreBoard 를 만들고 사용해 보세요.


    // [연습 2] MAX_HP, START_GOLD, GAME_TITLE 상수를 가진 object GameRule 을 만들고 출력해 보세요.


    // [연습 3] (도전) 메뉴 이름을 가진 Order 클래스를 만들고, companion object 의 totalOrders 로
    //          주문이 몇 개 만들어졌는지 세어 보세요. 각 주문은 자기가 몇 번째 주문인지(number) 알아야 해요.
    //          힌트: init { } 블록은 객체가 만들어질 때 자동으로 실행돼요.


    // [연습 4] (도전) 섭씨(celsius)를 가진 Temperature 클래스를 만들고, companion object 에
    //          화씨로 객체를 만드는 fromFahrenheit(f) 함수와 ABSOLUTE_ZERO 상수를 넣어 보세요.
    //          섭씨 = (화씨 - 32) / 1.8


    // [연습 5] items(MutableList), add(item), show() 를 가진 object Cart 를 만드세요.
    //          shopAtBakery() 에서 두 개, shopAtMart() 에서 하나를 담은 뒤
    //          main 에서 Cart.show() 로 세 개가 모두 담겼는지 확인해 보세요.


    // [연습 6] companion object 에 const val MIN_LENGTH = 8 을 가진 Password(text) 클래스를 만들고,
    //          길이가 MIN_LENGTH 이상이면 true 인 isValid() 로 "1234", "kotlin2024", "abcdefg" 를 검사해 보세요.


    // [연습 7] (도전) 생성자가 private 인 Email(address) 클래스를 만들고,
    //          companion object 의 of(text): Email? 이 "@" 가 없으면 null, 있으면 Email 을 돌려주게 해 보세요.
    //          println(email?.address ?: "이메일 형식이 아니에요") 로 출력해요.


}
