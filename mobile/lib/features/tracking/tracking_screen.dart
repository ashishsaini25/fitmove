import 'package:flutter/material.dart';
import '../../shared/theme/app_theme.dart';

class TrackingScreen extends StatelessWidget {
  const TrackingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Track Activity')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('What are you doing today?',
                style: Theme.of(context)
                    .textTheme
                    .titleLarge
                    ?.copyWith(fontWeight: FontWeight.w700)),
            const SizedBox(height: 20),
            Expanded(
              child: GridView.count(
                crossAxisCount: 2,
                crossAxisSpacing: 12,
                mainAxisSpacing: 12,
                children: const [
                  _ActivityCard(icon: Icons.directions_walk_rounded, label: 'Walk',    color: AppColors.activityTeal),
                  _ActivityCard(icon: Icons.directions_run_rounded,  label: 'Run',     color: AppColors.activityOrange),
                  _ActivityCard(icon: Icons.directions_bike_rounded, label: 'Cycle',   color: AppColors.brandBlue),
                  _ActivityCard(icon: Icons.fitness_center_rounded,  label: 'Gym',     color: AppColors.activityGreen),
                  _ActivityCard(icon: Icons.self_improvement_rounded,label: 'Yoga',    color: AppColors.brandPurple),
                  _ActivityCard(icon: Icons.pool_rounded,            label: 'Swim',    color: AppColors.activityPink),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ActivityCard extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  const _ActivityCard({required this.icon, required this.label, required this.color});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () {},
      child: Container(
        decoration: BoxDecoration(
          color: color.withOpacity(0.1),
          borderRadius: BorderRadius.circular(24),
          border: Border.all(color: color.withOpacity(0.3)),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: color, size: 48),
            const SizedBox(height: 12),
            Text(label,
                style: TextStyle(
                    color: color, fontSize: 16, fontWeight: FontWeight.w700)),
          ],
        ),
      ),
    );
  }
}
