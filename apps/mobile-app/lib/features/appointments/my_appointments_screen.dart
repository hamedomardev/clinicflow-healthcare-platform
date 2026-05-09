import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../shared/widgets/empty_state.dart';
import 'appointment_details_screen.dart';
import 'appointment_model.dart';
import 'appointment_service.dart';

class MyAppointmentsScreen extends StatefulWidget {
  const MyAppointmentsScreen({super.key, this.showAppBar = true});

  final bool showAppBar;

  @override
  State<MyAppointmentsScreen> createState() => _MyAppointmentsScreenState();
}

class _MyAppointmentsScreenState extends State<MyAppointmentsScreen> {
  late Future<List<Appointment>> _future;

  @override
  void initState() {
    super.initState();
    _future = context.read<AppointmentService>().getMyAppointments();
  }

  Future<void> _refresh() async {
    setState(() => _future = context.read<AppointmentService>().getMyAppointments());
    await _future;
  }

  Future<void> _cancel(String id) async {
    await context.read<AppointmentService>().cancelAppointment(id);
    await _refresh();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: widget.showAppBar ? AppBar(title: const Text('My appointments')) : null,
      body: FutureBuilder<List<Appointment>>(
        future: _future,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return EmptyState(
              icon: Icons.error_outline,
              title: 'Could not load appointments',
              message: snapshot.error.toString(),
            );
          }

          final appointments = snapshot.data ?? [];
          if (appointments.isEmpty) {
            return const EmptyState(
              icon: Icons.event_available_outlined,
              title: 'No appointments yet',
              message: 'Book a visit with one of the available doctors.',
            );
          }

          return RefreshIndicator(
            onRefresh: _refresh,
            child: ListView.separated(
              padding: const EdgeInsets.all(16),
              itemCount: appointments.length,
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemBuilder: (context, index) {
                final appointment = appointments[index];
                return Card(
                  child: ListTile(
                    contentPadding: const EdgeInsets.all(16),
                    title: Text(appointment.doctor.name, style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle: Padding(
                      padding: const EdgeInsets.only(top: 6),
                      child: Text(
                        '${DateFormat.yMMMEd().format(appointment.date)} at ${appointment.time}\n${appointment.status}',
                      ),
                    ),
                    isThreeLine: true,
                    trailing: appointment.status == 'CANCELLED'
                        ? null
                        : IconButton(
                            tooltip: 'Cancel appointment',
                            onPressed: () => _cancel(appointment.id),
                            icon: const Icon(Icons.cancel_outlined),
                          ),
                    onTap: () {
                      Navigator.of(context).push(
                        MaterialPageRoute(builder: (_) => AppointmentDetailsScreen(appointment: appointment)),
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
