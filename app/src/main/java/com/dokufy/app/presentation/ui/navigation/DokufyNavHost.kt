package com.dokufy.app.presentation.ui.navigation

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.navArgument
import com.dokufy.app.presentation.ui.screens.home.HomeScreen
import com.dokufy.app.presentation.ui.screens.search.SearchScreen
import com.dokufy.app.presentation.ui.screens.reminders.RemindersScreen
import com.dokufy.app.presentation.ui.screens.settings.SettingsScreen
import com.dokufy.app.presentation.ui.screens.scan.ScanScreen
import com.dokufy.app.presentation.ui.screens.document.DocumentDetailScreen
import com.dokufy.app.presentation.ui.screens.assistant.AssistantScreen

@Composable
fun DokufyNavHost(
    navController: NavHostController,
    modifier: Modifier = Modifier
) {
    NavHost(
        navController = navController,
        startDestination = Screen.Home.route,
        modifier = modifier
    ) {
        // Bottom Navigation Screens
        composable(Screen.Home.route) {
            HomeScreen(
                onNavigateToScan = { navController.navigate(Screen.Scan.route) },
                onNavigateToDocument = { documentId ->
                    navController.navigate(Screen.DocumentDetail.createRoute(documentId))
                },
                onNavigateToCategory = { categoryId ->
                    navController.navigate(Screen.CategoryDocuments.createRoute(categoryId))
                },
                onNavigateToAssistant = { navController.navigate(Screen.Assistant.route) }
            )
        }

        composable(Screen.Search.route) {
            SearchScreen(
                onNavigateToDocument = { documentId ->
                    navController.navigate(Screen.DocumentDetail.createRoute(documentId))
                }
            )
        }

        composable(Screen.Reminders.route) {
            RemindersScreen(
                onNavigateToDocument = { documentId ->
                    navController.navigate(Screen.DocumentDetail.createRoute(documentId))
                }
            )
        }

        composable(Screen.Settings.route) {
            SettingsScreen()
        }

        // Other Screens
        composable(Screen.Scan.route) {
            ScanScreen(
                onNavigateBack = { navController.popBackStack() },
                onDocumentScanned = { documentId ->
                    navController.navigate(Screen.DocumentDetail.createRoute(documentId)) {
                        popUpTo(Screen.Scan.route) { inclusive = true }
                    }
                }
            )
        }

        composable(
            route = Screen.DocumentDetail.route,
            arguments = listOf(navArgument("documentId") { type = NavType.StringType })
        ) { backStackEntry ->
            val documentId = backStackEntry.arguments?.getString("documentId") ?: return@composable
            DocumentDetailScreen(
                documentId = documentId,
                onNavigateBack = { navController.popBackStack() }
            )
        }

        composable(
            route = Screen.CategoryDocuments.route,
            arguments = listOf(navArgument("categoryId") { type = NavType.StringType })
        ) { backStackEntry ->
            val categoryId = backStackEntry.arguments?.getString("categoryId") ?: return@composable
            // CategoryDocumentsScreen - implement later
        }

        composable(Screen.Assistant.route) {
            AssistantScreen(
                onNavigateBack = { navController.popBackStack() }
            )
        }
    }
}
