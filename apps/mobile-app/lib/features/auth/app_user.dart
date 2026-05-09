class AppUser {
  AppUser({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
    this.patientId,
  });

  final String id;
  final String name;
  final String email;
  final String role;
  final String? patientId;

  factory AppUser.fromJson(Map<String, dynamic> json) {
    final patientProfile = json['patientProfile'] as Map<String, dynamic>?;

    return AppUser(
      id: json['id'] as String,
      name: json['name'] as String,
      email: json['email'] as String,
      role: json['role'] as String,
      patientId: patientProfile?['id'] as String?,
    );
  }
}
