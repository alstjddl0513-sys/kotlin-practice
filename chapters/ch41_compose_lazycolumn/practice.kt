// ==========================================================
// Chapter 41. 리스트 화면 (LazyColumn) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [사용법] Android Studio 의 KotlinPractice 프로젝트에서
//   MainActivity.kt 내용을 전부 지우고 이 파일 내용을 붙여 넣으세요. (37장 참고)
//   "따라 쓰기"는 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// ※ 목록 화면은 스크롤이 있어서 한 화면에 하나씩 보는 게 좋아요.
//   아래 setContent 안에서 보고 싶은 화면 "하나만" 주석을 풀어서 실행하세요.
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ※ import 줄들은 지우지 마세요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp


// ※ 앱의 시작점이에요.
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Scaffold { innerPadding ->
                    Box(modifier = Modifier.padding(innerPadding)) {

                        // ----- [따라 쓰기 5] 화면에 놓기 (하나씩 바꿔 가며 실행해 보세요) -----
                        // ContactList()


                        // ----- [따라 쓰기 9] 새 화면 놓기 (위의 ContactList() 를 다시 주석 처리하고, 한 번에 하나씩!) -----
                        // RankingList()
                        // MemoBoard()
                        // CategoryRow()


                        // ===== 연습 문제: 만든 화면을 여기서 하나씩 호출해 보세요 =====


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] 기본 LazyColumn -----
// @Composable
// fun FruitList() {
//     val fruits = listOf("사과", "바나나", "포도", "딸기", "수박", "참외", "복숭아", "자두")
//
//     LazyColumn {
//         item {
//             Text("과일 목록", fontSize = 28.sp, fontWeight = FontWeight.Bold)
//         }
//         items(fruits) { fruit ->
//             Text(text = fruit, fontSize = 24.sp, modifier = Modifier.padding(16.dp))
//         }
//     }
// }


// ----- [따라 쓰기 2] data class 로 목록 만들기 -----
// data class Contact(val name: String, val phone: String)
//
// @Composable
// fun ContactItem(contact: Contact) {
//     Card(modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp)) {
//         Column(modifier = Modifier.padding(16.dp)) {
//             Text(contact.name, fontWeight = FontWeight.Bold, fontSize = 18.sp)
//             Text(contact.phone, color = Color.Gray)
//         }
//     }
// }
//
// @Composable
// fun ContactList() {
//     val contacts = listOf(
//         Contact("김민수", "010-1111-2222"),
//         Contact("이영희", "010-3333-4444"),
//         Contact("박철수", "010-5555-6666")
//     )
//
//     LazyColumn {
//         items(contacts) { contact ->
//             ContactItem(contact)
//         }
//     }
// }


// ----- [따라 쓰기 3] 추가·삭제되는 목록 -----
// @Composable
// fun ShoppingList() {
//     val items = remember { mutableStateListOf("우유", "계란") }
//     var input by remember { mutableStateOf("") }
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         Row(verticalAlignment = Alignment.CenterVertically) {
//             OutlinedTextField(
//                 value = input,
//                 onValueChange = { input = it },
//                 label = { Text("살 것") },
//                 modifier = Modifier.weight(1f)
//             )
//             Button(
//                 onClick = {
//                     items.add(input)
//                     input = ""
//                 },
//                 enabled = input.isNotBlank()
//             ) {
//                 Text("추가")
//             }
//         }
//
//         LazyColumn {
//             items(items) { item ->
//                 Row(
//                     modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp),
//                     horizontalArrangement = Arrangement.SpaceBetween,
//                     verticalAlignment = Alignment.CenterVertically
//                 ) {
//                     Text(item, fontSize = 20.sp)
//                     TextButton(onClick = { items.remove(item) }) {
//                         Text("삭제")
//                     }
//                 }
//             }
//         }
//     }
// }


// ----- [따라 쓰기 4] 미리보기 -----
// @Preview(showBackground = true)
// @Composable
// fun FruitListPreview() {
//     FruitList()
// }


// ----- [따라 쓰기 6] itemsIndexed -----
// @Composable
// fun RankingList() {
//     val players = listOf("민수", "영희", "철수", "지수")
//
//     LazyColumn {
//         itemsIndexed(players) { index, player ->
//             Text(
//                 text = "${index + 1}위  $player",
//                 fontSize = 20.sp,
//                 modifier = Modifier.padding(12.dp)
//             )
//         }
//     }
// }


// ----- [따라 쓰기 7] 빈 목록 안내와 간격 -----
// @Composable
// fun MemoBoard() {
//     val memos = remember { mutableStateListOf<String>() }
//
//     Column {
//         Button(onClick = { memos.add("메모 ${memos.size + 1}") }) {
//             Text("메모 추가")
//         }
//         if (memos.isEmpty()) {
//             Text(
//                 text = "아직 메모가 없어요. 위 버튼을 눌러 보세요!",
//                 color = Color.Gray,
//                 modifier = Modifier.padding(16.dp)
//             )
//         } else {
//             LazyColumn(
//                 contentPadding = PaddingValues(16.dp),
//                 verticalArrangement = Arrangement.spacedBy(8.dp)
//             ) {
//                 items(memos) { memo ->
//                     Card(modifier = Modifier.fillMaxWidth()) {
//                         Text(text = memo, modifier = Modifier.padding(16.dp))
//                     }
//                 }
//             }
//         }
//     }
// }


// ----- [따라 쓰기 8] LazyRow -----
// @Composable
// fun CategoryRow() {
//     val categories = listOf("전체", "한식", "중식", "일식", "양식", "분식", "카페", "디저트")
//
//     LazyRow(
//         contentPadding = PaddingValues(horizontal = 16.dp),
//         horizontalArrangement = Arrangement.spacedBy(8.dp)
//     ) {
//         items(categories) { category ->
//             Card {
//                 Text(
//                     text = category,
//                     modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
//                 )
//             }
//         }
//     }
// }


// ==================== 연습 문제: Composable 만드는 곳 ====================

// [연습 1] 1부터 100까지 "1번째 줄" 처럼 보여 주는 NumberList() 를 만드세요. 짝수 줄은 파란 글씨로.
//          힌트: items((1..100).toList()) { number -> ... }


// [연습 2] 제목, 연도, 평점을 가진 data class Movie 를 만들고, 한 줄을 그리는 MovieItem(movie) 과
//          평점 높은 순으로 보여 주는 MovieList() 를 만들어 보세요. 맨 위에는 "영화 목록" 제목을 넣어요.


// [연습 3] 메뉴 목록에서 누른 항목을 위쪽에 "선택: 라면" 처럼 보여 주고,
//          고른 항목은 배경색을 바꾸는 MenuPicker() 를 만들어 보세요. 힌트: Modifier.clickable { }


// [연습 4] (도전) 이름과 개수를 가진 data class CartItem 으로 장바구니 Cart() 를 만들어 보세요.
//          각 줄의 "+1" 버튼을 누르면 개수가 늘고, 맨 위에 총 개수를 보여 줘요.
//          힌트: cart[index] = item.copy(count = item.count + 1)


// [연습 5] 할 일 5개를 itemsIndexed 로 "1. 코틀린 41장 읽기" 처럼 번호를 붙여 보여 주는 NumberedTodos() 를 만드세요.
//          짝수 번째(index % 2 == 0) 줄은 연한 회색(Color(0xFFF5F5F5)) 배경으로 줄무늬를 넣어 보세요.


// [연습 6] "서울", "부산", "제주" 버튼으로 즐겨찾기에 담고, "모두 지우기" 로 비우는 Favorites() 를 만드세요.
//          비었으면 "즐겨찾기한 도시가 없어요." 를, 아니면 LazyColumn 으로 "★ 서울" 처럼 보여 줘요.
//          이미 담은 도시는 버튼을 못 누르게(enabled) 해 보세요.


// [연습 7] (도전) "12월 1일" ~ "12월 14일" 을 LazyRow 로 보여 주고, 누른 날짜만 보라색 배경에 흰 글씨가 되는
//          DayPicker() 를 만들어 보세요. 아래에 "선택한 날: 12월 3일" 도 보여 줘요.
//          힌트: val days = (1..14).map { "12월 ${it}일" }
