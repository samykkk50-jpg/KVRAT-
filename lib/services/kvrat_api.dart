import 'dart:convert';
import 'package:http/http.dart' as http;

class KvratApi {
  final String baseUrl = "http://YOUR_IP:4000";

  Future<Map<String, dynamic>> generateBlueprint(String message) async {
    final response = await http.post(
      Uri.parse("$baseUrl/ai/chat"),
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: jsonEncode({
        "message": message,
      }),
    );

    return jsonDecode(response.body);
  }
}