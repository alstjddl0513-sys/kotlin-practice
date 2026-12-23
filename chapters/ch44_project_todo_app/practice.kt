// ==========================================================
// Chapter 44. 최종 프로젝트 — 할 일 앱 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [준비] 43장에서 추가한 lifecycle-viewmodel-compose 라이브러리가 필요해요.
//   (build.gradle.kts (Module :app) 에
//    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.9.0") 가 있는지 확인)
//
// [사용법] MainActivity.kt 내용을 전부 지우고 이 파일 내용을 붙여 넣으세요. (37장 참고)
//   "따라 쓰기"는 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//   1 → 2 → 3 → 4 순서대로 쓰고, 마지막에 5번 주석을 풀어 실행하세요.
//
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.Checkbox
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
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
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewmodel.compose.viewModel


// ※ 앱의 시작점이에요.
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Scaffold { innerPadding ->
                    Box(modifier = Modifier.padding(innerPadding)) {

                        // ----- [따라 쓰기 5] 앱 실행하기 -----
                        // TodoScreen()


                        // ----- [따라 쓰기 9] 다듬은 화면 실행하기 (위의 TodoScreen() 을 주석 처리하고!) -----
                        // SortedTodoScreen()


                        // ===== 연습 문제: 만든 화면을 여기서 호출해 보세요 =====
                        // (예: 연습 3은 TodoScreen() 대신 FilteredTodoList() 를 불러 보세요)


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] 데이터 모양 -----
// data class Todo(
//     val id: Int,
//     val title: String,
//     val done: Boolean = false
// )


// ----- [따라 쓰기 2] 두뇌: ViewModel -----
// class TodoViewModel : ViewModel() {
//     val todos = mutableStateListOf<Todo>()
//     private var nextId = 1
//
//     fun add(title: String) {
//         if (title.isBlank()) return
//         todos.add(Todo(id = nextId, title = title.trim()))
//         nextId++
//     }
//
//     fun toggle(todo: Todo) {
//         val index = todos.indexOf(todo)
//         if (index != -1) {
//             todos[index] = todo.copy(done = !todo.done)
//         }
//     }
//
//     fun delete(todo: Todo) {
//         todos.remove(todo)
//     }
// }


// ----- [따라 쓰기 3] 한 줄 그리기 -----
// @Composable
// fun TodoItem(todo: Todo, onToggle: () -> Unit, onDelete: () -> Unit) {
//     Row(
//         modifier = Modifier.fillMaxWidth(),
//         verticalAlignment = Alignment.CenterVertically
//     ) {
//         Checkbox(checked = todo.done, onCheckedChange = { onToggle() })
//         Text(
//             text = todo.title,
//             modifier = Modifier.weight(1f),
//             fontSize = 18.sp,
//             color = if (todo.done) Color.Gray else Color.Black,
//             textDecoration = if (todo.done) TextDecoration.LineThrough else TextDecoration.None
//         )
//         TextButton(onClick = onDelete) {
//             Text("삭제")
//         }
//     }
// }


// ----- [따라 쓰기 4] 전체 화면 -----
// @Composable
// fun TodoScreen(viewModel: TodoViewModel = viewModel()) {
//     var input by remember { mutableStateOf("") }
//     val doneCount = viewModel.todos.count { it.done }
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         Text("할 일 목록", fontSize = 28.sp, fontWeight = FontWeight.Bold)
//
//         Row(verticalAlignment = Alignment.CenterVertically) {
//             OutlinedTextField(
//                 value = input,
//                 onValueChange = { input = it },
//                 label = { Text("할 일을 입력하세요") },
//                 singleLine = true,
//                 modifier = Modifier.weight(1f)
//             )
//             Spacer(modifier = Modifier.width(8.dp))
//             Button(
//                 onClick = {
//                     viewModel.add(input)
//                     input = ""
//                 },
//                 enabled = input.isNotBlank()
//             ) {
//                 Text("추가")
//             }
//         }
//
//         Text(
//             text = "완료 $doneCount / 전체 ${viewModel.todos.size}",
//             color = Color.Gray,
//             modifier = Modifier.padding(vertical = 8.dp)
//         )
//
//         if (viewModel.todos.isEmpty()) {
//             Text("할 일이 없어요. 하나 추가해 보세요!", color = Color.Gray)
//         }
//
//         LazyColumn {
//             items(viewModel.todos, key = { it.id }) { todo ->
//                 TodoItem(
//                     todo = todo,
//                     onToggle = { viewModel.toggle(todo) },
//                     onDelete = { viewModel.delete(todo) }
//                 )
//             }
//         }
//     }
// }


// ----- [따라 쓰기 6] 더 다듬기 2: 같은 할 일 막기 (확장 함수) -----
// fun TodoViewModel.addIfNew(title: String): Boolean {
//     val trimmed = title.trim()
//     if (todos.any { it.title == trimmed }) {
//         return false
//     }
//     add(trimmed)
//     return true
// }


// ----- [따라 쓰기 7] 더 다듬기 1·2: 완료 버튼과 안내가 있는 입력 칸 -----
// @Composable
// fun TodoInput(onAdd: (String) -> Boolean) {
//     var input by remember { mutableStateOf("") }
//     var error by remember { mutableStateOf("") }
//
//     val submit = {
//         if (input.isNotBlank()) {
//             if (onAdd(input)) {
//                 input = ""
//                 error = ""
//             } else {
//                 error = "이미 있는 할 일이에요"
//             }
//         }
//     }
//
//     Row(verticalAlignment = Alignment.CenterVertically) {
//         OutlinedTextField(
//             value = input,
//             onValueChange = {
//                 input = it
//                 error = ""
//             },
//             label = { Text("할 일을 입력하세요") },
//             singleLine = true,
//             isError = error.isNotEmpty(),
//             supportingText = { if (error.isNotEmpty()) Text(error) },
//             keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
//             keyboardActions = KeyboardActions(onDone = { submit() }),
//             modifier = Modifier.weight(1f)
//         )
//         Spacer(modifier = Modifier.width(8.dp))
//         Button(onClick = submit, enabled = input.isNotBlank()) {
//             Text("추가")
//         }
//     }
// }


// ----- [따라 쓰기 8] 더 다듬기 3: 진행 중인 할 일 먼저 -----
// @Composable
// fun SortedTodoScreen(viewModel: TodoViewModel = viewModel()) {
//     val sorted = viewModel.todos.sortedBy { it.done }
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         Text("할 일 목록 (진행 중 먼저)", fontSize = 24.sp, fontWeight = FontWeight.Bold)
//         TodoInput(onAdd = { viewModel.addIfNew(it) })
//         LazyColumn {
//             items(sorted, key = { it.id }) { todo ->
//                 TodoItem(
//                     todo = todo,
//                     onToggle = { viewModel.toggle(todo) },
//                     onDelete = { viewModel.delete(todo) }
//                 )
//             }
//         }
//     }
// }


// ==================== 연습 문제: 클래스와 Composable 만드는 곳 ====================

// [연습 1] 할 일 목록을 받아 "남은 할 일 2개" 를 보여 주는 TodoSummary(todos) 를 만드세요.
//          목록이 비었으면 "할 일을 추가해 보세요.", 다 끝냈으면 "모두 끝냈어요! 대단해요!"
//          만든 뒤 TodoScreen 안에 TodoSummary(viewModel.todos) 를 넣어 보세요.


// [연습 2] TodoViewModel 에 완료된 항목을 모두 지우는 clearDone() 함수를 추가하고,
//          그 함수를 부르는 "완료 항목 지우기" 버튼 ClearDoneButton(viewModel) 을 만들어 보세요.
//          힌트: todos.removeAll { it.done }, 지울 게 없으면 enabled = false


// [연습 3] "전체 / 진행 중 / 완료" 버튼으로 보이는 목록을 거르는 FilteredTodoList() 를 만들어 보세요.
//          힌트: enum class TodoFilter, viewModel.todos.filter { !it.done }


// [연습 4] (도전) "진행률 60%  (3 / 5)" 글자와 막대를 보여 주는 TodoProgress(todos) 를 만들어 보세요.
//          힌트: LinearProgressIndicator(progress = { ratio }), 정수 나눗셈 주의!


// [연습 5] 모든 할 일을 완료로 바꾸는 확장 함수 TodoViewModel.completeAll() 을 만들고,
//          TodoScreen 에 "모두 완료" 버튼을 붙여 보세요. 남은 할 일이 없으면 버튼을 막아요(enabled).


// [연습 6] "진행 중 먼저"(sortedBy { it.done }) 와 "최근 추가 순"(sortedByDescending { it.id }) 버튼으로
//          정렬 방식을 고르는 SortableTodoList() 를 만들어 보세요. 입력 칸은 따라 쓰기 7의 TodoInput 을 써요.


// [연습 7] (도전) TodoViewModel 에 "삭제 취소" 기능을 넣어 보세요.
//          delete 할 때 지운 할 일과 위치를 기억해 두고, undo() 를 부르면 원래 자리에 다시 넣어요.
//          지운 게 있을 때만 화면에 "방금 지운 할 일 되돌리기" 버튼이 보여야 해요. (canUndo 상태)
