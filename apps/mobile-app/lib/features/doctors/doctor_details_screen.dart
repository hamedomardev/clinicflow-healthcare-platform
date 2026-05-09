import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../shared/widgets/empty_state.dart';
import '../appointments/book_appointment_screen.dart';
import 'doctor_model.dart';
import 'doctor_service.dart';

class DoctorDetailsScreen extends StatelessWidget {
  const DoctorDetailsScreen({super.key, required this.doctorId});

  final String doctorId;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Doctor details')),
      body: FutureBuilder<Doctor>(
        future: context.read<DoctorService>().getDoctor(doctorId),
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError || !snapshot.hasData) {
            return EmptyState(
              icon: Icons.error_outline,
              title: 'Doctor unavailable',
              message: snapshot.error?.toString() ?? 'Unable to open this profile.',
            );
          }

          final doctor = snapshot.data!;
          return ListView(
            padding: const EdgeInsets.all(20),
            children: [
              CircleAvatar(
                radius: 42,
                backgroundColor: Theme.of(context).colorScheme.primary,
                child: Text(
                  doctor.name.split(' ').last.characters.first,
                  style: const TextStyle(color: Colors.white, fontSize: 28, fontWeight: FontWeight.w800),
                ),
              ),
              const SizedBox(height: 18),
              Center(
                child: Text(
                  doctor.name,
                  style: Theme.of(context).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w800),
                ),
              ),
              Center(child: Text(doctor.specialty)),
              const SizedBox(height: 24),
              _InfoTile(icon: Icons.location_on_outlined, label: 'Location', value: doctor.location),
              _InfoTile(icon: Icons.schedule_rounded, label: 'Hours', value: '${doctor.availableFrom} - ${doctor.availableTo}'),
              _InfoTile(icon: Icons.workspace_premium_outlined, label: 'Experience', value: '${doctor.experienceYears} years'),
              _InfoTile(icon: Icons.payments_outlined, label: 'Consultation fee', value: 'EGP ${doctor.consultationFee.toStringAsFixed(0)}'),
              const SizedBox(height: 18),
              Text('Bio', style: Theme.of(context).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              Text(doctor.bio, style: Theme.of(context).textTheme.bodyLarge),
              const SizedBox(height: 24),
              FilledButton.icon(
                onPressed: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(builder: (_) => BookAppointmentScreen(doctor: doctor)),
                  );
                },
                icon: const Icon(Icons.calendar_month_rounded),
                label: const Text('Book appointment'),
              ),
            ],
          );
        },
      ),
    );
  }
}

class _InfoTile extends StatelessWidget {
  const _InfoTile({required this.icon, required this.label, required this.value});

  final IconData icon;
  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: Icon(icon, color: Theme.of(context).colorScheme.primary),
        title: Text(label),
        subtitle: Text(value, style: const TextStyle(fontWeight: FontWeight.w700)),
      ),
    );
  }
}
