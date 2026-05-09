import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../core/constants/app_constants.dart';
import '../doctors/doctor_model.dart';
import 'appointment_service.dart';

class BookAppointmentScreen extends StatefulWidget {
  const BookAppointmentScreen({super.key, required this.doctor});

  final Doctor doctor;

  @override
  State<BookAppointmentScreen> createState() => _BookAppointmentScreenState();
}

class _BookAppointmentScreenState extends State<BookAppointmentScreen> {
  DateTime _date = DateTime.now().add(const Duration(days: 1));
  String _time = AppConstants.appointmentTimes.first;
  final _reasonController = TextEditingController();
  bool _isSaving = false;
  String? _error;

  @override
  void dispose() {
    _reasonController.dispose();
    super.dispose();
  }

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _date,
      firstDate: DateTime.now(),
      lastDate: DateTime.now().add(const Duration(days: 90)),
    );

    if (picked != null) {
      setState(() => _date = picked);
    }
  }

  Future<void> _book() async {
    setState(() {
      _isSaving = true;
      _error = null;
    });

    try {
      await context.read<AppointmentService>().bookAppointment(
            doctorId: widget.doctor.id,
            date: _date,
            time: _time,
            reason: _reasonController.text.trim().isEmpty ? null : _reasonController.text.trim(),
          );
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Appointment requested')));
        Navigator.of(context).pop();
      }
    } catch (error) {
      setState(() => _error = error.toString());
    } finally {
      if (mounted) setState(() => _isSaving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final formattedDate = DateFormat.yMMMEd().format(_date);

    return Scaffold(
      appBar: AppBar(title: const Text('Book appointment')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.medical_services_outlined),
              title: Text(widget.doctor.name),
              subtitle: Text(widget.doctor.specialty),
            ),
          ),
          const SizedBox(height: 16),
          Card(
            child: ListTile(
              leading: const Icon(Icons.calendar_today_rounded),
              title: const Text('Date'),
              subtitle: Text(formattedDate),
              trailing: const Icon(Icons.edit_calendar_rounded),
              onTap: _pickDate,
            ),
          ),
          const SizedBox(height: 16),
          DropdownButtonFormField<String>(
            value: _time,
            decoration: const InputDecoration(labelText: 'Time'),
            items: AppConstants.appointmentTimes
                .map((time) => DropdownMenuItem(value: time, child: Text(time)))
                .toList(),
            onChanged: (value) => setState(() => _time = value ?? _time),
          ),
          const SizedBox(height: 16),
          TextField(
            controller: _reasonController,
            decoration: const InputDecoration(labelText: 'Reason'),
            minLines: 3,
            maxLines: 5,
          ),
          if (_error != null) ...[
            const SizedBox(height: 16),
            Text(_error!, style: TextStyle(color: Theme.of(context).colorScheme.error)),
          ],
          const SizedBox(height: 24),
          FilledButton.icon(
            onPressed: _isSaving ? null : _book,
            icon: const Icon(Icons.check_circle_outline_rounded),
            label: Text(_isSaving ? 'Booking...' : 'Book appointment'),
          ),
        ],
      ),
    );
  }
}
