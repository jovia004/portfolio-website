import 'dart:js_interop';

import 'package:flutter/services.dart';
import 'package:web/web.dart' as web;

/// Web-only implementation: triggers a file download using the browser's blob URL API.
void triggerResumeDownload(ByteData byteData) {
  final bytes = byteData.buffer.asUint8List();
  final part = bytes.toJS as web.BlobPart;
  final blobParts = [part].toJS;
  final blob = web.Blob(
    blobParts,
    web.BlobPropertyBag(
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ),
  );
  final url = web.URL.createObjectURL(blob);
  final anchor = web.HTMLAnchorElement()
    ..href = url
    ..download = 'John_Vianny_Resume_2024.docx';
  web.document.body?.append(anchor);
  anchor.click();
  anchor.remove();
  web.URL.revokeObjectURL(url);
}
