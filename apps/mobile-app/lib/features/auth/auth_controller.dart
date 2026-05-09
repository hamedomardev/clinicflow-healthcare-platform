import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../../core/api/api_client.dart';
import 'app_user.dart';
import 'auth_service.dart';

class AuthController extends ChangeNotifier {
  String? _token;
  AppUser? _user;
  bool _isBootstrapping = true;
  bool _isLoading = false;

  String? get token => _token;
  AppUser? get user => _user;
  bool get isBootstrapping => _isBootstrapping;
  bool get isLoading => _isLoading;
  bool get isAuthenticated => _token != null && _user != null;

  AuthService get _service => AuthService(ApiClient(tokenProvider: () => _token));

  Future<void> bootstrap() async {
    final prefs = await SharedPreferences.getInstance();
    _token = prefs.getString('clinicflow_token');

    if (_token == null) {
      _isBootstrapping = false;
      notifyListeners();
      return;
    }

    try {
      _user = await _service.me();
    } catch (_) {
      await logout();
    }

    _isBootstrapping = false;
    notifyListeners();
  }

  Future<void> login(String email, String password) async {
    _isLoading = true;
    notifyListeners();

    try {
      final session = await _service.login(email: email, password: password);
      if (session.user.role != 'PATIENT') {
        throw Exception('Patient app access requires a patient account.');
      }
      await _saveSession(session);
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> register(String name, String email, String password) async {
    _isLoading = true;
    notifyListeners();

    try {
      final session = await _service.register(name: name, email: email, password: password);
      await _saveSession(session);
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('clinicflow_token');
    _token = null;
    _user = null;
    notifyListeners();
  }

  Future<void> _saveSession(AuthSession session) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('clinicflow_token', session.token);
    _token = session.token;
    _user = session.user;
  }
}
