class Doctor {
  Doctor({
    required this.id,
    required this.name,
    required this.email,
    required this.specialty,
    required this.bio,
    required this.experienceYears,
    required this.consultationFee,
    required this.location,
    required this.availableFrom,
    required this.availableTo,
  });

  final String id;
  final String name;
  final String email;
  final String specialty;
  final String bio;
  final int experienceYears;
  final double consultationFee;
  final String location;
  final String availableFrom;
  final String availableTo;

  factory Doctor.fromJson(Map<String, dynamic> json) {
    final user = json['user'] as Map<String, dynamic>;

    return Doctor(
      id: json['id'] as String,
      name: user['name'] as String,
      email: user['email'] as String,
      specialty: json['specialty'] as String,
      bio: json['bio'] as String,
      experienceYears: json['experienceYears'] as int,
      consultationFee: (json['consultationFee'] as num).toDouble(),
      location: json['location'] as String,
      availableFrom: json['availableFrom'] as String,
      availableTo: json['availableTo'] as String,
    );
  }
}
