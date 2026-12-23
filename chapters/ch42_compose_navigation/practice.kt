// ==========================================================
// Chapter 42. 화면 이동 (Navigation) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [준비] ⚠️ 이 장은 라이브러리를 하나 추가해야 해요. (explanation.md 0번)
//   build.gradle.kts (Module :app) 의 dependencies { } 안에
//   implementation("androidx.navigation:navigation-compose:2.9.0")
//   한 줄을 넣고 Sync Now 를 누르세요. 안 하면 아래 import 에 빨간 줄이 생겨요.
//
// [사용법] MainActivity.kt 내용을 전부 지우고 이 파일 내용을 붙여 넣으세요. (37장 참고)
//   "따라 쓰기"는 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// ※ 화면 이동은 한 번에 하나의 NavHost 만 보는 게 좋아요.
//   아래 setContent 안에서 보고 싶은 것 "하나만" 주석을 풀어서 실행하세요.
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.compose.BackHandler
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument


// ※ 앱의 시작점이에요.
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Scaffold { innerPadding ->
                    Box(modifier = Modifier.padding(innerPadding)) {

                        // ----- [따라 쓰기 6] 화면에 놓기 (SimpleNav() 로 바꿔서도 실행해 보세요) -----
                        // FruitNav()


                        // ----- [따라 쓰기 10] 새 화면 놓기 (위의 FruitNav() 를 주석 처리하고, 한 번에 하나씩!) -----
                        // ProductNav()
                        // StepNav()
                        // WriteScreen()


                        // ===== 연습 문제: 만든 NavHost 를 여기서 하나씩 호출해 보세요 =====


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] 화면 두 개 -----
// @Composable
// fun HomeScreen(onGoToAbout: () -> Unit) {
//     Column(modifier = Modifier.padding(16.dp)) {
//         Text("홈 화면", fontSize = 28.sp)
//         Button(onClick = onGoToAbout) {
//             Text("소개 화면으로")
//         }
//     }
// }
//
// @Composable
// fun AboutScreen(onBack: () -> Unit) {
//     Column(modifier = Modifier.padding(16.dp)) {
//         Text("소개 화면", fontSize = 28.sp)
//         Text("코틀린으로 만든 앱이에요.")
//         Button(onClick = onBack) {
//             Text("뒤로 가기")
//         }
//     }
// }


// ----- [따라 쓰기 2] NavHost 로 연결하기 -----
// @Composable
// fun SimpleNav() {
//     val navController = rememberNavController()
//
//     NavHost(navController = navController, startDestination = "home") {
//         composable("home") {
//             HomeScreen(onGoToAbout = { navController.navigate("about") })
//         }
//         composable("about") {
//             AboutScreen(onBack = { navController.popBackStack() })
//         }
//     }
// }


// ----- [따라 쓰기 3] 과일 목록 화면 -----
// @Composable
// fun FruitListScreen(onFruitClick: (String) -> Unit) {
//     val fruits = listOf("사과", "바나나", "포도", "딸기")
//
//     LazyColumn {
//         items(fruits) { fruit ->
//             Text(
//                 text = fruit,
//                 fontSize = 24.sp,
//                 modifier = Modifier
//                     .fillMaxWidth()
//                     .clickable { onFruitClick(fruit) }
//                     .padding(16.dp)
//             )
//         }
//     }
// }


// ----- [따라 쓰기 4] 과일 상세 화면 -----
// @Composable
// fun FruitDetailScreen(fruit: String, onBack: () -> Unit) {
//     Column(modifier = Modifier.padding(16.dp)) {
//         Text(fruit, fontSize = 40.sp)
//         Text("${fruit}는 맛있는 과일이에요.")
//         Button(onClick = onBack) {
//             Text("목록으로")
//         }
//     }
// }


// ----- [따라 쓰기 5] 값 넘기며 이동하기 -----
// @Composable
// fun FruitNav() {
//     val navController = rememberNavController()
//
//     NavHost(navController = navController, startDestination = "list") {
//         composable("list") {
//             FruitListScreen(onFruitClick = { fruit ->
//                 navController.navigate("detail/$fruit")
//             })
//         }
//         composable("detail/{fruit}") { backStackEntry ->
//             val fruit = backStackEntry.arguments?.getString("fruit") ?: ""
//             FruitDetailScreen(fruit = fruit, onBack = { navController.popBackStack() })
//         }
//     }
// }
//
// @Preview(showBackground = true)
// @Composable
// fun FruitDetailPreview() {
//     FruitDetailScreen(fruit = "사과", onBack = { })
// }


// ----- [따라 쓰기 7] 숫자 값 넘기기 -----
// @Composable
// fun ProductNav() {
//     val navController = rememberNavController()
//     val products = listOf("키보드", "마우스", "모니터")
//
//     NavHost(navController = navController, startDestination = "products") {
//         composable("products") {
//             Column(modifier = Modifier.padding(16.dp)) {
//                 for (i in products.indices) {
//                     Button(onClick = { navController.navigate("product/$i") }) {
//                         Text(products[i])
//                     }
//                 }
//             }
//         }
//         composable(
//             route = "product/{index}",
//             arguments = listOf(navArgument("index") { type = NavType.IntType })
//         ) { backStackEntry ->
//             val index = backStackEntry.arguments?.getInt("index") ?: 0
//             Column(modifier = Modifier.padding(16.dp)) {
//                 Text(products[index], fontSize = 32.sp)
//                 Text("${index + 1}번째 상품이에요.")
//                 Button(onClick = { navController.popBackStack() }) {
//                     Text("목록으로")
//                 }
//             }
//         }
//     }
// }


// ----- [따라 쓰기 8] launchSingleTop 과 한 번에 돌아가기 -----
// @Composable
// fun StepNav() {
//     val navController = rememberNavController()
//
//     NavHost(navController = navController, startDestination = "step1") {
//         composable("step1") {
//             Column(modifier = Modifier.padding(16.dp)) {
//                 Text("1단계: 메뉴 고르기", fontSize = 24.sp)
//                 Button(onClick = { navController.navigate("step2") { launchSingleTop = true } }) {
//                     Text("다음")
//                 }
//             }
//         }
//         composable("step2") {
//             Column(modifier = Modifier.padding(16.dp)) {
//                 Text("2단계: 주소 입력", fontSize = 24.sp)
//                 Button(onClick = { navController.navigate("step3") { launchSingleTop = true } }) {
//                     Text("주문하기")
//                 }
//             }
//         }
//         composable("step3") {
//             Column(modifier = Modifier.padding(16.dp)) {
//                 Text("3단계: 주문 완료!", fontSize = 24.sp)
//                 Button(onClick = { navController.popBackStack("step1", inclusive = false) }) {
//                     Text("처음으로")
//                 }
//             }
//         }
//     }
// }


// ----- [따라 쓰기 9] BackHandler -----
// @Composable
// fun WriteScreen() {
//     var text by remember { mutableStateOf("") }
//     var showWarning by remember { mutableStateOf(false) }
//
//     BackHandler(enabled = text.isNotEmpty()) {
//         showWarning = true
//     }
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         OutlinedTextField(
//             value = text,
//             onValueChange = {
//                 text = it
//                 showWarning = false
//             },
//             label = { Text("글쓰기") }
//         )
//         if (showWarning) {
//             Text("작성 중인 글이 있어요! 나가려면 내용을 지워 주세요.", color = Color.Red)
//         }
//     }
// }


// ==================== 연습 문제: Composable 만드는 곳 ====================

// [연습 1] "설정", "도움말" 버튼이 있는 메인 메뉴 화면과, 설정 화면, 도움말 화면을 만들고
//          MenuNav() 로 연결해 보세요. 설정·도움말 화면에는 "뒤로 가기" 버튼을 넣어요.
//          힌트: 제목만 다른 화면은 SimplePage(title, onBack) 하나로 재사용할 수 있어요.


// [연습 2] 이름을 입력하는 화면에서 "다음"을 누르면 "반가워요, ○○님!" 화면으로 이동하는
//          GreetingNav() 를 만들어 보세요. 힌트: composable("greeting/{name}")


// [연습 3] "코틀린을 만든 회사는?" 퀴즈 화면에서 답을 누르면 결과 화면에 정답/오답을 보여 주는
//          QuizNav() 를 만들어 보세요. 힌트: navigate("result/$correct") 후 getString("correct") == "true"


// [연습 4] (도전) 로그인 화면에서 "로그인"을 누르면 메인 화면으로 가고,
//          메인 화면에서 뒤로 가기를 눌러도 로그인 화면으로 돌아오지 않는 LoginNav() 를 만들어 보세요.
//          힌트: navController.navigate("main") { popUpTo("login") { inclusive = true } }


// [연습 5] "1강부터 시작" 버튼이 있는 시작 화면과, "lesson/{number}" (IntType) 강의 화면을 가진 LessonNav() 를 만드세요.
//          강의 화면은 "3강" 처럼 크게 보여 주고, 5강 전까지는 "다음 강의" 버튼으로 number + 1 강으로 이동해요.


// [연습 6] 홈 → 카테고리 → 상품 화면으로 이동하는 ShopNav() 를 만들고 (이동할 때 launchSingleTop = true),
//          상품 화면의 "홈으로" 버튼은 popBackStack("home", inclusive = false) 로 한 번에 돌아가게 해 보세요.


// [연습 7] (도전) 처음 뒤로 가기를 누르면 "한 번 더 누르면 게임을 나가요." 를 보여 주고,
//          두 번째에는 원래대로 나가지는 GameScreen() 을 BackHandler 로 만들어 보세요. "계속하기" 버튼도 넣어요.
//          힌트: BackHandler(enabled = !backPressed) { backPressed = true }
