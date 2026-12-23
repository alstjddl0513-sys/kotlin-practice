// ==========================================================
// Chapter 06. 문자열 다루기 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch06_strings/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {

    // ----- [따라 쓰기 1] 문자열 이어 붙이기 -----
    // val first = "코틀"
    // val second = "린"
    // println(first + second)
    // println("1" + "2")
    // println(1 + 2)


    // ----- [따라 쓰기 2] 문자열 템플릿 -----
    // val name = "민수"
    // val age = 20
    // println("내 이름은 $name 이고, 나이는 $age 살이야.")
    // println("${name}이고, ${age}살이야.")


    // ----- [따라 쓰기 3] 템플릿 안에서 계산하기 -----
    // val a = 3
    // val b = 5
    // println("$a + $b = ${a + b}")


    // ----- [따라 쓰기 4] 문자열 기능 -----
    // val word = "Kotlin"
    // println(word.length)
    // println(word.uppercase())
    // println(word.lowercase())
    // println(word[0])
    // println(word[1])


    // ----- [따라 쓰기 5] 찾기·바꾸기·자르기 -----
    // val text = "Hello Kotlin"
    // println(text.contains("Kot"))
    // println(text.startsWith("He"))
    // println(text.replace("Kotlin", "World"))
    // println(text.substring(0, 5))
    // println(text.substring(6))
    // println(text.reversed())
    // println("ab".repeat(3))


    // ----- [따라 쓰기 6] 문자열은 바뀌지 않아요 -----
    // val lower = "kotlin"
    // lower.uppercase()
    // println(lower)
    // val upper = lower.uppercase()
    // println(upper)
    // println("가격: \$5")


    // ==================== 연습 문제 ====================

    // [연습 1] name, age, hobby 변수를 만들고, 문자열 템플릿으로 아래처럼 출력해 보세요.
    //          안녕하세요. 저는 김코틀입니다. 20살이고, 취미는 게임이에요.


    // [연습 2] price = 1200, count = 3 을 만들고 아래처럼 출력해 보세요. (곱셈은 ${ } 안에서!)
    //          1200원짜리 3개는 3600원입니다.


    // [연습 3] val word = "Hello Kotlin" 을 만들고 아래를 각각 출력해 보세요.
    //          글자 수 / 모두 대문자 / 첫 글자 / K 글자 (몇 번일까요?)


    // [연습 4] (도전) word 의 마지막 글자를 출력해 보세요.
    //          힌트: 마지막 번호는 word.length - 1 이에요.


    // [연습 5] val phone = "010-1234-5678" 에서
    //          - 를 모두 지운 결과 / 앞 세 자리 "010" / 끝 네 자리 "5678" 을 각각 출력해 보세요.


    // [연습 6] "=".repeat(20) 으로 줄을 만들어서, 제목 "오늘의 할 일" 위아래에 출력해 보세요.


    // [연습 7] val email = "minsu@test.com" 이
    //          "@"를 포함하는지 / ".com"으로 끝나는지 / "@"로 시작하는지 출력해 보세요.


    // [연습 8] val word = "apple" 을 만들고 word.uppercase() 만 한 줄 쓴 다음 word 를 출력해 보세요.
    //          왜 대문자가 아닐까요? 대문자로 출력되도록 고쳐 보세요.


}
