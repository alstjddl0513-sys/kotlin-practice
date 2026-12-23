// ==========================================================
// Chapter 23. 바꿀 수 있는 리스트 (MutableList) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch23_mutable_list/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ==================== 연습 문제: 함수 만드는 곳 ====================
// 연습 4에서 printTodos 같은 함수를 만들 때 여기에 쓰세요.



fun main() {

    // ----- [따라 쓰기 1] 값 더하기 -----
    // val todos = mutableListOf("청소", "빨래")
    // todos.add("장보기")
    // println(todos)
    // todos.add(0, "운동")
    // println(todos)


    // ----- [따라 쓰기 2] 값 빼기와 바꾸기 -----
    // todos.remove("청소")
    // println(todos)
    // todos.removeAt(0)
    // println(todos)
    // todos[0] = "설거지"
    // println(todos)
    // todos.clear()
    // println(todos)


    // ----- [따라 쓰기 3] 빈 리스트로 시작하기 -----
    // val names = mutableListOf<String>()
    // names.add("민수")
    // names.add("영희")
    // println(names)
    // println(names.size)


    // ----- [따라 쓰기 4] 입력받아 리스트에 모으기 -----
    // val foods = mutableListOf<String>()
    // while (true) {
    //     print("좋아하는 음식 (끝내려면 엔터만): ")
    //     val food = readln()
    //     if (food == "") {
    //         break
    //     }
    //     foods.add(food)
    // }
    // println("총 ${foods.size}개: $foods")


    // ----- [따라 쓰기 5] += 와 중복 확인 -----
    // val chores = mutableListOf("청소")
    // chores += "운동"
    // println(chores)
    // val members = mutableListOf("민수", "영희")
    // val newName = "민수"
    // if (newName in members) {
    //     println("${newName}은(는) 이미 있어요.")
    // } else {
    //     members.add(newName)
    // }


    // ----- [따라 쓰기 6] 거꾸로 돌면서 지우기 -----
    // val values = mutableListOf(3, -1, 4, -5, 9)
    // for (i in values.size - 1 downTo 0) {
    //     if (values[i] < 0) {
    //         values.removeAt(i)
    //     }
    // }
    // println(values)


    // ==================== 연습 문제 ====================

    // [연습 1] 장바구니 mutableListOf("우유", "빵") 에서
    //          "계란"을 맨 뒤에 추가 → "사과"를 맨 앞에 끼워 넣기 → "빵" 삭제 → 1번 칸을 "두유"로 바꾸기
    //          한 단계마다 출력해 보세요.


    // [연습 2] 빈 리스트를 만들고, 1부터 10까지의 제곱수(1, 4, 9 ...)를 add 로 모아서 출력해 보세요.


    // [연습 3] 점수를 계속 입력받아 리스트에 모으다가 0을 입력하면 멈추고,
    //          모은 점수들과 평균을 출력해 보세요. 하나도 없으면 안내 문구를 출력하세요.


    // [연습 4] (도전) 할 일 목록 프로그램을 만들어 보세요.
    //          메뉴: 1. 목록 보기  2. 추가  3. 완료(삭제)  4. 종료
    //          힌트: while (true) + when, 사용자 번호는 1부터지만 리스트 번호는 0부터!


    // [연습 5] 친구 이름을 계속 입력받아 리스트에 += 로 모으되, 이미 있는 이름이면
    //          "○○은(는) 이미 있어요." 를 출력하고 넣지 마세요. 엔터만 누르면 끝내고 목록을 출력하세요.


    // [연습 6] MutableList<Int> 를 받아서 모든 값을 두 배로 바꾸는 doubleAll 함수를 만드세요.
    //          (함수는 main 바깥에) mutableListOf(1, 2, 3, 4) 를 넘긴 뒤 출력하면 [2, 4, 6, 8]


    // [연습 7] mutableListOf(3, -2, 5, -7, 0, 8) 에서 음수만 지워 보세요. (정답: [3, 5, 0, 8])
    //          힌트: 번호를 거꾸로 돌면서 removeAt


}
