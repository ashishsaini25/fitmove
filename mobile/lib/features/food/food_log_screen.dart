import 'package:flutter/material.dart';
import '../../shared/theme/app_theme.dart';

class FoodLogScreen extends StatelessWidget {
  const FoodLogScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Food Log'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add_circle_rounded),
            color: AppColors.brandBlue,
            onPressed: () {},
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            // Search bar
            SearchBar(
              hintText: 'Search Indian foods — dal, roti, idli...',
              leading: const Icon(Icons.search_rounded),
              padding: const MaterialStatePropertyAll(
                  EdgeInsets.symmetric(horizontal: 16)),
            ),
            const SizedBox(height: 20),

            // Calorie summary
            _CalorieSummary(),
            const SizedBox(height: 20),

            // Meals
            Expanded(
              child: ListView(
                children: const [
                  _MealSection(title: 'Breakfast 🌅', totalKcal: 380),
                  _MealSection(title: 'Lunch 🍱',     totalKcal: 620),
                  _MealSection(title: 'Dinner 🌙',    totalKcal: 0, empty: true),
                  _MealSection(title: 'Snacks ☕',    totalKcal: 120),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _CalorieSummary extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [AppColors.activityGreen, AppColors.activityTeal],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceAround,
        children: const [
          _CalPill(value: '1,120', label: 'Eaten',     icon: Icons.restaurant_rounded),
          _CalPill(value: '320',   label: 'Burned',    icon: Icons.local_fire_department_rounded),
          _CalPill(value: '880',   label: 'Remaining', icon: Icons.battery_charging_full_rounded),
        ],
      ),
    );
  }
}

class _CalPill extends StatelessWidget {
  final String value;
  final String label;
  final IconData icon;
  const _CalPill({required this.value, required this.label, required this.icon});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Icon(icon, color: Colors.white, size: 20),
        const SizedBox(height: 4),
        Text(value,
            style: const TextStyle(
                color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800)),
        Text(label,
            style: const TextStyle(color: Colors.white70, fontSize: 11)),
      ],
    );
  }
}

class _MealSection extends StatelessWidget {
  final String title;
  final int totalKcal;
  final bool empty;
  const _MealSection({
    required this.title,
    required this.totalKcal,
    this.empty = false,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Theme.of(context).cardColor,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 8)
        ],
      ),
      child: Row(
        children: [
          Expanded(
              child: Text(title,
                  style: const TextStyle(
                      fontWeight: FontWeight.w700, fontSize: 15))),
          Text(empty ? 'Add food +' : '$totalKcal kcal',
              style: TextStyle(
                  color: empty ? AppColors.brandBlue : Colors.grey,
                  fontWeight: FontWeight.w600,
                  fontSize: 13)),
        ],
      ),
    );
  }
}
