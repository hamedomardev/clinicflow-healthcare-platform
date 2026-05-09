import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'core/api/api_client.dart';
import 'core/theme/app_theme.dart';
import 'features/appointments/appointment_service.dart';
import 'features/auth/auth_controller.dart';
import 'features/auth/login_screen.dart';
import 'features/auth/splash_screen.dart';
import 'features/doctors/doctor_service.dart';
import 'features/home/home_screen.dart';

class ClinicFlowApp extends StatelessWidget {
  const ClinicFlowApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => AuthController()..bootstrap(),
      child: Builder(
        builder: (context) {
          return MultiProvider(
            providers: [
              ProxyProvider<AuthController, ApiClient>(
                update: (_, auth, __) => ApiClient(tokenProvider: () => auth.token),
              ),
              ProxyProvider<ApiClient, DoctorService>(
                update: (_, apiClient, __) => DoctorService(apiClient),
              ),
              ProxyProvider<ApiClient, AppointmentService>(
                update: (_, apiClient, __) => AppointmentService(apiClient),
              ),
            ],
            child: MaterialApp(
              title: 'ClinicFlow',
              debugShowCheckedModeBanner: false,
              theme: AppTheme.light,
              home: const AuthGate(),
            ),
          );
        },
      ),
    );
  }
}

class AuthGate extends StatelessWidget {
  const AuthGate({super.key});

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthController>();

    if (auth.isBootstrapping) {
      return const SplashScreen();
    }

    if (!auth.isAuthenticated) {
      return const LoginScreen();
    }

    return const HomeScreen();
  }
}
