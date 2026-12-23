// ==========================================================
// Chapter 25. null 안전성 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch25_null_safety/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 올바른 숫자를 입력할 때까지 묻는 함수 (main 바깥) -----
// fun readInt(message: String): Int {
//     while (true) {
//         print(message)
//         val number = readln().toIntOrNull()
//         if (number != null) {
//             return number
//         }
//         println("숫자를 입력해 주세요!")
//     }
// }


// ----- [따라 쓰기 6] null 을 돌려주는 함수 (main 바깥) -----
// fun safeDivide(a: Int, b: Int): Int? {
//     if (b == 0) {
//         return null
//     }
//     return a / b
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 2] null 을 넣을 수 있는 자료형 -----
    // val name: String? = null
    // val city: String? = "서울"
    // println(name)
    // println(city)


    // ----- [따라 쓰기 3] if 로 확인하기 -----
    // if (city != null) {
    //     println(city.length)
    // } else {
    //     println("도시가 없어요.")
    // }


    // ----- [따라 쓰기 4] ?. 와 ?: -----
    // println(name?.length)
    // println(city?.length)
    // println(name?.length ?: 0)
    // println(name ?: "손님")


    // ----- [따라 쓰기 5] toIntOrNull -----
    // println("25".toIntOrNull())
    // println("abc".toIntOrNull())
    // val age = readInt("나이: ")
    // println("내년에는 ${age + 1}살")


    // ----- [따라 쓰기 7] null 을 돌려주는 함수 호출하기 -----
    // println(safeDivide(10, 2) ?: "나눌 수 없어요")
    // println(safeDivide(10, 0) ?: "나눌 수 없어요")


    // ----- [따라 쓰기 8] ?: continue -----
    // val inputs = listOf("10", "abc", "25", "", "7")
    // var sum = 0
    // for (text in inputs) {
    //     val number = text.toIntOrNull() ?: continue
    //     sum += number
    // }
    // println(sum)


    // ==================== 연습 문제: 함수 호출하는 곳 ====================

    // [연습 1] val nickname: String? = null 을 만들고,
    //          엘비스 연산자로 null 이면 "익명"을 써서 "안녕하세요, 익명님!" 을 출력해 보세요.


    // [연습 2] 메뉴 → 가격 Map 을 만들고 메뉴를 입력받아서,
    //          있으면 가격을, 없으면 "없는 메뉴예요." 를 출력해 보세요. (if (price != null) 사용)


    // [연습 3] readInt 함수를 써서 숫자 두 개를 안전하게 입력받고 합을 출력해 보세요.
    //          실행할 때 일부러 글자를 입력해서 다시 물어보는지 확인해 보세요.
    //          (readInt 는 따라 쓰기 1에서 이미 만들었어요)


    // [연습 4] listOf("10", "abc", "25", "", "7") 에서 숫자로 바꿀 수 있는 것만 더해 보세요.
    //          (정답: 42)


    // [연습 5] listOf("코틀린", null, "안드로이드") 의 각 글자 수를 출력하되,
    //          null 이면 0 을 출력해 보세요.


    // [연습 6] listOf("3", "사과", "12", "4.5", "5") 에서 정수만 더해 보세요. (정답: 20)
    //          이번에는 ?: continue 를 써 보세요.


    // [연습 7] 따라 쓰기 6의 safeDivide 를 써서 20 ÷ 4 와 7 ÷ 0 을 출력하되,
    //          결과가 null 이면 "나눌 수 없어요" 를 출력해 보세요.


    // [연습 8] 키를 Double 로 입력받는 readHeight 함수를 만드세요. (함수는 main 바깥, 위쪽 "함수 만드는 곳"에)
    //          숫자가 아니거나 0 이하면 "0보다 큰 숫자를 입력해 주세요!" 를 출력하고 다시 물어봐요.
    //          힌트: toDoubleOrNull(), if (height != null && height > 0)


}
