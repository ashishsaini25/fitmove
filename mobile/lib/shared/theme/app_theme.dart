import 'package:flutter/material.dart';

class AppColors {
  // Brand
  static const brandBlue    = Color(0xFF4F6EF7);
  static const brandPurple  = Color(0xFF9B4DFF);

  // Activity
  static const activityOrange = Color(0xFFFF4D00);
  static const activityTeal   = Color(0xFF00C9B1);
  static const activityGreen  = Color(0xFF00D46A);
  static const activityPink   = Color(0xFFFF3D71);
  static const neonYellow     = Color(0xFFFFD600);

  // Backgrounds
  static const darkBg    = Color(0xFF0F0F1A);
  static const darkCard  = Color(0xFF1A1A2E);
  static const lightBg   = Color(0xFFF5F5FA);
  static const lightCard = Color(0xFFFFFFFF);
}

class AppTheme {
  static ThemeData light() {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.brandBlue,
        brightness: Brightness.light,
      ),
      scaffoldBackgroundColor: AppColors.lightBg,
      cardColor: AppColors.lightCard,
      fontFamily: 'SF Pro Display',
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.lightBg,
        elevation: 0,
        centerTitle: false,
        titleTextStyle: TextStyle(
          color: Colors.black,
          fontSize: 28,
          fontWeight: FontWeight.w800,
        ),
      ),
    );
  }

  static ThemeData dark() {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.brandBlue,
        brightness: Brightness.dark,
      ),
      scaffoldBackgroundColor: AppColors.darkBg,
      cardColor: AppColors.darkCard,
      fontFamily: 'SF Pro Display',
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.darkBg,
        elevation: 0,
        centerTitle: false,
        titleTextStyle: TextStyle(
          color: Colors.white,
          fontSize: 28,
          fontWeight: FontWeight.w800,
        ),
      ),
    );
  }
}
