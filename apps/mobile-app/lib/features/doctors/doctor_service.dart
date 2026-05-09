import '../../core/api/api_client.dart';
import 'doctor_model.dart';

class DoctorService {
  DoctorService(this.apiClient);

  final ApiClient apiClient;

  Future<List<Doctor>> getDoctors() async {
    final data = await apiClient.get('/doctors') as Map<String, dynamic>;
    return (data['doctors'] as List<dynamic>)
        .map((item) => Doctor.fromJson(item as Map<String, dynamic>))
        .toList();
  }

  Future<Doctor> getDoctor(String id) async {
    final data = await apiClient.get('/doctors/$id') as Map<String, dynamic>;
    return Doctor.fromJson(data['doctor'] as Map<String, dynamic>);
  }
}
