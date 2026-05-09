import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../shared/widgets/empty_state.dart';
import 'doctor_details_screen.dart';
import 'doctor_model.dart';
import 'doctor_service.dart';

class DoctorsListScreen extends StatefulWidget {
  const DoctorsListScreen({super.key, this.showAppBar = true});

  final bool showAppBar;

  @override
  State<DoctorsListScreen> createState() => _DoctorsListScreenState();
}

class _DoctorsListScreenState extends State<DoctorsListScreen> {
  late Future<List<Doctor>> _future;

  @override
  void initState() {
    super.initState();
    _future = context.read<DoctorService>().getDoctors();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: widget.showAppBar ? AppBar(title: const Text('Doctors')) : null,
      body: FutureBuilder<List<Doctor>>(
        future: _future,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return EmptyState(
              icon: Icons.error_outline,
              title: 'Could not load doctors',
              message: snapshot.error.toString(),
            );
          }

          final doctors = snapshot.data ?? [];
          if (doctors.isEmpty) {
            return const EmptyState(
              icon: Icons.medical_services_outlined,
              title: 'No doctors found',
              message: 'Check back later for available providers.',
            );
          }

          return RefreshIndicator(
            onRefresh: () async {
              setState(() => _future = context.read<DoctorService>().getDoctors());
              await _future;
            },
            child: ListView.separated(
              padding: const EdgeInsets.all(16),
              itemCount: doctors.length,
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemBuilder: (context, index) {
                final doctor = doctors[index];
                return Card(
                  child: ListTile(
                    contentPadding: const EdgeInsets.all(16),
                    leading: CircleAvatar(
                      backgroundColor: Theme.of(context).colorScheme.primaryContainer,
                      child: Text(doctor.name.split(' ').last.characters.first),
                    ),
                    title: Text(doctor.name, style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle: Padding(
                      padding: const EdgeInsets.only(top: 6),
                      child: Text('${doctor.specialty} • ${doctor.location}\nEGP ${doctor.consultationFee.toStringAsFixed(0)}'),
                    ),
                    isThreeLine: true,
                    trailing: const Icon(Icons.chevron_right_rounded),
                    onTap: () {
                      Navigator.of(context).push(
                        MaterialPageRoute(builder: (_) => DoctorDetailsScreen(doctorId: doctor.id)),
                      );
                    },
                  ),
                );
              },
            ),
          );
        },
      ),
    );
  }
}
