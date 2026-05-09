import '../../core/api/api_client.dart';
import 'appointment_model.dart';

class AppointmentService {
  AppointmentService(this.apiClient);

  final ApiClient apiClient;

  Future<List<Appointment>> getMyAppointments() async {
    final data = await apiClient.get('/appointments/my') as Map<String, dynamic>;
    return (data['appointments'] as List<dynamic>)
        .map((item) => Appointment.fromJson(item as Map<String, dynamic>))
        .toList();
  }

  Future<Appointment> bookAppointment({
    required String doctorId,
    required DateTime date,
    required String time,
    String? reason,
  }) async {
    final bookingDate = DateTime.utc(date.year, date.month, date.day);
    final data = await apiClient.post('/appointments', {
      'doctorId': doctorId,
      'date': bookingDate.toIso8601String(),
      'time': time,
      'reason': reason,
    }) as Map<String, dynamic>;

    return Appointment.fromJson(data['appointment'] as Map<String, dynamic>);
  }

  Future<Appointment> cancelAppointment(String id) async {
    final data = await apiClient.delete('/appointments/$id') as Map<String, dynamic>;
    return Appointment.fromJson(data['appointment'] as Map<String, dynamic>);
  }
}
