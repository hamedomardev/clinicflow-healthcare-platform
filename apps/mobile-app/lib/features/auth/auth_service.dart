import '../../core/api/api_client.dart';
import 'app_user.dart';

class AuthSession {
  AuthSession({required this.token, required this.user});

  final String token;
  final AppUser user;
}

class AuthService {
  AuthService(this.apiClient);

  final ApiClient apiClient;

  Future<AuthSession> login({
    required String email,
    required String password,
  }) async {
    final data = await apiClient.post('/auth/login', {
      'email': email,
      'password': password,
    }) as Map<String, dynamic>;

    return AuthSession(
      token: data['token'] as String,
      user: AppUser.fromJson(data['user'] as Map<String, dynamic>),
    );
  }

  Future<AuthSession> register({
    required String name,
    required String email,
    required String password,
  }) async {
    final data = await apiClient.post('/auth/register', {
      'name': name,
      'email': email,
      'password': password,
    }) as Map<String, dynamic>;

    return AuthSession(
      token: data['token'] as String,
      user: AppUser.fromJson(data['user'] as Map<String, dynamic>),
    );
  }

  Future<AppUser> me() async {
    final data = await apiClient.get('/auth/me') as Map<String, dynamic>;
    return AppUser.fromJson(data['user'] as Map<String, dynamic>);
  }
}
