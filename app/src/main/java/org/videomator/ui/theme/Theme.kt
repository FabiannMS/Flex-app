package org.videomator.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat

/**
 * Light color scheme for FLEX STUDIO.
 */
private val LightColorScheme = lightColorScheme(
    primary = FlexBlueDark,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFD4EEFF),
    onPrimaryContainer = Color(0xFF032B45),
    secondary = Color(0xFF0369A1),
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFE0F2FE),
    onSecondaryContainer = Color(0xFF06314A),
    tertiary = FlexAmberDark,
    onTertiary = Color.White,
    tertiaryContainer = Color(0xFFFEF0C7),
    onTertiaryContainer = Color(0xFF451A03),
    background = LightBackground,
    onBackground = Color(0xFF0F172A),
    surface = SurfaceLight,
    onSurface = Color(0xFF0F172A),
    surfaceVariant = SurfaceVariantLight,
    onSurfaceVariant = Color(0xFF475569),
    outline = OutlineLight,
    outlineVariant = OutlineVariantLight,
    error = Color(0xFFDC2626),
    onError = Color.White,
)

/**
 * Dark color scheme for FLEX STUDIO.
 */
private val DarkColorScheme = darkColorScheme(
    primary = FlexBluePrimary,
    onPrimary = Color(0xFF031926),
    primaryContainer = Color(0xFF0C3B5E),
    onPrimaryContainer = Color(0xFFC8EEFF),
    secondary = FlexBlueLight,
    onSecondary = Color(0xFF042133),
    secondaryContainer = Color(0xFF122E46),
    onSecondaryContainer = Color(0xFFD6F3FF),
    tertiary = FlexAmber,
    onTertiary = Color(0xFF241400),
    tertiaryContainer = Color(0xFF3F2A08),
    onTertiaryContainer = Color(0xFFFFE4AE),
    background = DarkBackground,
    onBackground = Color(0xFFF1F5F9),
    surface = SurfaceDark,
    onSurface = Color(0xFFEEF2F8),
    surfaceVariant = SurfaceVariantDark,
    onSurfaceVariant = Color(0xFF9AA7BF),
    outline = OutlineDark,
    outlineVariant = OutlineVariantDark,
    error = FlexDanger,
    onError = Color.White,
)

/**
 * Rounded studio shape system for FLEX STUDIO buttons, cards, and dialogs.
 */
private val FlexShapes = Shapes(
    extraSmall = RoundedCornerShape(6.dp),
    small = RoundedCornerShape(10.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(22.dp),
    extraLarge = RoundedCornerShape(28.dp),
)

/**
 * Refined typographic hierarchy for FLEX STUDIO.
 */
private val FlexTypography = Typography(
    headlineSmall = TextStyle(
        fontWeight = FontWeight.Bold,
        fontSize = 24.sp,
        lineHeight = 30.sp,
        letterSpacing = (-0.25).sp,
    ),
    titleLarge = TextStyle(
        fontWeight = FontWeight.Bold,
        fontSize = 20.sp,
        lineHeight = 26.sp,
        letterSpacing = 0.sp,
    ),
    titleMedium = TextStyle(
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 22.sp,
        letterSpacing = 0.1.sp,
    ),
    bodyLarge = TextStyle(
        fontWeight = FontWeight.Normal,
        fontSize = 15.sp,
        lineHeight = 22.sp,
        letterSpacing = 0.1.sp,
    ),
    bodyMedium = TextStyle(
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.15.sp,
    ),
    labelLarge = TextStyle(
        fontWeight = FontWeight.SemiBold,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.2.sp,
    ),
    labelSmall = TextStyle(
        fontWeight = FontWeight.Medium,
        fontSize = 11.sp,
        lineHeight = 14.sp,
        letterSpacing = 0.35.sp,
    ),
)

/**
 * FLEX STUDIO theme with support for light/dark mode.
 *
 * @param useDarkTheme Whether to use dark theme. If null, uses system preference.
 * @param content The content to display
 */
@Composable
fun VideomatorTheme(
    useDarkTheme: Boolean? = null,
    content: @Composable () -> Unit
) {
    // Determine if we should use dark theme
    val shouldUseDarkTheme = useDarkTheme ?: isSystemInDarkTheme()

    val colorScheme = if (shouldUseDarkTheme) {
        DarkColorScheme
    } else {
        LightColorScheme
    }

    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = colorScheme.surface.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = !shouldUseDarkTheme
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        shapes = FlexShapes,
        typography = FlexTypography,
        content = content
    )
}