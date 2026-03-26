import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../theme/app_theme.dart';

class MainShell extends StatelessWidget {
  final Widget child;
  const MainShell({super.key, required this.child});

  static const _tabs = [
    _TabItem(icon: Icons.home_rounded,         label: 'Home',    path: '/dashboard'),
    _TabItem(icon: Icons.directions_run_rounded,label: 'Track',   path: '/track'),
    _TabItem(icon: Icons.restaurant_rounded,   label: 'Food',    path: '/food'),
    _TabItem(icon: Icons.auto_awesome_rounded, label: 'Coach',   path: '/coach'),
  ];

  int _currentIndex(BuildContext context) {
    final location = GoRouterState.of(context).uri.toString();
    for (int i = 0; i < _tabs.length; i++) {
      if (location.startsWith(_tabs[i].path)) return i;
    }
    return 0;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: child,
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex(context),
        onDestinationSelected: (i) => context.go(_tabs[i].path),
        backgroundColor: Theme.of(context).cardColor,
        indicatorColor: AppColors.brandBlue.withOpacity(0.15),
        destinations: _tabs.map((t) => NavigationDestination(
          icon:         Icon(t.icon),
          selectedIcon: Icon(t.icon, color: AppColors.brandBlue),
          label:        t.label,
        )).toList(),
      ),
    );
  }
}

class _TabItem {
  final IconData icon;
  final String label;
  final String path;
  const _TabItem({required this.icon, required this.label, required this.path});
}
