package com.dokufy.app.presentation.ui.navigation

sealed class Screen(val route: String) {
    // Bottom Navigation Screens
    data object Home : Screen("home")
    data object Search : Screen("search")
    data object Reminders : Screen("reminders")
    data object Settings : Screen("settings")

    // Other Screens
    data object Scan : Screen("scan")
    data object DocumentDetail : Screen("document/{documentId}") {
        fun createRoute(documentId: String) = "document/$documentId"
    }
    data object Assistant : Screen("assistant")
    data object CategoryDocuments : Screen("category/{categoryId}") {
        fun createRoute(categoryId: String) = "category/$categoryId"
    }
}
