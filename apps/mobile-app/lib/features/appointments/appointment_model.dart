import '../doctors/doctor_model.dart';

class PatientSummary {
  PatientSummary({required this.id, required this.name, required this.email});

  final String id;
  final String name;
  final String email;

  factory PatientSummary.fromJson(Map<String, dynamic> json) {
    final user = json['user'] as Map<String, dynamic>;
    return PatientSummary(
      id: json['id'] as String,
      name: user['name'] as String,
      email: user['email'] as String,
    );
  }
}

class Appointment {
  Appointment({
    required this.id,
    required this.date,
    required this.time,
    required this.status,
    required this.doctor,
    required this.patient,
    this.reason,
    this.notes,
  });

  final String id;
  final DateTime date;
  final String time;
  final String status;
  final Doctor doctor;
  final PatientSummary patient;
  final String? reason;
  final String? notes;

  factory Appointment.fromJson(Map<String, dynamic> json) {
    return Appointment(
      id: json['id'] as String,
      date: DateTime.parse(json['date'] as String),
      time: json['time'] as String,
      status: json['status'] as String,
      doctor: Doctor.fromJson(json['doctor'] as Map<String, dynamic>),
      patient: PatientSummary.fromJson(json['patient'] as Map<String, dynamic>),
      reason: json['reason'] as String?,
      notes: json['notes'] as String?,
    );
  }
}
