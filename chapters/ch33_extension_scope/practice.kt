// ==========================================================
// Chapter 33. 확장 함수와 스코프 함수 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch33_extension_scope/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 확장 함수 (main 바깥) -----
// fun String.shout() = uppercase() + "!"
// fun Int.isEven() = this % 2 == 0
// fun Int.toWon() = "${this}원"


// ----- [따라 쓰기 2] apply 연습용 클래스 (main 바깥) -----
// class Profile {
//     var name = ""
//     var age = 0
//     var city = ""
// }


// ----- [따라 쓰기 7] 확장 프로퍼티 (main 바깥) -----
// val String.lastChar: Char
//     get() = this[length - 1]
//
// val Int.isPositive: Boolean
//     get() = this > 0


// ----- [따라 쓰기 8] ?.let 과 ?: 를 함께 쓰는 함수 (main 바깥) -----
// fun greet(name: String?): String {
//     return name?.let { "안녕하세요, ${it}님!" } ?: "안녕하세요, 손님!"
// }


// ==================== 연습 문제: 함수·클래스 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 3] 확장 함수 사용하기 (main 안) -----
    // println("hello".shout())
    // println(7.isEven())
    // println(3000.toWon())


    // ----- [따라 쓰기 4] ?.let (main 안) -----
    // val nickname: String? = "민수"
    // nickname?.let {
    //     println("이름: $it")
    //     println("글자 수: ${it.length}")
    // }
    // "42".toIntOrNull()?.let { number ->
    //     println("두 배: ${number * 2}")
    // }


    // ----- [따라 쓰기 5] apply (main 안) -----
    // val profile = Profile().apply {
    //     name = "민수"
    //     age = 20
    //     city = "서울"
    // }
    // println("${profile.name}, ${profile.age}살, ${profile.city}")


    // ----- [따라 쓰기 6] also 와 run (main 안) -----
    // val numbers = mutableListOf(1, 2, 3)
    //     .also { println("처음 리스트: $it") }
    // numbers.add(4)
    // println(numbers)
    // val message = Profile().run {
    //     name = "영희"
    //     age = 22
    //     "$name 님은 ${age}살"
    // }
    // println(message)


    // ----- [따라 쓰기 9] 확장 프로퍼티, takeIf, ?.let ?: (main 안) -----
    // println("코틀린".lastChar)
    // println((-5).isPositive)
    //
    // val age = "25".toIntOrNull()?.takeIf { it in 1..120 }
    // println(age)
    // val wrong = "300".toIntOrNull()?.takeIf { it in 1..120 }
    // println(wrong)
    //
    // println(greet("민수"))
    // println(greet(null))
    // val input = "abc"
    // val message2 = input.toIntOrNull()?.let { "입력한 숫자: $it" } ?: "숫자가 아니에요"
    // println(message2)


    // ==================== 연습 문제: 호출하는 곳 ====================

    // [연습 1] 확장 함수 세 개를 만들어 보세요.
    //          Int.square(): 제곱 / String.firstChar(): 첫 글자 / Int.isAdult(): 19 이상이면 true


    // [연습 2] List<Int> 의 평균을 돌려주는 확장 함수 average2() 를 만들어 보세요.
    //          빈 리스트면 0.0 을 돌려줘요.


    // [연습 3] listOf("10", "abc", "25") 를 돌면서 숫자로 바뀌는 것만
    //          ?.let 으로 "10 → 100" 처럼 10배 해서 출력해 보세요.


    // [연습 4] size, cheese, toppings(MutableList) 를 가진 Pizza 클래스를 만들고
    //          apply 로 L 사이즈, 치즈 추가, 토핑 두 개를 설정한 피자를 만들어 출력해 보세요.


    // [연습 5] listOf(5, 12, 8, 20) 에서 6보다 큰 값만 골라 → also 로 중간 결과 출력 → 2배로 바꾸기
    //          를 체이닝으로 써 보세요.


    // [연습 6] listOf("15", "-3", "abc", "40", "200") 을 돌면서 toIntOrNull()?.takeIf { it in 1..120 } 으로
    //          올바른 나이만 "'15' → 15살 등록", 나머지는 "'-3' → 올바른 나이가 아니에요" 처럼 출력해 보세요.


    // [연습 7] 확장 프로퍼티 두 개를 만들어 보세요.
    //          String.isPalindrome: 거꾸로 해도 같으면 true ("토마토") / Int.isAdultAge: 19 이상이면 true
    //          힌트: 문자열 뒤집기는 reversed()


    // [연습 8] 따라 쓰기 8의 greet 를 고쳐서, 공백뿐인 이름("  ")도 "안녕하세요, 손님!" 이 나오게 해 보세요.
    //          힌트: name?.takeIf { it.isNotBlank() }?.let { ... } ?: ...


}
