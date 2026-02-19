package com.dokufy.app.presentation.ui

import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.dokufy.app.presentation.ui.components.DokufyBottomBar
import com.dokufy.app.presentation.ui.navigation.DokufyNavHost
import com.dokufy.app.presentation.ui.navigation.Screen

@Composable
fun DokufyApp() {
    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route

    // Screens where bottom bar should be visible
    val bottomBarScreens = listOf(
        Screen.Home.route,
        Screen.Search.route,
        Screen.Reminders.route,
        Screen.Settings.route
    )

    Scaffold(
        bottomBar = {
            if (currentRoute in bottomBarScreens) {
                DokufyBottomBar(
                    navController = navController,
                    currentRoute = currentRoute
                )
            }
        }
    ) { innerPadding ->
        DokufyNavHost(
            navController = navController,
            modifier = Modifier.padding(innerPadding)
        )
    }
}
